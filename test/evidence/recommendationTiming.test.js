// Pruebas del plan temporal (usage_plan.timing_plan): P5 (distribución), P6 (solapamiento AIS 45–75 min), P7
// (antes/después), estrategias excluyentes, formatos de consumo y validación de explicaciones de Gemini.
// Puras: sin base de datos ni LLM.
import { describe, it, expect } from 'vitest';
import { fuelingDiscrete } from '../../services/evidenceEligibilityService.js';
import { distributeIntakes, buildTimingPlan, consumptionFormat, timingPlanText } from '../../services/timingPlanService.js';
import {
  buildEvidenceContext, buildEvidencePrompt, validateExplanations, buildDeterministicResponse, deterministicExplanation,
  serverInstructions, temporalViolation, unsupportedQuantity, planTemporal,
} from '../../services/evidencePromptService.js';
import { P5_END_MARGIN_MINUTES, P6_REJECT_REASON } from '../../services/recommendationPolicy.js';
import { betaFuel, gel, rego, nootropics, fuelDrink, aisSmall, kerksickCho, CORPUS, S, plan } from './fixtures/corpus.js';

const fuelOf = (r) => r.selected.find((s) => s.phase === 'durante' && (s.role === 'fueling' || s.also_covers.includes('fueling')));
const tpOf = (rec) => rec.usage_plan.timing_plan;

/** Invariantes de toda distribución "durante" (P5). */
function expectValidIntakes(intakes, D, { margin = P5_END_MARGIN_MINUTES } = {}) {
  const mins = intakes.map((x) => x.minute ?? x.reminder_minute);
  mins.forEach((m, i) => {
    expect(m).toBeGreaterThan(0);
    expect(m).toBeLessThan(D);
    expect(m).toBeLessThanOrEqual(D - margin);
    if (i) expect(m).toBeGreaterThan(mins[i - 1]);
  });
  intakes.forEach((x, i) => {
    expect(x.window.from_minute).toBeLessThanOrEqual(x.window.to_minute);
    expect(x.window.from_minute).toBeGreaterThan(0);
    expect(x.window.to_minute).toBeLessThanOrEqual(D - margin);
    if (x.minute != null) expect(x.minute).toBeGreaterThanOrEqual(x.window.from_minute);
    if (x.minute != null) expect(x.minute).toBeLessThanOrEqual(x.window.to_minute);
    if (i) expect(x.window.from_minute).toBeGreaterThanOrEqual(intakes[i - 1].window.to_minute);
  });
  expect(new Set(mins).size).toBe(mins.length);
}

