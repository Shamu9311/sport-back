// Pruebas unitarias (puras) de la selección por huecos de Evidence RAG: políticas P1–P4, cafeína acumulada, plan
// discreto coherente, alternativas y "el servidor decide; Gemini explica". Sin base de datos.
import { describe, it, expect } from 'vitest';
import { functionOf, FUNCTIONS, MAX_RECOMMENDATIONS, fuelingDiscrete } from '../../services/evidenceEligibilityService.js';
import { buildEvidenceContext, validateExplanations, buildDeterministicResponse, serverInstructions } from '../../services/evidencePromptService.js';
import { PROLONGED_EXERCISE_MINUTES, LOW_TOLERANCE_CAFFEINE_MAX_MG } from '../../services/recommendationPolicy.js';
import { betaFuel, gel, rego, hydroBerry, nootropics, product, ing, withIngredient, CORPUS, PROFILE, S, plan, slotKeys } from './fixtures/corpus.js';

const regoPlus = { ...rego, product_id: 12, name: 'Producto 12', ingredients: [ing('protein', 24, 'g'), ing('carbohydrate', 40, 'g')] };
const of = (r, phase, role) => r.selected.find((s) => s.phase === phase && s.role === role);

describe('Huecos fase + función', () => {
  it('funciones neutras: proteína → protein_support antes y después (nunca "recovery")', () => {
    expect(functionOf('protein', 'pre')).toBe('protein_support');
    expect(functionOf('protein', 'post')).toBe('protein_support');
    expect(functionOf('carbohydrate', 'during')).toBe('fueling');
    expect(functionOf('sodium', 'during')).toBe('hydration');
    expect(functionOf('caffeine', 'pre')).toBe('caffeine');
  });

  it('dos productos fueling en la misma fase → uno principal y el otro como alternativa con su plan completo', () => {
    const r = plan([betaFuel, gel(1, 22, { formulation: true })], S(90));
    const fueling = r.selected.filter((s) => s.phase === 'durante' && s.role === 'fueling');
    expect(fueling).toHaveLength(1);
    expect(fueling[0].alternatives).toHaveLength(1);
    expect(fueling[0].alternatives[0].usage_plan.discrete).toBeTruthy();
  });

  it('fueling + hydration coexisten en calor; protein_support + hydration después solo si hay dosis aplicable', () => {
    const r = plan([betaFuel, hydroBerry, rego], S(90, { weather: 'calido' }));
    expect(r.selected.filter((s) => s.phase === 'durante').map((s) => s.role).sort()).toEqual(['fueling', 'hydration']);
    expect(of(r, 'despues', 'hydration')).toBeUndefined(); // la dosis de sodio es solo "durante"
    expect(new Set(slotKeys(r.selected)).size).toBe(slotKeys(r.selected).length);
  });

  it('el mismo producto se repite; porciones/h = objetivo ÷ gramos por porción (40, 22 y 30 g con 30–60 g/h)', () => {
    // Tasa del objetivo (promedio mínimo por hora)
    const lo = (cho) => plan([gel(1, cho)], S(90)).selected[0].plan.servings_per_hour[0];
    expect(lo(40)).toBe(0.8);
    expect(lo(22)).toBe(1.4);
    expect(lo(30)).toBe(1);
    // Lo mostrado sale del consumo real: 90 min a 30–60 g/h con 40 g → 2 geles enteros (45–90 g → 2), ≈1,3/h
    const rec = plan([betaFuel], S(90)).selected[0];
    expect(rec.usage_plan.repeat_same_product).toBe(true);
    expect(rec.usage_plan.discrete).toMatchObject({ servings_min: 2, servings_max: 2, avg_g_per_hour_min: 53 });
    expect(rec.usage_plan.servings_per_hour_min).toBe(1.33);
    expect(rec.plan.quantity.startsWith('2 porción(es) en la sesión (≈53 g/h en promedio)')).toBe(true);
  });

  it('cadence_unverified no permite varias porciones por hora (no compite por tasa)', () => {
    const r = plan([gel(2, 40, { verified: false }), betaFuel], S(90));
    expect(r.rejected.some((x) => x.product_id === 2 && /cadence_unverified/.test(x.reason))).toBe(true);
    expect(of(r, 'durante', 'fueling').alternatives.map((a) => a.product_id)).not.toContain(2);
  });

  it('el máximo se aplica a las recomendaciones principales, no a las alternativas', () => {
    const r = plan([betaFuel, gel(1, 22), hydroBerry, rego, regoPlus], S(90, { weather: 'calido' }), PROFILE, undefined, { max: 2 });
    expect(r.selected).toHaveLength(2);
    expect(r.selected.reduce((n, s) => n + s.alternatives.length, 0)).toBeGreaterThan(0);
    expect(r.decisions.some((d) => /máximo de 2/.test(d.reason))).toBe(true);
    expect(MAX_RECOMMENDATIONS).toBe(5);
  });
});

