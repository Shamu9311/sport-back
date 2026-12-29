// services/timingPlanService.js — Plan temporal estructurado (usage_plan.timing_plan) de cada recomendación.
//
// El SERVIDOR es la única autoridad sobre los momentos de consumo. Este módulo traduce el plan nutricional ya
// decidido (porciones, estrategias, ventanas oficiales) en momentos relativos a la sesión, distinguiendo SIEMPRE el
// origen de cada dato:
//   scientific_evidence  → lo fija un claim revisado (ninguno del corpus fija hoy un minuto de toma)
//   manufacturer         → ventana declarada por la ficha oficial revisada (p. ej. última hora, Nootropics)
//   operational_policy   → criterio del sistema (P5 distribución, P7 antes/después); nunca se presenta como evidencia
//   undetermined         → no hay datos para fijar un momento (sin duración, máximo orientativo)
// El frontend no reconstruye calendarios: muestra el plan y programa exactamente los avisos de `reminders`.
import {
  P5_ROUND_MINUTES, P5_END_MARGIN_MINUTES, P5_MAX_HALF_WINDOW_MINUTES, P5_NOTE, P6_NOTE,
  P7_PRE_WINDOW, P7_PRE_REMINDER_MINUTES, P7_POST_WINDOW, P7_POST_REMINDER_MINUTES, P7_PRE_NOTE, P7_POST_NOTE,
  OPTIONAL_NO_REMINDER_NOTE, P8_TIMING_NOTE,
} from './recommendationPolicy.js';

export const TIMING_PLAN_VERSION = 1;
const round = (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d;

/** Volumen de bebida preparada declarado en la porción ("500ml drink", "en 600 ml"). Bebida → consumo progresivo. */
export function drinkVolumeOf(serving) {
  const s = String(serving || '');
  // Solo bebidas PREPARADAS ("500ml drink", "… en 600 ml"). "60ml" / "60ml gel" es el volumen de un gel: toma discreta.
  const m = s.match(/(\d+)\s*ml\s*drink/i) || s.match(/en\s*(\d+)\s*ml/i);
  return m ? Number(m[1]) : null;
}

/** Formato de consumo: las bebidas se consumen de forma progresiva; geles, barras y masticables en tomas discretas. */
export function consumptionFormat(pair) {
  return drinkVolumeOf(pair?.amount?.serving) ? 'progressive_drink' : 'discrete';
}

function validDistribution(values, { from, limit, to, cadenceMaxPerHour }) {
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    if (!(v > from)) return `la toma ${i + 1} no es posterior al inicio`;
    if (!(v < to)) return `la toma ${i + 1} no es anterior al final`;
    if (v > limit) return `la toma ${i + 1} cae en los últimos ${to - limit} min (margen operativo P5)`;
    if (i > 0 && !(v > values[i - 1])) return 'minutos duplicados o desordenados tras el redondeo';
  }
  if (cadenceMaxPerHour != null) {
    for (let i = 0; i < values.length; i++) {
      const inHour = values.filter((x) => x >= values[i] && x < values[i] + 60).length;
      if (inHour > cadenceMaxPerHour) return `más de ${cadenceMaxPerHour} toma(s) en 60 min (cadencia oficial)`;
    }
  }
  return null;
}

/**
 * P5 — Distribuye n tomas en [from, to]: t_k = from + span·(2k−1)/(2n). Redondea a 5 min solo si sigue siendo válido;
 * si no, al minuto; si tampoco, devuelve { ok: false, reason }. Valida: primera toma > inicio, última < final y dentro
 * del margen operativo, sin duplicados, en orden, cadencia oficial por hora y ventanas válidas y sin solaparse.
 * Con progressive = true (bebidas) cada porción tiene una ventana de consumo progresivo, no un minuto de toma.
 */