describe('P5 — distribución temporal', () => {
  it('una porción en 60 min: toma única en el centro, sin intervalo de repetición', () => {
    const d = distributeIntakes(1, { to: 60 });
    expect(d.ok).toBe(true);
    expect(d.intakes.map((x) => x.minute)).toEqual([30]);
    expect(d.intakes[0].window).toEqual({ from_minute: 15, to_minute: 45 });
    expect(d.interval_minutes).toBeNull();
    expect(d.interval_approx_minutes).toBeNull();
  });
  it('t_k = D·(2k−1)/(2N): 90 min/2 → 25 y 70; 180 min/3 → 30, 90 y 150', () => {
    expect(distributeIntakes(2, { to: 90 }).intakes.map((x) => x.minute)).toEqual([25, 70]);
    expect(distributeIntakes(2, { to: 90 }).interval_minutes).toBe(45);
    const d = distributeIntakes(3, { to: 180 });
    expect(d.intakes.map((x) => x.minute)).toEqual([30, 90, 150]);
    expect(d.interval_minutes).toBe(60);
    expectValidIntakes(d.intakes, 180);
  });
  it('muchas porciones en una sesión corta: sin distribución viable (margen final), nunca al terminar', () => {
    const d = distributeIntakes(6, { to: 60 });
    expect(d.ok).toBe(false);
    expect(d.reason).toMatch(/últimos 10 min/);
    expect(distributeIntakes(4, { to: 30 }).ok).toBe(false);
  });
  it('respeta la cadencia oficial por hora (p. ej. 3 geles/h)', () => {
    const d = distributeIntakes(5, { to: 80, cadenceMaxPerHour: 3 });
    expect(d.ok).toBe(false);
    expect(d.reason).toMatch(/más de 3 toma/);
    expect(distributeIntakes(4, { to: 100, cadenceMaxPerHour: 3 }).ok).toBe(true);
  });
  it('si el redondeo a 5 min produce minutos duplicados, se redondea al minuto; el intervalo pasa a aproximado', () => {
    const d = distributeIntakes(4, { to: 10, endMargin: 0 });
    expect(d.ok).toBe(true);
    expect(d.rounding).toBe('minute');
    expect(d.intakes.map((x) => x.minute)).toEqual([1, 4, 6, 9]);
    expect(d.interval_minutes).toBeNull();
    expect(d.interval_approx_minutes).toBe(3);
  });
  it('ventanas incompatibles: sin margen operativo o vacías → no viable', () => {
    expect(distributeIntakes(1, { from: 50, to: 55 }).ok).toBe(false);
    expect(distributeIntakes(1, { from: 60, to: 60 }).ok).toBe(false);
    expect(distributeIntakes(0, { to: 60 }).ok).toBe(false);
  });
  it('bebidas: ventanas de consumo progresivo, sin minuto de ingesta de la porción completa', () => {
    const d = distributeIntakes(2, { to: 120, progressive: true });
    expect(d.ok).toBe(true);
    expect(d.intakes.every((x) => x.minute === null && x.mode === 'progressive')).toBe(true);
    expect(d.intakes.map((x) => x.window)).toEqual([{ from_minute: 5, to_minute: 60 }, { from_minute: 60, to_minute: 110 }]);
    expect(d.interval_minutes).toBeNull();
  });
});

describe('Sesiones límite (44–76 min, alta y muy alta intensidad) — P6 y Kerksick > 60 min', () => {
  const durante = (r) => r.selected.filter((s) => s.phase === 'durante');
  it('44 min: sin combustible y sin contexto P6 (AIS: < 45 min no se necesita)', () => {
    const r = plan([betaFuel], S(44));
    expect(durante(r)).toHaveLength(0);
    expect(r.p6Context).toBeNull();
  });
  it('45 y 59 min: sin producto; se activa la orientación contextual AIS (P6), sin dosis inventada', () => {
    for (const d of [45, 59]) {
      const r = plan([betaFuel], S(d));
      expect(durante(r)).toHaveLength(0);
      expect(r.p6Context?.claim_key).toBe('ais-gel-carb-45-75-small');
    }
  });
  it('60 min alta intensidad: NO genera un gel automáticamente (AIS general → P6; Kerksick exige > 60)', () => {
    const r = plan([betaFuel], S(60));
    expect(durante(r)).toHaveLength(0);
    expect(r.rejected.some((x) => x.claim_id === kerksickCho.claim_id && /requiere >60 min/.test(x.reason))).toBe(true);
    expect(r.rejected.some((x) => x.reason === P6_REJECT_REASON)).toBe(true);
  });
  it('61 y 75 min: Kerksick (> 60 min, alta intensidad) respalda una opción OPCIONAL, sin recordatorios ni intervalo', () => {
    for (const d of [61, 75]) {
      const rec = fuelOf(plan([betaFuel], S(d)));
      expect(rec).toBeTruthy();
      expect(rec.optional).toBe(true);
      expect(rec.p6).toMatchObject({ claim_key: 'ais-gel-carb-45-75-small' });
      // Solo el respaldo cuantitativo que exige alta intensidad (más la formulación); nunca el rango general de AIS
      expect(rec.supporting.map((s) => s.claim.claim_key)).toContain('carbohydrate-30-60-during');
      expect(rec.supporting.map((s) => s.claim.claim_key)).not.toContain('ais-gel-carb-1-2_5h');
      expect(rec.context.some((c) => c.claim.claim_key === 'ais-gel-carb-45-75-small')).toBe(true);
      const tp = tpOf(rec);
      expect(tp).toMatchObject({ mode: 'single', interval_minutes: null, servings: 1, optional: true, reminders: [] });
      expect(tp.policies).toEqual(['P5', 'P6']);
      expectValidIntakes(tp.intakes, d);
      expect(rec.usage_plan.policy_notes.join(' ')).toMatch(/P6/);
    }
  });
  it('muy alta intensidad se normaliza como alta (61 min igual que alta)', () => {
    const hi = tpOf(fuelOf(plan([betaFuel], S(61))));
    const vhi = tpOf(fuelOf(plan([betaFuel], S(61, { intensity: 'muy alto' }))));
    expect(vhi).toEqual(hi);
  });
  it('76 min: fuera del contexto 45–75 → lógica científica normal (no opcional, con recordatorio)', () => {
    const rec = fuelOf(plan([betaFuel], S(76)));
    expect(rec.optional).toBe(false);
    expect(rec.p6).toBeNull();
    expect(tpOf(rec).reminders).toHaveLength(1);
    expect(tpOf(rec).reminders[0].minute).toBeLessThan(76 - P5_END_MARGIN_MINUTES + 1);
  });
  it('fuerza (60 y 90 min): no se recomiendan geles solo por la duración', () => {
    for (const d of [60, 90]) {
      const r = plan([betaFuel], S(d, { type: 'fuerza', sport_type: 'fuerza' }));
      expect(durante(r)).toHaveLength(0);
    }
  });
  it('30 min baja intensidad: sin combustible injustificado', () => {
    expect(durante(plan([betaFuel], S(30, { intensity: 'bajo' })))).toHaveLength(0);
  });
});