describe('P1 — proteína', () => {
  it('como máximo una toma por sesión, preferentemente después', () => {
    const r = plan([rego, regoPlus], S(90));
    const prot = r.selected.filter((s) => s.role === 'protein_support');
    expect(prot.map((s) => s.phase)).toEqual(['despues']);
    expect(prot[0].usage_plan.optional).toBe(true);
    expect(prot[0].usage_plan.policy_notes.join(' ')).toMatch(/opcional/);
  });
  it('no se ofrece tras una sesión corta o ligera de resistencia aeróbica', () => {
    expect(plan([rego], S(45)).selected).toHaveLength(0);
    expect(plan([rego], S(120, { intensity: 'bajo' })).selected).toHaveLength(0);
  });
  it('en fuerza con objetivo muscular sí se ofrece (después)', () => {
    const r = plan([rego], S(60, { type: 'fuerza', sport_type: 'fuerza' }), { primary_goal: 'ganar musculo' });
    expect(r.selected.map((s) => `${s.phase}|${s.role}`)).toEqual(['despues|protein_support']);
  });
});

describe('P2/P3/P4 — cafeína', () => {
  it('P3: no se llena el hueco de cafeína sin objetivo de rendimiento o con intensidad baja', () => {
    expect(plan([betaFuel, nootropics], S(180), { primary_goal: 'por salud' }).selected.some((s) => s.role === 'caffeine')).toBe(false);
    expect(plan([betaFuel, nootropics], S(180, { intensity: 'bajo' })).selected.some((s) => s.role === 'caffeine')).toBe(false);
  });
  it(`P4: la instrucción "fases finales de ejercicio prolongado" no se habilita con ≤ ${PROLONGED_EXERCISE_MINUTES} min`, () => {
    for (const d of [30, 60, 90, 150]) expect(plan([betaFuel, nootropics], S(d)).selected.some((s) => s.product_id === 5)).toBe(false);
    expect(plan([betaFuel, nootropics], S(180)).selected.some((s) => s.product_id === 5)).toBe(true);
  });
  it('co-ingestión: la cafeína a dosis bajas solo con carbohidrato en la misma fase', () => {
    const pureCaffeine = product(70, ['hydration'], ['caffeine'], [ing('caffeine', 150, 'mg')],
      { instructions: [{ claim_id: 970, source_id: 99, timing_context: ['during'], dose_unit: 'servings_per_day', dose_value_max: 1, conditions: {} }] });
    const alone = plan([pureCaffeine], S(180));
    expect(alone.selected).toHaveLength(0);
    expect(alone.decisions.some((d) => /junto con carbohidrato/.test(d.reason))).toBe(true);
  });
  it('cafeína acumulada de todas las porciones; un gel con CHO y cafeína cubre ambas funciones con el MISMO plan', () => {
    // 90 min a 30–60 g/h con 22 g → 3–4 geles enteros; 60 mg cada uno: 3 geles = 2.57 mg/kg (cubre la banda 2–3);
    // 4 geles = 3.43 mg/kg supera el máximo del claim aplicable → como máximo 3 geles en la sesión
    const r = plan([gel(6, 22, { caffeine: 60 })], S(90));
    const rec = r.selected[0];
    expect(rec.role).toBe('fueling');
    expect(rec.also_covers).toEqual(['caffeine']);
    expect(rec.usage_plan.discrete).toMatchObject({ servings_min: 3, servings_max: 3 });
    expect(rec.usage_plan.caffeine).toMatchObject({ mg_min: 180, mg_max: 180 });
    expect(r.caffeine.mg_per_kg_max).toBeLessThanOrEqual(3);
    expect(r.caffeine.safety_note).toMatch(/no límites universales de seguridad/);
  });
  it('no añade un segundo producto cafeinado si la cafeína ya está cubierta', () => {
    const r = plan([gel(6, 22, { caffeine: 60 }), nootropics], S(180));
    expect(r.selected.filter((s) => s.usage_plan.caffeine)).toHaveLength(1);
  });
  it('un gel cafeinado cuyo plan necesario excede el máximo del claim se descarta y no aparece como alternativa', () => {
    const r = plan([gel(7, 40, { caffeine: 150, formulation: true }), betaFuel], S(180));
    expect(of(r, 'durante', 'fueling').product_id).toBe(25);
    expect(of(r, 'durante', 'fueling').alternatives.map((a) => a.product_id)).not.toContain(7);
    expect(r.decisions.find((d) => d.product_id === 7).reason).toMatch(/como máximo 3 mg\/kg/);
  });
  it(`P2: con tolerancia baja la cafeína acumulada de la sesión no supera ${LOW_TOLERANCE_CAFFEINE_MAX_MG} mg`, () => {
    const r = plan([gel(6, 22, { caffeine: 25 })], S(90), { caffeine_tolerance: 'bajo' });
    const mg = r.caffeine?.mg_max ?? 0;
    expect(mg).toBeLessThanOrEqual(LOW_TOLERANCE_CAFFEINE_MAX_MG);
    expect(r.selected.some((s) => s.role === 'caffeine')).toBe(false);
  });
});