export function distributeIntakes(n, { from = 0, to, endMargin = P5_END_MARGIN_MINUTES, step = P5_ROUND_MINUTES,
  halfMax = P5_MAX_HALF_WINDOW_MINUTES, cadenceMaxPerHour = null, progressive = false } = {}) {
  if (!Number.isInteger(n) || n < 1) return { ok: false, reason: 'número de tomas no válido' };
  if (!(to > from)) return { ok: false, reason: 'ventana de consumo vacía' };
  const limit = to - endMargin;
  if (!(limit > from)) return { ok: false, reason: `la ventana no deja margen operativo de ${endMargin} min antes del final` };
  const span = to - from;
  const seg = span / n;

  if (progressive) {
    // Cada porción preparada se bebe a sorbos dentro de su tramo; el aviso marca el comienzo del tramo.
    const windows = [];
    for (let k = 0; k < n; k++) {
      const a = k === 0 ? Math.min(from + step, from + seg / 2) : from + seg * k;
      const b = Math.min(from + seg * (k + 1), limit);
      const wa = Math.ceil(a);
      const wb = Math.floor(b);
      if (!(wb > wa)) return { ok: false, reason: `el tramo de consumo ${k + 1} queda vacío con el margen operativo` };
      windows.push({ from_minute: wa, to_minute: wb });
    }
    const starts = windows.map((w) => w.from_minute);
    const bad = validDistribution(starts, { from, limit, to, cadenceMaxPerHour });
    if (bad) return { ok: false, reason: bad };
    const gaps = starts.slice(1).map((x, i) => x - starts[i]);
    return { ok: true, progressive: true, intakes: windows.map((w) => ({ minute: null, reminder_minute: w.from_minute, window: w, mode: 'progressive' })),
      interval_minutes: null, interval_approx_minutes: n > 1 ? round(gaps.reduce((t, g) => t + g, 0) / gaps.length) : null, rounding: 'minute' };
  }

  const exact = Array.from({ length: n }, (_, i) => from + (span * (2 * i + 1)) / (2 * n));
  const candidates = [
    { rounding: `${step}min`, values: exact.map((x) => Math.round(x / step) * step) },
    { rounding: 'minute', values: exact.map((x) => Math.round(x)) },
  ];
  let chosen = null;
  let lastReason = null;
  for (const c of candidates) {
    const why = validDistribution(c.values, { from, limit, to, cadenceMaxPerHour });
    if (!why) { chosen = c; break; }
    lastReason = lastReason ?? why; // se informa el primer motivo (redondeo P5 de 5 min)
  }
  if (!chosen) return { ok: false, reason: lastReason };
  const v = chosen.values;
  // Ventanas: ±min(halfMax, tramo/2), recortadas al rango válido y sin solaparse con la toma vecina
  const half = Math.min(halfMax, seg / 2);
  const windows = v.map((x, i) => {
    let a = Math.max(from + 1, x - half);
    let b = Math.min(limit, x + half);
    if (i > 0) a = Math.max(a, (v[i - 1] + x) / 2);
    if (i < v.length - 1) b = Math.min(b, (x + v[i + 1]) / 2);
    return { from_minute: Math.ceil(a), to_minute: Math.floor(b) };
  });
  for (let i = 0; i < windows.length; i++) {
    const w = windows[i];
    if (!(w.from_minute <= v[i] && v[i] <= w.to_minute)) return { ok: false, reason: `ventana no válida para la toma ${i + 1}` };
    if (i > 0 && w.from_minute < windows[i - 1].to_minute) return { ok: false, reason: 'ventanas solapadas' };
  }
  const gaps = v.slice(1).map((x, i) => x - v[i]);
  const equal = gaps.length > 0 && gaps.every((g) => g === gaps[0]);
  return {
    ok: true,
    progressive: false,
    intakes: v.map((m, i) => ({ minute: m, reminder_minute: m, window: windows[i], mode: 'intake' })),
    // Intervalo exacto solo si todos los huecos coinciden; si el redondeo los hace distintos, solo aproximado
    interval_minutes: equal ? gaps[0] : null,
    interval_approx_minutes: gaps.length && !equal ? round(gaps.reduce((t, g) => t + g, 0) / gaps.length) : null,
    rounding: chosen.rounding,
  };
}