describe('Estrategias excluyentes y recordatorios', () => {
  it('90 min, dos geles: tomas 25 y 70 dentro de la sesión, cada 45 min, recordatorios de esas tomas', () => {
    const rec = fuelOf(plan([betaFuel], S(90)));
    const tp = tpOf(rec);
    expect(tp).toMatchObject({ mode: 'distributed', servings: 2, interval_minutes: 45, first_intake_minute: 25, last_intake_minute: 70 });
    expectValidIntakes(tp.intakes, 90);
    expect(tp.reminders.map((m) => [m.reference, m.minute])).toEqual([['session_start', 25], ['session_start', 70]]);
    expect(rec.plan.interval_minutes).toBe(45);
  });
  it('una porción: sin intervalo en fuelingDiscrete, ni en el plan ni en el texto', () => {
    const rec = fuelOf(plan([betaFuel], S(76)));
    expect(rec.usage_plan.discrete).toMatchObject({ servings_min: 1, servings_max: 1, interval_minutes_min: null, interval_minutes_max: null });
    expect(rec.plan.interval_minutes).toBeNull();
    expect(serverInstructions(rec)).not.toMatch(/cada/);
    expect(timingPlanText(tpOf(rec))).toMatch(/una sola toma/);
  });
  it('120 min baja intensidad: estrategia mínima y de mayor ingesta separadas, cada una con su intervalo; avisos solo de la mínima', () => {
    const tp = tpOf(fuelOf(plan([betaFuel], S(120, { intensity: 'bajo' }))));
    const [min, max] = tp.strategies;
    expect(min).toMatchObject({ id: 'minimum', servings: 2, total_carbohydrate_g: 80, interval_minutes: 60, reminders: true });
    expect(max).toMatchObject({ id: 'maximum', servings: 3, total_carbohydrate_g: 120, interval_minutes: 40, reminders: false });
    expect(tp.reminders).toHaveLength(2);
    expect(tp.reminders.map((m) => m.minute)).toEqual(min.intakes.map((x) => x.minute));
    [min, max].forEach((s) => expectValidIntakes(s.intakes, 120));
  });
  it('MTB 180 con Nootropics: plan sin opcional por defecto; con opcional es otra estrategia (su cafeína y su toma en la última hora)', () => {
    const r = plan([betaFuel, nootropics], S(180));
    const fuel = fuelOf(r);
    const tp = tpOf(fuel);
    expect(tp.default_strategy).toBe('minimum');
    const byId = Object.fromEntries(tp.strategies.map((s) => [s.id, s]));
    expect(byId.minimum).toMatchObject({ servings: 3, total_carbohydrate_g: 120, caffeine_mg: 0, includes_optional: false, reminders: true });
    expect(byId.with_optional_minimum).toMatchObject({ servings: 2, total_carbohydrate_g: 120, caffeine_mg: 200, includes_optional: true, reminders: false });
    const noot = byId.with_optional_minimum.intakes.find((x) => x.product_id === 5);
    expect(noot.minute).toBeGreaterThanOrEqual(120);
    expect(noot.minute).toBeLessThanOrEqual(180 - P5_END_MARGIN_MINUTES);
    // Distribución conjunta: las tomas del combustible no se concentran antes de la última hora
    expect(byId.with_optional_minimum.intakes.map((x) => x.minute)).toEqual([30, 90, 150]);
    Object.values(byId).forEach((s) => expectValidIntakes(s.intakes, 180));
    // Recordatorios: solo del plan sin opcional y solo del combustible principal
    expect(tp.reminders.every((m) => m.reference === 'session_start')).toBe(true);
    expect(tp.reminders).toHaveLength(3);
    const caf = r.selected.find((s) => s.product_id === 5);
    expect(tpOf(caf)).toMatchObject({ mode: 'window', basis: 'manufacturer', reminders: [] });
    expect(tpOf(caf).window).toEqual({ from_minute: 120, to_minute: 180, basis: 'manufacturer' });
    // El minuto cambia según la estrategia (150 con el plan mínimo, 160 con el de mayor ingesta): ninguno es universal
    expect(tpOf(caf).operational_intake).toBeNull();
    expect(tpOf(caf).intakes).toEqual([]);
    expect(tpOf(caf).operational_intakes_by_strategy.map((x) => [x.strategy_id, x.minute])).toEqual([['with_optional_minimum', 150], ['with_optional_maximum', 160]]);
    expect(serverInstructions(caf)).toMatch(/depende de la estrategia: aprox\. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta/);
    expect(tpOf(caf).basis_note).toMatch(/no del fabricante/);
    // Cantidad principal = plan sin opcional (no mezcla estrategias)
    expect(fuel.plan.quantity).toMatch(/^3–4 porción/);
  });
  it('Nootropics nunca se programa al inicio ni fuera de su ventana oficial', () => {
    const tp = tpOf(plan([betaFuel, nootropics], S(240, { sport_type: 'trail' })).selected.find((s) => s.product_id === 5));
    const mins = (tp.operational_intakes_by_strategy || tp.intakes).map((x) => x.minute);
    expect(mins.length).toBeGreaterThan(0);
    mins.forEach((m) => { expect(m).toBeGreaterThanOrEqual(180); expect(m).toBeLessThanOrEqual(230); });
  });
  it.each([[180, 'alto', 'ciclismo de montaña'], [240, 'alto', 'trail'], [240, 'medio', 'trail']])(
    'Nootropics %i min %s: su minuto en la tarjeta coincide con el de cada estrategia que lo incluye', (d, intensity, sport) => {
      const r = plan([betaFuel, nootropics], S(d, { intensity, sport_type: sport }));
      const fuelTp = tpOf(fuelOf(r));
      const nTp = tpOf(r.selected.find((s) => s.product_id === 5));
      const inFuel = fuelTp.strategies.filter((s) => s.includes_optional && s.intakes.length)
        .map((s) => [s.id, s.intakes.find((x) => x.product_id === 5).minute]);
      expect((nTp.operational_intakes_by_strategy || []).map((x) => [x.strategy_id, x.minute])).toEqual(inFuel);
      const distinct = new Set(inFuel.map(([, m]) => m));
      if (distinct.size > 1) {
        expect(nTp.operational_intake).toBeNull();
        expect(planTemporal(nTp).momentos_min).toBeUndefined();
        expect(planTemporal(nTp).momentos_por_estrategia).toHaveLength(distinct.size);
      } else if (inFuel.length) {
        expect(nTp.operational_intake.minute).toBe(inFuel[0][1]);
      } else {
        // Máximo orientativo: el combustible no tiene calendario; el opcional tiene su propia toma P5 en la ventana oficial
        expect(nTp.operational_intake.minute).toBeGreaterThanOrEqual(nTp.window.from_minute);
      }
    });
  it('trail 240 (máximo orientativo sin mínimo): sin calendario ni recordatorios', () => {
    const tp = tpOf(fuelOf(plan([betaFuel], S(240, { intensity: 'medio', sport_type: 'trail' }))));
    expect(tp).toMatchObject({ mode: 'max_only', basis: 'undetermined', intakes: [], reminders: [] });
    expect(tp.strategies[0]).toMatchObject({ id: 'orientative_max', servings: null, reminders: false });
  });
  it('trail 240 con Nootropics: el máximo por defecto es el plan sin opcional; con opcional es otra estrategia con su cafeína', () => {
    const r = plan([betaFuel, nootropics], S(240, { intensity: 'medio', sport_type: 'trail' }));
    const fuel = fuelOf(r);
    const [def, opt] = tpOf(fuel).strategies;
    expect(def).toMatchObject({ id: 'orientative_max', includes_optional: false, servings_max: fuel.usage_plan.discrete_without_optional.servings_max, caffeine_mg_max: 0 });
    expect(opt).toMatchObject({ id: 'with_optional_orientative_max', includes_optional: true, servings_max: fuel.usage_plan.discrete.servings_max, caffeine_mg_max: 200, reminders: false });
    expect(fuel.plan.quantity).toMatch(new RegExp(`^hasta ${def.servings_max} porciones`));
  });
  it('estrategia con cafeína: la cafeína de cada estrategia sale de SUS porciones', () => {
    const rec = fuelOf(plan([gel(6, 22, { caffeine: 60 })], S(90)));
    const s = tpOf(rec).strategies[0];
    expect(s.caffeine_mg).toBe(s.servings * 60);
  });
  it('alternativas: plan temporal propio, nunca con recordatorios', () => {
    const r = plan([betaFuel, gel(1, 22, { formulation: true })], S(90));
    const alt = fuelOf(r).alternatives[0];
    expect(alt.usage_plan.timing_plan.reminders).toEqual([]);
    expect(alt.usage_plan.timing_plan.reminder_note).toMatch(/Alternativa/);
  });
  it('productos opcionales (proteína después): ventana P7 desde el final, sin recordatorio automático', () => {
    const rec = plan([rego], S(90)).selected.find((s) => s.phase === 'despues');
    expect(rec.optional).toBe(true);
    expect(tpOf(rec)).toMatchObject({ reference: 'session_end', mode: 'after', basis: 'operational_policy', reminders: [] });
  });
});