describe('Plan completo coherente', () => {
  it('la sustitución se descuenta: 3 h a 30–60 g/h con Nootropics → 2–3 geles + 1 Nootropics, dentro del objetivo', () => {
    const r = plan([betaFuel, nootropics], S(180));
    const fuel = of(r, 'durante', 'fueling');
    const d = fuel.usage_plan.discrete;
    expect(d).toMatchObject({ servings_min: 2, servings_max: 3 });
    expect(d.total_g_min).toBeGreaterThanOrEqual(30 * 3);
    expect(d.total_g_max).toBeLessThanOrEqual(60 * 3);
    expect(of(r, 'durante', 'caffeine').usage_plan.replaces).toMatchObject({ product_id: 25, servings: 1, carbohydrate_g: 40 });
    expect(serverInstructions(fuel)).toMatch(/2–3 porción/);
  });
  it('producto opcional con cafeína: dos planes (con y sin él) que no se suman, y ventana de la última hora', () => {
    const r = plan([betaFuel, nootropics], S(180));
    const fuel = of(r, 'durante', 'fueling');
    expect(fuel.usage_plan.discrete).toMatchObject({ servings_min: 2, servings_max: 3 });
    expect(fuel.usage_plan.discrete_without_optional).toMatchObject({ servings_min: 3, servings_max: 4 });
    expect(fuel.usage_plan.discrete_without_optional.total_g_min).toBeGreaterThanOrEqual(90);
    // Plan por defecto (sin opcional) primero; el plan con el opcional es otra estrategia que no se suma
    expect(serverInstructions(fuel)).toMatch(/^3–4 porción\(es\) de este producto/);
    expect(serverInstructions(fuel)).toMatch(/opción distinta, si eliges .*no se suman/);
    const caf = of(r, 'durante', 'caffeine');
    expect(caf.usage_plan.window).toMatchObject({ from_minute: 120, to_minute: 180, minutes: 60 });
    expect(serverInstructions(caf)).toMatch(/min 120–180/);
    expect(caf.usage_plan.optional).toBe(true);
    expect(r.caffeine).toMatchObject({ mg_min: 200, mg_max: 200 });
  });

  it('objetivo hasta: sin mínimo ni intervalo obligatorio y sin contradicción entre el máximo horario y el promedio', () => {
    const r = plan([betaFuel], S(240, { intensity: 'medio', sport_type: 'trail' }));
    const fuel = of(r, 'durante', 'fueling');
    const d = fuel.usage_plan.discrete;
    expect(d.servings_min).toBeNull();
    expect(d.avg_g_per_hour_min).toBeNull();
    expect(fuel.usage_plan.interval_minutes_min).toBeNull();
    expect(d.avg_g_per_hour_max).toBeLessThanOrEqual(fuel.target.max);
    expect(d.servings_max * 40 / 4).toBeLessThanOrEqual(fuel.target.max);
    expect(fuel.plan.quantity).toMatch(/^hasta [0-9]+ porciones en la sesión/);
    expect(serverInstructions(fuel)).toMatch(/no fija un mínimo/);
  });

  it('trail 4 h: totales exactos (9 geles = 360 g = 90 g/h; con Nootropics, 8 + 1 incluido en el total)', () => {
    const solo = of(plan([betaFuel], S(240, { intensity: 'medio', sport_type: 'trail' })), 'durante', 'fueling').usage_plan.discrete;
    expect(solo).toMatchObject({ servings_min: null, servings_max: 9, total_g_max: 360, avg_g_per_hour_max: 90 });
    const r = plan([betaFuel, nootropics], S(240, { intensity: 'medio', sport_type: 'trail' }));
    const fuel = of(r, 'durante', 'fueling');
    expect(fuel.usage_plan.discrete).toMatchObject({ servings_max: 8, total_g_max: 360, avg_g_per_hour_max: 90 });
    expect(fuel.usage_plan.discrete_without_optional).toMatchObject({ servings_max: 9, total_g_max: 360 });
    expect(serverInstructions(fuel)).toMatch(/^hasta 9 porciones de este producto/);
    expect(serverInstructions(fuel)).toMatch(/opción distinta, si eliges .*: hasta 8 porción/);
    expect(serverInstructions(fuel)).toMatch(/no una cantidad necesaria/);
  });

  it('objetivo contextual de competición (nivel C, intensidad alta): se muestra aparte y no amplía el rango principal', () => {
    const vitale = withIngredient('carbohydrate', { source_id: 60, claim_key: 'vitale-cho-events-gt-2_5h', timing_context: ['during'], justified_timings: ['during'],
      dose_value: 60, dose_value_max: 70, dose_unit: 'g/h', evidence_strength: 'C', source_evidence_level: 'C', outcome_domain: 'performance',
      conditions: { min_exercise_minutes: 150, min_exclusive: true, exercise_type: ['endurance'], intensity: ['high'] } });
    // 'hasta 90 si se tolera' de la MISMA fuente no hereda el 60 ni amplía el objetivo contextual
    const vitaleUpTo = withIngredient('carbohydrate', { source_id: 60, claim_key: 'vitale-cho-up-to-90-if-tolerated', timing_context: ['during'], justified_timings: ['during'],
      dose_value_max: 90, dose_unit: 'g/h', evidence_strength: 'C', source_evidence_level: 'C', conditions: { min_exercise_minutes: 150, min_exclusive: true, exercise_type: ['endurance'] } });
    const high = of(plan([betaFuel], S(180), PROFILE, [...CORPUS, vitale, vitaleUpTo]), 'durante', 'fueling');
    expect(high.target.upper_orientative).toBe(90);
    expect(high.target).toMatchObject({ min: 30, max: 60, contextual_min: 60, contextual_max: 70 });
    expect(high.usage_plan.contextual_target.note).toMatch(/no obligatorio/);
    const moderate = of(plan([betaFuel], S(180, { intensity: 'medio' }), PROFILE, [...CORPUS, vitale]), 'durante', 'fueling');
    expect(moderate.target.contextual_min).toBeNull();
    expect(moderate.usage_plan.contextual_target).toBeNull();
  });

  it('una guía de dosis sin cifra (AIS 45–75 min) no hereda dosis ni genera recomendaciones', () => {
    const small = withIngredient('carbohydrate', { source_id: 10, claim_key: 'ais-gel-carb-45-75-small', timing_context: ['during'], justified_timings: ['during'],
      conditions: { min_exercise_minutes: 45, max_exercise_minutes: 75, intensity: ['high'], exercise_type: ['endurance', 'intermittent'] } });
    expect(plan([betaFuel], S(50), PROFILE, [...CORPUS, small]).selected).toHaveLength(0);
    const at70 = of(plan([betaFuel], S(70), PROFILE, [...CORPUS, small]), 'durante', 'fueling');
    expect(at70.supporting.map((x) => x.claim.claim_key)).not.toContain('ais-gel-carb-45-75-small');
  });

  it('sin una cantidad entera viable, el producto no se recomienda', () => {
    const big = gel(80, 90, { max: 1 }); // 90 g por porción con 30–60 g/h en 60 min (intensidad moderada: fuera de P6)
    const r = plan([big], S(60, { intensity: 'medio' }));
    expect(r.selected).toHaveLength(0);
    expect(r.decisions.some((x) => /cantidad entera/.test(x.reason))).toBe(true);
    expect(fuelingDiscrete({ plan: { type: 'servings' } }, [], {})).toEqual({ viable: true });
  });
  it('límite diario del fabricante sumando todas las fases', () => {
    const daily = { ...rego, product_id: 90, instructions: [
      { claim_id: 990, source_id: 99, timing_context: ['pre'], dose_unit: 'servings_per_day', dose_value_max: 1, conditions: {} },
      { claim_id: 991, source_id: 99, timing_context: ['post'], dose_unit: 'servings_per_day', dose_value_max: 1, conditions: {} }] };
    const r = plan([daily], S(60, { type: 'fuerza', sport_type: 'fuerza' }), { primary_goal: 'ganar musculo' });
    expect(r.selected.filter((s) => s.product_id === 90)).toHaveLength(1);
  });
  it('una alternativa que pierde una función cubierta por el principal lo advierte', () => {
    const r = plan([gel(6, 22, { caffeine: 60 }), gel(1, 22)], S(90));
    const alt = of(r, 'durante', 'fueling').alternatives.find((a) => a.product_id === 1);
    expect(alt.coverage_loss).toEqual(['caffeine']);
  });
  it('no fuerza fases: sin evidencia para antes/después solo devuelve "durante"', () => {
    expect(plan([betaFuel], S(90)).selected.map((s) => s.phase)).toEqual(['durante']);
  });
  it('todas las funciones son conocidas', () => {
    plan([betaFuel, rego, hydroBerry, nootropics], S(180, { weather: 'calido' })).selected.forEach((s) => expect(FUNCTIONS).toContain(s.role));
  });
});