/** Mayor n en [lo, hi] con distribución P5 viable (para la estrategia de mayor ingesta). */
function largestFeasible(lo, hi, opts) {
  for (let n = hi; n >= lo; n--) {
    const d = distributeIntakes(n, opts);
    if (d.ok) return { n, d };
  }
  return null;
}

/**
 * ¿Existe una distribución P5 viable del plan mínimo de un combustible? Se usa durante la selección: si no la hay, el
 * producto no es viable (se prueba otro candidato) en lugar de reducir porciones por debajo del objetivo.
 */
export function minimumFeasible(pair, discrete, session) {
  const D = session?.durationMin;
  if (!D || !discrete || discrete.servings_min == null) return { ok: true };
  const d = distributeIntakes(discrete.servings_min, { to: D, cadenceMaxPerHour: pair.cadence?.per === 'hour' ? pair.cadence.max : null,
    progressive: consumptionFormat(pair) === 'progressive_drink' });
  return d.ok ? { ok: true } : { ok: false, reason: `P5: no existe una distribución temporal viable de ${discrete.servings_min} porción(es) en ${D} min (${d.reason})` };
}

const MODE_FOR = (n, progressive) => (progressive ? 'progressive' : n === 1 ? 'single' : 'distributed');

function strategyOf({ id, label, kind, pair, n, dist, carbs, caffeine, weightKg, includesOptional = false, products, constraints = [], reminders }) {
  const first = dist.intakes[0];
  const last = dist.intakes[dist.intakes.length - 1];
  return {
    id, label, kind,
    includes_optional: includesOptional,
    servings: n,
    products,
    total_carbohydrate_g: carbs != null ? round(carbs) : null,
    caffeine_mg: round(caffeine),
    caffeine_mg_per_kg: weightKg && caffeine ? round(caffeine / weightKg, 2) : (caffeine ? null : 0),
    intakes: dist.intakes.map((x) => ({ ...x, product_id: x.product_id ?? pair.product_id })),
    first_intake_minute: first.minute,
    last_intake_minute: last.minute,
    interval_minutes: n > 1 ? dist.interval_minutes : null,
    interval_approx_minutes: n > 1 ? dist.interval_approx_minutes : null,
    window: { from_minute: first.window.from_minute, to_minute: last.window.to_minute },
    basis: 'operational_policy',
    rounding: dist.rounding,
    constraints,
    reminders,
  };
}

/** Recordatorios de la estrategia por defecto (solo si la recomendación los admite). */
function remindersOf(strategy, pair) {
  if (!strategy?.reminders) return [];
  const n = strategy.intakes.length;
  return strategy.intakes.filter((x) => x.product_id === pair.product_id).map((x, i) => ({
    reference: 'session_start',
    minute: x.reminder_minute,
    kind: x.mode === 'progressive' ? 'progressive_start' : 'intake',
    label: n > 1 ? `${x.mode === 'progressive' ? 'Porción' : 'Toma'} ${i + 1} de ${n}` : (x.mode === 'progressive' ? 'Empieza a beber la porción' : 'Toma única'),
  }));
}

function base(pair, session, extra) {
  return {
    version: TIMING_PLAN_VERSION,
    phase: pair.phase,
    session_minutes: session?.durationMin ?? null,
    format: consumptionFormat(pair),
    optional: !!pair.optional,
    ...extra,
  };
}

/**
 * Plan temporal de una recomendación ya decidida.
 * @param pair recomendación final (o alternativa) con usage_plan calculado
 * @param ctx { chosen: recomendaciones finales (para complementos opcionales), alternative: bool }
 */