describe('Consistencia: cantidad principal = timing_plan = estrategia por defecto', () => {
  const cases = [
    ['61 alta', [betaFuel], S(61)], ['76 alta', [betaFuel], S(76)], ['90 alta', [betaFuel], S(90)],
    ['120 baja', [betaFuel], S(120, { intensity: 'bajo' })], ['180 MTB', [betaFuel], S(180)],
    ['180 MTB + Nootropics', [betaFuel, nootropics], S(180)], ['240 trail alta + Nootropics', [betaFuel, nootropics], S(240, { sport_type: 'trail' })],
    ['240 trail media', [betaFuel], S(240, { intensity: 'medio', sport_type: 'trail' })],
    ['240 trail media + Nootropics', [betaFuel, nootropics], S(240, { intensity: 'medio', sport_type: 'trail' })],
    ['120 bebida', [fuelDrink], S(120)],
  ];
  it.each(cases)('%s', (_name, products, training) => {
    const rec = fuelOf(plan(products, training));
    const tp = tpOf(rec);
    const def = tp.strategies.find((s) => s.id === tp.default_strategy);
    expect(def).toBeTruthy();
    expect(def.includes_optional).toBe(false);
    const n = rec.plan.quantity.match(/^(?:hasta )?(\d+)(?:–(\d+))?/);
    if (tp.mode === 'max_only') {
      expect(tp.servings_max).toBe(def.servings_max);
      expect(rec.plan.quantity).toMatch(new RegExp(`^hasta ${def.servings_max} porciones`));
    } else {
      expect(tp.servings).toBe(def.servings);
      expect(Number(n[1])).toBe(def.servings);
      const max = tp.strategies.find((s) => s.id === 'maximum');
      expect(n[2] ? Number(n[2]) : def.servings).toBe(max ? max.servings : def.servings);
      expect(tp.intakes).toEqual(def.intakes);
      expect(tp.interval_minutes ?? null).toBe(def.interval_minutes ?? null);
      if (!rec.optional) expect(tp.reminders.map((m) => m.minute)).toEqual(def.intakes.map((x) => x.minute ?? x.reminder_minute));
    }
  });
});