describe('El servidor decide; Gemini solo explica', () => {
  const r = plan([betaFuel, gel(1, 22), rego, nootropics], S(180));
  const shortlist = r.selected;
  shortlist.forEach((p) => { p.instructions_text = serverInstructions(p); });
  const { refs } = buildEvidenceContext({ profile: {}, session: r.session, shortlist, chunksByClaim: new Map() });
  const refOfPair = (p) => [...refs.products.values()].find((x) => x.pair === p).ref;
  const supportRef = (p) => [...refs.claims.values()].find((c) => c.claim.claim_id === p.supporting[0].claim.claim_id).ref;
  const full = () => buildDeterministicResponse({ selected: shortlist, refs });
  const ids = (accepted) => accepted.map((a) => `${a.pair.phase}|${a.pair.product_id}`);

  it('si Gemini omite una recomendación, se usa el respaldo solo para esa y el conjunto no cambia', () => {
    const resp = full();
    resp.explanations = resp.explanations.slice(1);
    const v = validateExplanations(resp, { refs, shortlist });
    expect(ids(v.accepted)).toEqual(ids(validateExplanations(full(), { refs, shortlist }).accepted));
    expect(v.accepted.filter((a) => a.source === 'fallback')).toHaveLength(1);
  });
  it('referencias inválidas rechazan la explicación, no la recomendación', () => {
    const resp = full();
    resp.explanations[0].evidence = [{ claim_ref: 'C999', role: 'supports' }];
    const v = validateExplanations(resp, { refs, shortlist });
    expect(v.accepted).toHaveLength(shortlist.length);
    expect(v.discarded[0].reason).toMatch(/claim inexistente/);
  });
  it('una explicación con cantidades que no están en el plan se rechaza', () => {
    const fuel = shortlist.find((p) => p.role === 'fueling');
    const v = validateExplanations({ explanations: [{ product_ref: refOfPair(fuel), explanation: 'Toma 5 geles por hora para llegar a 200 g/h.',
      evidence: [{ claim_ref: supportRef(fuel), role: 'supports' }] }] }, { refs, shortlist });
    expect(v.accepted.find((a) => a.pair === fuel).source).toBe('fallback');
    expect(v.discarded.some((d) => /cantidad no respaldada/.test(d.reason))).toBe(true);
  });
  it('mencionar la duración de la sesión no es una cantidad no respaldada', () => {
    const fuel = shortlist.find((p) => p.role === 'fueling');
    const v = validateExplanations({ explanations: [{ product_ref: refOfPair(fuel), explanation: 'En una sesión de 180 minutos (3 horas) la evidencia respalda el carbohidrato durante el ejercicio.',
      evidence: [{ claim_ref: supportRef(fuel), role: 'supports' }] }] }, { refs, shortlist, session: r.session });
    expect(v.accepted.find((a) => a.pair === fuel).source).toBe('llm');
  });
  it('Gemini no puede añadir productos ni sustituir el principal por una alternativa', () => {
    const fuel = shortlist.find((p) => p.role === 'fueling');
    const altId = fuel.alternatives[0]?.product_id ?? 1;
    const v = validateExplanations({ explanations: [{ product_ref: 'P99', product_id: altId, explanation: 'Mejor el otro gel.', evidence: [] }] }, { refs, shortlist });
    expect(ids(v.accepted)).toEqual(shortlist.map((p) => `${p.phase}|${p.product_id}`));
    expect(v.discarded.some((d) => /no decidido por el servidor/.test(d.reason))).toBe(true);
  });
  it('sin Gemini, todas las explicaciones son deterministas y el plan es el mismo', () => {
    const v = validateExplanations(null, { refs, shortlist });
    expect(v.accepted.every((a) => a.source === 'fallback')).toBe(true);
    expect(ids(v.accepted)).toEqual(shortlist.map((p) => `${p.phase}|${p.product_id}`));
  });
});