export function buildTimingPlan(pair, session, { chosen = [], alternative = false } = {}) {
  const D = session?.durationMin ?? null;
  const up = pair.usage_plan || {};
  const remindersAllowed = !alternative && !pair.optional;
  const reminderNote = alternative ? 'Alternativa: se toma en lugar del principal; no se programan recordatorios.'
    : pair.optional ? (pair.p6 ? P6_NOTE : OPTIONAL_NO_REMINDER_NOTE) : null;

  // P7: si la ficha oficial revisada describe el momento (p. ej. REGO: "inmediatamente después… ~30 min"), se muestra
  // como instrucción del fabricante; la ventana y el aviso por defecto siguen siendo criterio del sistema.
  const officialTiming = pair.instruction?.timing_details
    ? { text: pair.instruction.timing_details, claim_key: pair.instruction.claim_key ?? null, basis: 'manufacturer' } : null;
  if (pair.phase === 'antes') {
    return base(pair, session, { official_instruction: officialTiming, reference: 'session_start', mode: 'before', servings: up.servings ?? pair.plan?.servings ?? null,
      window: { ...P7_PRE_WINDOW, basis: 'operational_policy' }, basis: 'operational_policy', policies: ['P7'], basis_note: P7_PRE_NOTE,
      first_intake_minute: null, last_intake_minute: null, interval_minutes: null, intakes: [], strategies: [], default_strategy: null,
      reminders: remindersAllowed ? [{ reference: 'session_start', minute: -P7_PRE_REMINDER_MINUTES, kind: 'before', label: 'Antes de entrenar' }] : [],
      reminder_note: reminderNote });
  }
  if (pair.phase === 'despues') {
    // Si la ficha oficial verificada fija un límite ("dentro de ~30 min de finalizar"), prevalece sobre la ventana
    // genérica de 2 h de P7 para no contradecirla; el aviso pasa al final de la sesión (inicio de esa ventana).
    const officialMax = Number(officialTiming?.text.match(/(\d+)\s*min/i)?.[1]) || null;
    const window = officialMax ? { from_minute: 0, to_minute: officialMax, basis: 'manufacturer' } : { ...P7_POST_WINDOW, basis: 'operational_policy' };
    return base(pair, session, { official_instruction: officialTiming, reference: 'session_end', mode: 'after', servings: up.servings ?? pair.plan?.servings ?? null,
      window, basis: officialMax ? 'manufacturer' : 'operational_policy', policies: ['P7'],
      basis_note: officialMax
        ? `Ventana de la ficha oficial del producto (hasta ~${officialMax} min después de terminar); no es una ventana anabólica obligatoria.`
        : P7_POST_NOTE,
      first_intake_minute: null, last_intake_minute: null, interval_minutes: null, intakes: [], strategies: [], default_strategy: null,
      reminders: remindersAllowed
        ? [{ reference: 'session_end', minute: officialMax ? 0 : P7_POST_REMINDER_MINUTES, kind: 'after', label: 'Después de entrenar' }] : [],
      reminder_note: reminderNote });
  }
  if (pair.phase === 'diario') {
    return base(pair, session, { reference: 'daily', mode: 'daily', servings: up.servings ?? null, window: null, basis: 'undetermined',
      policies: [], basis_note: 'Uso diario: la hora la elige el usuario en sus preferencias.', intakes: [], strategies: [], default_strategy: null,
      first_intake_minute: null, last_intake_minute: null, interval_minutes: null,
      reminders: remindersAllowed ? [{ reference: 'daily', minute: null, kind: 'daily', label: 'Dosis diaria' }] : [], reminder_note: reminderNote });
  }

  // ------------------------------------------------------------------ durante
  const undetermined = (why) => base(pair, session, { reference: 'session_start', mode: 'undetermined', servings: null, window: null,
    basis: 'undetermined', policies: [], basis_note: why, intakes: [], strategies: [], default_strategy: null,
    first_intake_minute: null, last_intake_minute: null, interval_minutes: null, reminders: [], reminder_note: reminderNote });
  // P8: hidratación contextual → consumo flexible. No depende de la duración ni se reparte con P5.
  if (pair.contextual_hydration) {
    return base(pair, session, { reference: 'session_start', mode: 'flexible', servings: pair.plan?.servings ?? 1, window: null,
      basis: 'operational_policy', policies: ['P8'], basis_note: P8_TIMING_NOTE, first_intake_minute: null, last_intake_minute: null,
      interval_minutes: null, intakes: [], strategies: [], default_strategy: null, reminders: [], reminder_note: reminderNote });
  }
  if (!D) return undetermined('Duración de la sesión desconocida: no se puede fijar un momento de consumo.');

  const progressive = consumptionFormat(pair) === 'progressive_drink';
  const cadenceMaxPerHour = pair.cadence?.per === 'hour' ? pair.cadence.max : null;
  const opts = { to: D, cadenceMaxPerHour, progressive };
  const cafPer = pair.caffeine_mg_per_serving || 0;
  const amt = pair.plan?.amount_g ?? pair.carbohydrate_per_serving ?? 0;
  const w = session?.weightKg;
  const recOf = (id) => chosen.find((r) => r.product_id === id && r.phase === pair.phase);
  const policies = ['P5', ...(pair.p6 ? ['P6'] : [])];
  const noteFor = () => [P5_NOTE, ...(pair.p6 ? [P6_NOTE] : [])].join(' ');

  // Producto con ventana declarada por la ficha oficial (p. ej. Nootropics: última hora). La ventana es del
  // fabricante; el minuto orientativo dentro de ella es P5 (o el que le asigna la estrategia con opcional del combustible).
  if (up.window && up.window.from_minute != null) {
    const official = { from_minute: up.window.from_minute, to_minute: up.window.to_minute, basis: 'manufacturer' };
    const fuel = up.replaces ? recOf(up.replaces.product_id) : null;
    // Minuto del opcional en CADA estrategia del combustible que lo incluye (distribución conjunta P5)
    const byStrategy = (fuel?.usage_plan?.timing_plan?.strategies || []).filter((s) => s.includes_optional)
      .map((s) => ({ strategy_id: s.id, intake: (s.intakes || []).find((x) => x.product_id === pair.product_id) }))
      .filter((x) => x.intake)
      .map((x) => ({ strategy_id: x.strategy_id, minute: x.intake.minute, window: x.intake.window }));
    const fromFuel = byStrategy.length ? { ...byStrategy[0], product_id: pair.product_id, mode: 'intake', reminder_minute: byStrategy[0].minute } : null;
    const own = fromFuel ? null : distributeIntakes(pair.plan?.servings ?? 1, { from: official.from_minute, to: D, cadenceMaxPerHour, progressive });
    if (!fromFuel && !own.ok) return undetermined(`Ventana oficial sin una toma viable con el margen operativo (${own.reason}).`);
    const intake = fromFuel ? { minute: fromFuel.minute, reminder_minute: fromFuel.minute, window: fromFuel.window, mode: 'intake', product_id: pair.product_id }
      : { ...own.intakes[0], product_id: pair.product_id };
    // Si el minuto cambia según la estrategia, ninguno se presenta como universal
    const varies = new Set(byStrategy.map((x) => x.minute)).size > 1;
    return base(pair, session, { reference: 'session_start', mode: 'window', servings: pair.plan?.servings ?? 1,
      window: official, basis: 'manufacturer', policies: ['P4', 'P5'],
      basis_note: 'La ventana (última parte de la sesión) procede de la ficha oficial; el minuto orientativo dentro de ella y el margen de 10 min antes del final son criterios del sistema (P5), no del fabricante.',
      operational_intake: varies ? null : { minute: intake.minute, window: intake.window, basis: 'operational_policy' },
      operational_intakes_by_strategy: byStrategy.length ? byStrategy : null,
      first_intake_minute: varies ? null : intake.minute, last_intake_minute: varies ? null : intake.minute, interval_minutes: null,
      intakes: varies ? [] : [intake],
      strategies: [], default_strategy: null, reminders: [], reminder_note: reminderNote || OPTIONAL_NO_REMINDER_NOTE });
  }

  // Combustible por hora con plan discreto (porciones enteras en la sesión)
  if (pair.plan?.type === 'rate') {
    const d = up.discrete;
    if (!d) return undetermined('Sin un plan discreto viable para esta duración.');
    // Máximo orientativo: por defecto el plan SIN opcionales; con opcional es otra estrategia (nunca se mezclan).
    const orientativeMaxStrategies = () => {
      const m = up.discrete_without_optional || d;
      const out = [{ id: 'orientative_max', label: 'Máximo orientativo (según tolerancia)', kind: 'orientative_max', includes_optional: false,
        servings: null, servings_max: m.servings_max, total_carbohydrate_g_max: m.total_g_max, caffeine_mg_max: round(m.servings_max * cafPer),
        intakes: [], reminders: false, basis: 'undetermined' }];
      const optional = (d.complements || []).filter((c) => c.optional);
      if (up.discrete_without_optional && optional.length) {
        const optCaf = optional.reduce((t, c) => t + (recOf(c.product_id)?.caffeine_mg_per_serving || 0), 0);
        out.push({ id: 'with_optional_orientative_max', label: `Si eliges ${optional.map((c) => c.product_name).join(' + ')}`, kind: 'orientative_max',
          includes_optional: true, servings: null, servings_max: d.servings_max, total_carbohydrate_g_max: d.total_g_max,
          caffeine_mg_max: round(d.servings_max * cafPer + optCaf), intakes: [], reminders: false, basis: 'undetermined',
          constraints: ['Sustituye porciones del combustible principal: no se suma al plan sin opcional.'] });
      }
      return out;
    };
    if (d.servings_min == null) {
      return base(pair, session, { reference: 'session_start', mode: 'max_only', servings: null, servings_max: (up.discrete_without_optional || d).servings_max,
        window: { from_minute: 0, to_minute: D, basis: 'undetermined' }, basis: 'undetermined', policies: [],
        basis_note: 'Máximo orientativo sin mínimo respaldado: no hay pauta ni calendario obligatorio; se ajusta a tu tolerancia.',
        first_intake_minute: null, last_intake_minute: null, interval_minutes: null, intakes: [],
        strategies: orientativeMaxStrategies(),
        default_strategy: 'orientative_max', reminders: [], reminder_note: 'Máximo orientativo: no se programan recordatorios.' });
    }
    const withoutOpt = up.discrete_without_optional || d;
    const fixed = (withoutOpt.complements || []).filter((c) => !c.optional);
    const fixedCarb = fixed.reduce((t, c) => t + c.carbohydrate_g, 0);
    const fixedCaf = fixed.reduce((t, c) => t + (recOf(c.product_id)?.caffeine_mg_per_serving || 0) * (recOf(c.product_id)?.plan?.servings ?? 1), 0);
    const products = (n) => [{ product_id: pair.product_id, product_name: pair.product_name, servings: n, carbohydrate_g: round(n * amt), caffeine_mg: round(n * cafPer) }];
    const strategies = [];
    const discarded = [];
    const minDist = distributeIntakes(withoutOpt.servings_min, opts);
    if (!minDist.ok) return undetermined(`P5: sin distribución temporal viable del plan mínimo (${minDist.reason}).`);
    strategies.push(strategyOf({ id: 'minimum', label: 'Plan mínimo para el objetivo', kind: 'minimum', pair, n: withoutOpt.servings_min, dist: minDist,
      carbs: withoutOpt.servings_min * amt + fixedCarb, caffeine: withoutOpt.servings_min * cafPer + fixedCaf, weightKg: w,
      products: products(withoutOpt.servings_min), reminders: remindersAllowed }));
    if (withoutOpt.servings_max > withoutOpt.servings_min) {
      const best = largestFeasible(withoutOpt.servings_min + 1, withoutOpt.servings_max, opts);
      if (best) {
        strategies.push(strategyOf({ id: 'maximum', label: 'Plan de mayor ingesta (dentro del objetivo)', kind: 'maximum', pair, n: best.n, dist: best.d,
          carbs: best.n * amt + fixedCarb, caffeine: best.n * cafPer + fixedCaf, weightKg: w, products: products(best.n), reminders: false,
          constraints: best.n < withoutOpt.servings_max ? [`P5: como máximo ${best.n} porciones con una distribución temporal viable`] : [] }));
      } else discarded.push({ id: 'maximum', reason: 'P5: ninguna cantidad mayor tiene una distribución temporal viable' });
    }
    // Estrategias con productos opcionales (p. ej. Nootropics): plan distinto, nunca sumado al anterior
    const optional = (d.complements || []).filter((c) => c.optional);
    if (up.discrete_without_optional && optional.length) {
      for (const [id, n] of [['with_optional_minimum', d.servings_min], ['with_optional_maximum', d.servings_max]]) {
        if (id === 'with_optional_maximum' && !(d.servings_max > d.servings_min)) continue;
        const slots = n + optional.length;
        const dist = distributeIntakes(slots, opts);
        if (!dist.ok) { discarded.push({ id, reason: `P5: ${dist.reason}` }); continue; }
        // Cada opcional ocupa la última toma que cae dentro de su ventana oficial (validación conjunta)
        const intakes = dist.intakes.map((x) => ({ ...x, product_id: pair.product_id }));
        let ok = true;
        for (const c of optional) {
          const win = recOf(c.product_id)?.usage_plan?.window;
          const idx = [...intakes.keys()].reverse().find((i) => intakes[i].product_id === pair.product_id
            && (!win || (intakes[i].minute ?? intakes[i].reminder_minute) >= win.from_minute));
          if (idx == null) { ok = false; break; }
          intakes[idx] = { ...intakes[idx], product_id: c.product_id };
        }
        if (!ok) { discarded.push({ id, reason: 'ninguna toma de la distribución cae dentro de la ventana oficial del producto opcional' }); continue; }
        const optCaf = optional.reduce((t, c) => t + (recOf(c.product_id)?.caffeine_mg_per_serving || 0), 0);
        const optCarb = optional.reduce((t, c) => t + c.carbohydrate_g, 0);
        const s = strategyOf({ id, label: `Si eliges ${optional.map((c) => c.product_name).join(' y ')}`, kind: id, pair, n, dist: { ...dist, intakes },
          carbs: n * amt + fixedCarb + optCarb, caffeine: n * cafPer + fixedCaf + optCaf, weightKg: w, includesOptional: true,
          products: [...products(n), ...optional.map((c) => ({ product_id: c.product_id, product_name: c.product_name, servings: 1,
            carbohydrate_g: c.carbohydrate_g, caffeine_mg: recOf(c.product_id)?.caffeine_mg_per_serving || 0, optional: true }))],
          reminders: false, constraints: ['Sustituye porciones del combustible principal: no se suma al plan sin opcional.'] });
        strategies.push(s);
      }
    }
    const def = strategies[0];
    return base(pair, session, { reference: 'session_start', mode: MODE_FOR(def.servings, progressive), servings: def.servings,
      first_intake_minute: def.first_intake_minute, last_intake_minute: def.last_intake_minute, interval_minutes: def.interval_minutes,
      interval_approx_minutes: def.interval_approx_minutes, intakes: def.intakes, window: { ...def.window, basis: 'operational_policy' },
      basis: 'operational_policy', policies, basis_note: noteFor(), strategies, default_strategy: def.id,
      ...(discarded.length ? { discarded_strategies: discarded } : {}),
      reminders: remindersOf(def, pair), reminder_note: reminderNote });
  }

  // Porciones (servings): 1 toma (o n con cadencia oficial verificada)
  const n = pair.plan?.servings ?? 1;
  const dist = distributeIntakes(n, opts);
  if (!dist.ok) return undetermined(`P5: sin distribución temporal viable (${dist.reason}).`);
  const s = strategyOf({ id: 'minimum', label: n > 1 ? `${n} porciones` : 'Toma única', kind: 'minimum', pair, n, dist,
    carbs: pair.carbohydrate_per_serving ? n * pair.carbohydrate_per_serving : null, caffeine: n * cafPer, weightKg: w,
    products: [{ product_id: pair.product_id, product_name: pair.product_name, servings: n }], reminders: remindersAllowed });
  return base(pair, session, { reference: 'session_start', mode: MODE_FOR(n, progressive), servings: n,
    first_intake_minute: s.first_intake_minute, last_intake_minute: s.last_intake_minute, interval_minutes: s.interval_minutes,
    interval_approx_minutes: s.interval_approx_minutes, intakes: s.intakes, window: { ...s.window, basis: 'operational_policy' },
    basis: 'operational_policy', policies, basis_note: noteFor(), strategies: [s], default_strategy: s.id,
    reminders: remindersOf(s, pair), reminder_note: reminderNote });
}