describe('Antes y después (P7) — referencias inicio/final', () => {
  const pairOf = (phase, optional = false) => ({ phase, optional, product_id: 1, product_name: 'X', plan: { type: 'servings', servings: 1 },
    usage_plan: { type: 'servings', servings: 1 }, amount: { serving: '1 porción' } });
  it('después: referencia al FINAL de la sesión, aviso 30 min tras terminar (criterio del sistema)', () => {
    const tp = buildTimingPlan(pairOf('despues'), { durationMin: 90 });
    expect(tp).toMatchObject({ reference: 'session_end', basis: 'operational_policy', policies: ['P7'] });
    expect(tp.reminders).toEqual([{ reference: 'session_end', minute: 30, kind: 'after', label: 'Después de entrenar' }]);
    expect(tp.basis_note).toMatch(/no una ventana obligatoria/);
  });
  it('antes: referencia al inicio, aviso 30 min antes; opcional → sin aviso', () => {
    expect(buildTimingPlan(pairOf('antes'), { durationMin: 90 }).reminders).toEqual([{ reference: 'session_start', minute: -30, kind: 'before', label: 'Antes de entrenar' }]);
    expect(buildTimingPlan(pairOf('antes', true), { durationMin: 90 }).reminders).toEqual([]);
  });
  it('instrucción oficial verificada de momento (REGO): se conserva como ficha oficial; la ventana sigue siendo P7', () => {
    const p = { ...pairOf('despues'), instruction: { claim_key: 'current-rego-post', timing_details: 'Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.' } };
    const tp = buildTimingPlan(p, { durationMin: 90 });
    expect(tp.official_instruction).toEqual({ text: p.instruction.timing_details, claim_key: 'current-rego-post', basis: 'manufacturer' });
    // No contradice la ficha: la ventana pasa a 0–30 min tras terminar (no 2 h) y el aviso, al terminar
    expect(tp).toMatchObject({ basis: 'manufacturer', window: { from_minute: 0, to_minute: 30, basis: 'manufacturer' } });
    expect(tp.reminders).toEqual([{ reference: 'session_end', minute: 0, kind: 'after', label: 'Después de entrenar' }]);
    expect(timingPlanText(tp)).toBe('después de terminar, dentro de ~30 min según la ficha oficial');
    expect(timingPlanText(tp)).not.toMatch(/2 h/);
    const plus = buildTimingPlan({ ...pairOf('despues', true), instruction: { claim_key: 'current-regoplus-post', timing_details: 'Dentro de aproximadamente 30 min de finalizar, según la página oficial de gama.' } }, { durationMin: 90 });
    expect(plus).toMatchObject({ basis: 'manufacturer', window: { from_minute: 0, to_minute: 30 }, reminders: [] });
    expect(buildTimingPlan(pairOf('despues'), { durationMin: 90 }).official_instruction).toBeNull();
  });
  it('durante sin duración conocida: momento no determinado y sin avisos', () => {
    expect(buildTimingPlan(pairOf('durante'), { durationMin: null })).toMatchObject({ mode: 'undetermined', basis: 'undetermined', reminders: [] });
  });
});