// ------------------------------------------------------------------ Texto (lo compone el servidor, nunca el LLM)
/** Nombre legible de cada estrategia con opcional, para textos que dependen de la estrategia. */
const STRATEGY_NAME = { with_optional_minimum: 'con el plan mínimo', with_optional_maximum: 'con el plan de mayor ingesta' };
const list = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`);

/** Descripción breve de los momentos de una estrategia (sin cantidades, que ya figuran en el plan). */
function strategyTimingText(s, progressive) {
  if (!s?.intakes?.length) return null;
  if (progressive) {
    const ws = s.intakes.map((x) => `min ${x.window.from_minute}–${x.window.to_minute}`);
    return s.intakes.length === 1 ? `bébela a sorbos entre el ${ws[0]}` : `cada porción a sorbos en su tramo (${list(ws)})`;
  }
  if (s.intakes.length === 1) return `una sola toma, orientativamente entre el min ${s.intakes[0].window.from_minute} y el ${s.intakes[0].window.to_minute}`;
  const mins = s.intakes.map((x) => `${x.minute}`);
  const every = s.interval_minutes ? `; una cada ${s.interval_minutes} min` : s.interval_approx_minutes ? `; aprox. una cada ${s.interval_approx_minutes} min` : '';
  return `${s.intakes.length} tomas, aprox. en los min ${list(mins)}${every}`;
}

/** Texto del momento de consumo, con su origen. */
export function timingPlanText(tp) {
  if (!tp) return null;
  const progressive = tp.format === 'progressive_drink';
  switch (tp.mode) {
    case 'before': return 'antes de empezar, orientativamente en la hora previa (criterio del sistema P7)';
    case 'after':
      return tp.window?.basis === 'manufacturer'
        ? `después de terminar, dentro de ~${tp.window.to_minute} min según la ficha oficial`
        : 'después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)';
    case 'daily': return null;
    case 'undetermined': return 'momento no determinado';
    case 'flexible': return 'durante el ejercicio, de forma flexible según tu tolerancia; sin horario ni plazo para terminar la porción (criterio del sistema P8)';
    case 'max_only': return 'sin pauta fija ni calendario: máximo orientativo según tu tolerancia';
    case 'window': {
      const head = `ventana de la ficha oficial: min ${tp.window.from_minute}–${tp.window.to_minute} de la sesión`;
      if (tp.operational_intake) return `${head}; si eliges esta opción, aprox. en el min ${tp.operational_intake.minute} (criterio del sistema P5)`;
      const parts = (tp.operational_intakes_by_strategy || []).map((x) => `min ${x.minute} ${STRATEGY_NAME[x.strategy_id] || `(${x.strategy_id})`}`);
      return `${head}; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. ${parts.join(' o ')} (criterio del sistema P5)`;
    }
    default: {
      const def = tp.strategies?.find((s) => s.id === tp.default_strategy) || tp;
      const t = strategyTimingText(def, progressive);
      return t ? `${t} (momentos orientativos, criterio del sistema P5)` : null;
    }
  }
}