describe('Formatos de consumo: geles frente a bebidas', () => {
  it('un gel de 60 ml es toma discreta; una bebida preparada es consumo progresivo', () => {
    expect(consumptionFormat({ amount: { serving: '60ml gel' } })).toBe('discrete');
    expect(consumptionFormat({ amount: { serving: '60ml' } })).toBe('discrete');
    expect(consumptionFormat({ amount: { serving: '1 sobre (82 g) en 600 ml' } })).toBe('progressive_drink');
    expect(consumptionFormat({ amount: { serving: '500ml drink' } })).toBe('progressive_drink');
  });
  it('bebida de combustible (tipo BETA Fuel 80): ventanas de sorbos, sin minuto de toma de la porción entera', () => {
    const rec = fuelOf(plan([fuelDrink], S(120)));
    const tp = tpOf(rec);
    expect(tp.format).toBe('progressive_drink');
    expect(tp.mode).toBe('progressive');
    expect(tp.intakes.every((x) => x.minute === null && x.mode === 'progressive')).toBe(true);
    expect(tp.reminders.every((m) => m.kind === 'progressive_start')).toBe(true);
    expectValidIntakes(tp.intakes, 120);
    expect(timingPlanText(tp)).toMatch(/sorbos/);
  });
  it('como alternativa de un gel, la bebida conserva su formato progresivo', () => {
    const r = plan([betaFuel, fuelDrink], S(120));
    const all = [fuelOf(r), ...fuelOf(r).alternatives.map((a) => ({ product_id: a.product_id, usage_plan: a.usage_plan }))];
    const drink = all.find((x) => x.product_id === 17);
    expect(drink).toBeTruthy();
    expect(drink.usage_plan.timing_plan.format).toBe('progressive_drink');
  });
});

describe('Gemini: plan temporal en el contexto y validación de instrucciones temporales', () => {
  const setup = (training = S(90), products = [betaFuel]) => {
    const r = plan(products, training);
    const shortlist = r.selected;
    shortlist.forEach((p) => { p.instructions_text = serverInstructions(p); });
    const { context, refs } = buildEvidenceContext({ profile: { primary_goal: 'resistencia' }, session: r.session, shortlist, chunksByClaim: new Map() });
    return { r, shortlist, context, refs };
  };
  const answer = (refs, shortlist, text) => {
    const det = buildDeterministicResponse({ selected: shortlist, refs });
    det.explanations[0].explanation = text;
    return det;
  };
  it('el contexto incluye plan_temporal estructurado (sin fechas, horas reales ni notas libres)', () => {
    const { context } = setup();
    const pt = context.productos[0].plan_temporal;
    expect(pt).toMatchObject({ fase: 'durante', referencia: 'session_start', modo: 'distributed', tomas: 2, momentos_min: [25, 70], origen: 'operational_policy' });
    expect(Object.keys(context.sesion).sort()).toEqual(['ambiente', 'deporte', 'duracion_min', 'intensidad', 'tipo', 'tipo_de_ejercicio']);
    expect(JSON.stringify({ perfil: context.perfil, sesion: context.sesion, pt })).not.toMatch(/session_date|start_time|fecha|hora_inicio|notes|notas/);
    expect(buildEvidencePrompt(context)).toMatch(/REGLAS DE TIEMPO/);
    expect(buildEvidencePrompt(context)).toMatch(/16\. No afirmes que existe una ventana obligatoria/);
  });
  it.each([
    ['Tómalo a los 60 min para mantener la energía (C1).', /instrucción temporal/],
    ['Consúmelo cada 20 min durante la salida (C1).', /instrucción temporal/],
    ['Tómalo al terminar la sesión para reponer (C1).', /contradice la fase/],
    ['Hazlo en el minuto 45 (C1).', /instrucción temporal/],
    ['Toma el gel 90 min después de empezar.', /instrucción temporal/],
  ])('rechaza "%s" y usa el respaldo determinista solo para esa explicación', (text, why) => {
    const { refs, shortlist, r } = setup();
    const { accepted, discarded } = validateExplanations(answer(refs, shortlist, text), { refs, shortlist, session: r.session });
    expect(accepted[0].source).toBe('fallback');
    expect(discarded[0].reason).toMatch(why);
    // El plan no cambia: el respaldo no toca timing_plan
    expect(accepted[0].pair.usage_plan.timing_plan.intakes.map((x) => x.minute)).toEqual([25, 70]);
  });
  it('acepta una explicación que describe la evidencia (duración de los estudios o de la sesión) sin dar instrucciones', () => {
    const { refs, shortlist, r } = setup();
    const text = 'La guía AIS indica 30–60 g/h de carbohidrato en ejercicio de resistencia; tu sesión de 90 min entra en ese contexto. Es evidencia del ingrediente, no del producto (C1).';
    const { accepted } = validateExplanations(answer(refs, shortlist, text), { refs, shortlist, session: r.session });
    expect(accepted[0].source).toBe('llm');
  });
  it('una cantidad científica no se convierte en instrucción del producto; un máximo no se vuelve obligación', () => {
    const { shortlist } = setup();
    const cited = shortlist[0].supporting.map((s) => s.claim);
    // "30 g" figura en la evidencia (30–60 g por hora) pero no en el plan: como orden para el producto se rechaza
    expect(unsupportedQuantity('Consume 30 g de carbohidrato con este gel.', shortlist[0], cited)).toBe('30 g');
    expect(unsupportedQuantity('La posición ISSN describe 30–60 g de carbohidrato por hora en ejercicio intenso.', shortlist[0], cited)).toBeNull();
    expect(unsupportedQuantity('Toma 75 g/h.', shortlist[0], cited)).toBe('75 g/h');
    const trail = plan([betaFuel], S(240, { intensity: 'medio', sport_type: 'trail' })).selected[0];
    expect(unsupportedQuantity('Debes tomar hasta 9 porciones en la sesión.', trail, [])).toMatch(/máximo orientativo/);
  });
  it('una duración no se transforma en minuto de consumo; la recuperación se explica sin instrucciones temporales nuevas', () => {
    const { shortlist } = setup();
    expect(temporalViolation('Tómalo cuando lleves 90 min.', shortlist[0], [], { durationMin: 90 })).toMatch(/cifra de tiempo en una instrucción/);
    const post = plan([rego], S(90)).selected[0];
    expect(temporalViolation('Aporta proteína para apoyar la recuperación tras el ejercicio.', post, [])).toBeNull();
    expect(temporalViolation('Tómalo dentro de los 30 minutos: la ventana anabólica se cierra.', post, [])).toMatch(/ventana temporal propia|ventana anabólica/);
  });
  it('el respaldo determinista no reproduce instrucciones de un claim fuera de contexto', () => {
    const { shortlist } = setup();
    const pair = { ...shortlist[0], supporting: [{ ...shortlist[0].supporting[0],
      claim: { ...shortlist[0].supporting[0].claim, result_summary: 'Recomienda 30–60 g/h. Consume una solución al 6–8 % cada 10–15 min.' } }, ...shortlist[0].supporting.slice(1)] };
    const text = deterministicExplanation(pair);
    expect(text).toMatch(/30–60 g\/h/);
    expect(text).not.toMatch(/cada 10–15/);
  });
  it('Gemini no disponible: mismo plan temporal (no depende de la respuesta del modelo)', () => {
    const a = setup();
    const b = setup();
    validateExplanations(null, { refs: a.refs, shortlist: a.shortlist, session: a.r.session });
    validateExplanations(answer(b.refs, b.shortlist, 'Tómalo a los 60 min (C1).'), { refs: b.refs, shortlist: b.shortlist, session: b.r.session });
    expect(a.shortlist.map((p) => p.usage_plan.timing_plan)).toEqual(b.shortlist.map((p) => p.usage_plan.timing_plan));
  });
});

describe('Corpus de prueba alineado', () => {
  it('Kerksick exige > 60 min (min_exclusive) y AIS 45–75 no aporta dosis', () => {
    expect(kerksickCho.conditions).toMatchObject({ min_exercise_minutes: 60, min_exclusive: true });
    expect(aisSmall.dose_value).toBeNull();
    expect(CORPUS).toContain(aisSmall);
    expect(fuelingDiscrete).toBeTypeOf('function');
  });
});
