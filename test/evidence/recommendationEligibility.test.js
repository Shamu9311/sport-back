// Pruebas unitarias (puras) de la elegibilidad Evidence RAG: dosis, aplicabilidad, unidades, matices y filtros duros.
import { describe, it, expect } from 'vitest';
import {
  computeEligibility, normalizeSession, resolveDose, computePlan, conditionsMatch, applicabilityOf, convertMass,
} from '../../services/evidenceEligibilityService.js';
import { passesHardFilters } from '../../services/retrievalService.js';
import { checkDiet } from '../../services/dietRules.js';
import {
  roleMatrix, CORPUS, betaFuel, gel, rego, hydroBerry, nootropics, product, ing, withIngredient, claim, PROFILE, S, plan,
  aisCho, aisUltra, kerksickCho, iocLow, guestMin, hearrisPerf, obrien,
} from './fixtures/corpus.js';

const elig = (products, training, profile = PROFILE, claims = CORPUS) =>
  computeEligibility({ products, claims, roleMatrix }, normalizeSession(training, { ...PROFILE, ...profile }));
const fuel = (r, id = 25) => r.eligible.find((e) => e.product_id === id && e.nutrient === 'carbohydrate' && e.timing === 'during');

describe('Dosis de carbohidrato: rangos explícitos, máximos orientativos y límites de duración', () => {
  it('59 min no habilita carbohidrato durante; 60 min de intensidad moderada sí (AIS 1–2,5 h: 30–60 g/h)', () => {
    expect(fuel(elig([betaFuel], S(59)))).toBeUndefined();
    expect(fuel(elig([betaFuel], S(60, { intensity: 'medio' }))).dose).toMatchObject({ lo: 30, hi: 60, target_type: 'range' });
    // Con alta intensidad, 60 min cae en el contexto AIS 45–75 (P6) y Kerksick exige > 60 min: sin porción automática
    expect(fuel(elig([betaFuel], S(60)))).toBeUndefined();
  });

  it('150 min: aplica la banda 1–2.5 h (máx. inclusivo) y no la de "> 2.5 h" (min_exclusive)', () => {
    const p = fuel(elig([betaFuel], S(150)));
    expect(p.dose).toMatchObject({ lo: 30, hi: 60, upper_orientative: null });
    expect(p.supporting.map((s) => s.claim.claim_key)).not.toContain('ais-gel-carb-ultra');
  });

  it('180 min e intensidad alta: rango explícito aplicable (Kerksick 30–60) y "hasta 90" solo como máximo orientativo', () => {
    const p = fuel(elig([betaFuel], S(180)));
    expect(p.dose).toMatchObject({ lo: 30, hi: 60, target_type: 'range', upper_orientative: 90 });
    expect(p.orientative_plan.servings_per_hour[1]).toBeLessThanOrEqual(2.25);
  });

  it('no hereda mínimos de claims no aplicables: a 180 min el claim AIS "hasta 90" no toma el 30 de la banda 1–2.5 h', () => {
    const d = resolveDose(aisUltra, 'during', CORPUS, normalizeSession(S(180, { intensity: 'bajo' }), PROFILE));
    expect(d).toMatchObject({ lo: null, hi: 90, target_type: 'up_to' });
  });

  it('180 min e intensidad baja: solo un máximo orientativo → plan "hasta", sin mínimo obligatorio', () => {
    const p = fuel(elig([betaFuel], S(180, { intensity: 'bajo' })));
    expect(p.dose).toMatchObject({ lo: null, hi: 90, target_type: 'up_to' });
    expect(p.plan.servings_per_hour[0]).toBeNull();
    expect(p.plan.quantity).toMatch(/^hasta/);
  });

  it('> 60 g/h solo con formulación de varios carbohidratos habilitada por un claim revisado', () => {
    const single = fuel(elig([gel(1, 40)], S(180, { intensity: 'bajo' })), 1);
    expect(single.dose.hi).toBe(60);
    const declaredButNoClaim = fuel(elig([gel(1, 40, { formulation: true })], S(180, { intensity: 'bajo' }), PROFILE, CORPUS.filter((c) => c !== obrien)), 1);
    expect(declaredButNoClaim.dose.hi).toBe(60);
  });

  it('redondeo seguro: nunca supera el máximo ni la cadencia (2.25/h → 2.2/h; mínimo hacia arriba)', () => {
    const p = computePlan({ dose: { kind: 'rate', unit: 'g/h', lo: 30, hi: 90 }, amount: { amount: 40, unit: 'g' }, session: {},
      status: 'cadence_verified', cadence: { per: 'hour', max: 3 }, nutrient: 'carbohydrate' });
    expect(p.servings_per_hour).toEqual([0.8, 2.2]);
    expect(p.achievable_g_per_hour[1]).toBeLessThanOrEqual(90);
    expect(p.achievable_g_per_hour[0]).toBeGreaterThanOrEqual(30);
    const capped = computePlan({ dose: { kind: 'rate', unit: 'g/h', lo: 30, hi: 90 }, amount: { amount: 22, unit: 'g' }, session: {},
      status: 'cadence_verified', cadence: { per: 'hour', max: 3 }, nutrient: 'carbohydrate' });
    expect(capped.servings_per_hour[1]).toBe(3);
  });
});

describe('Unidades', () => {
  it('convierte g/mg/µg y rechaza dimensiones distintas', () => {
    expect(convertMass(400, 'ug', 'mg')).toBeCloseTo(0.4);
    expect(convertMass(1, 'g', 'mg')).toBe(1000);
    expect(convertMass(1, 'ml', 'g')).toBeNull();
    const p = computePlan({ dose: { kind: 'per_intake', unit: 'g', lo: 20, hi: 40 }, amount: { amount: 20000, unit: 'mg' }, session: {}, status: 'cadence_unverified' });
    expect(p).toMatchObject({ viable: true, servings: 1 });
    const bad = computePlan({ dose: { kind: 'per_intake', unit: 'g', lo: 20, hi: 40 }, amount: { amount: 250, unit: 'ml' }, session: {}, status: 'cadence_unverified' });
    expect(bad.viable).toBe(false);
  });

  it('g/kg/h (recuperación rápida de glucógeno) no está soportado y exige un dato que la app no registra', () => {
    const r = elig([rego], S(90));
    expect(r.rejected.some((x) => /recuperación corto|g\/kg\/h/.test(x.reason))).toBe(true);
    expect(r.eligible.some((e) => e.timing === 'post' && e.nutrient === 'carbohydrate')).toBe(false);
  });

  it('un máximo sin mínimo eficaz aplicable no justifica una dosis por toma; con el mínimo de Guest es contextual', () => {
    const session = normalizeSession(S(180), PROFILE);
    const noFloor = resolveDose(iocLow, 'during', CORPUS.filter((c) => c !== guestMin), session);
    expect(noFloor.target_type).toBe('up_to');
    expect(computePlan({ dose: noFloor, amount: { amount: 75, unit: 'mg' }, session, status: 'cadence_verified', cadence: { per: 'hour', max: 3 } }).viable).toBe(false);
    const withFloor = resolveDose(iocLow, 'during', CORPUS, session);
    expect(withFloor).toMatchObject({ lo: 2, hi: 3, tier: 'contextual', target_type: 'derived' });
  });
});

describe('Aplicabilidad contextual', () => {
  it('una guía general sin deporte concreto es directamente aplicable a su tipo de ejercicio', () => {
    expect(applicabilityOf(aisCho, normalizeSession(S(90, { sport_type: 'trail' }), PROFILE)).level).toBe('direct');
  });
  it('un estudio en ciclistas es parcial para carrera a pie y extrapolado para fuerza', () => {
    expect(applicabilityOf(obrien, normalizeSession(S(90, { sport_type: '10k' }), PROFILE)).level).toBe('partial');
    expect(applicabilityOf(obrien, normalizeSession(S(90, { sport_type: 'fuerza', type: 'fuerza' }), PROFILE)).level).toBe('extrapolated');
  });
  it('sexo y nivel de entrenamiento solo bajan a "parcial", nunca excluyen', () => {
    const female = normalizeSession(S(180), { ...PROFILE, gender: 'mujer' });
    expect(applicabilityOf(hearrisPerf, female)).toMatchObject({ level: 'partial' });
  });
  it('una guía de resistencia aeróbica no aplica a una sesión de fuerza (no_applicable → no habilita)', () => {
    const r = elig([betaFuel], S(90, { sport_type: 'fuerza', type: 'fuerza' }));
    expect(fuel(r)).toBeUndefined();
    expect(r.rejected.some((x) => /resistencia aeróbica/.test(x.reason))).toBe(true);
  });
  it('si el tipo de sesión no se puede confirmar, la evidencia queda extrapolada (banda contextual)', () => {
    const r = elig([betaFuel], S(90, { type: 'otro', sport_type: 'otro' }));
    expect(fuel(r)).toMatchObject({ tier: 'contextual' });
    expect(fuel(r).applicability.level).toBe('extrapolated');
  });
  it('una condición necesaria no evaluable (requires) no se considera satisfecha', () => {
    expect(conditionsMatch(claim({ conditions: { requires: ['short_recovery_window'] } }), normalizeSession(S(90), PROFILE)).ok).toBe(false);
    expect(conditionsMatch(claim({ conditions: { notes: 'texto libre' } }), normalizeSession(S(90), PROFILE)).ok).toBe(true);
  });
  it('sodio: la dosis 500–700 mg/L es solo "durante"; no se traslada a antes/después', () => {
    const r = elig([hydroBerry], S(90, { weather: 'calido' }));
    expect(r.eligible.filter((e) => e.nutrient === 'sodium').map((e) => e.timing)).toEqual(['during']);
  });
});

describe('Matices: misma pregunta científica', () => {
  it('Hearris (comparación de formatos) es contexto: no penaliza la eficacia del carbohidrato', () => {
    const p = fuel(elig([betaFuel], S(180)));
    expect(p.caveats).toHaveLength(0);
    expect(p.context.map((c) => c.claim.claim_key)).toContain('120g-form-performance-neutral');
    expect(p.context[0].why).toMatch(/formatos/);
  });
  it('evidencia neutral frente a placebo en el mismo dominio sí penaliza (y puede impedir)', () => {
    const neutral = withIngredient('carbohydrate', { source_id: 50, effect_direction: 'neutral', timing_context: ['during'], source_evidence_level: 'A',
      comparator: 'placebo_or_none', outcome_domain: 'performance', conditions: { exercise_type: ['endurance'] } });
    const base = fuel(elig([betaFuel], S(90)));
    const pen = fuel(elig([betaFuel], S(90), PROFILE, [...CORPUS, neutral]));
    expect(pen.caveats).toHaveLength(1);
    expect(pen.score).toBeLessThan(base.score);
  });
});

describe('Filtros duros: dieta y cafeína', () => {
  it('"sin lactosa" se aplica en la validación final y en los recuperadores', () => {
    const noLactose = { ...betaFuel, attributes: 'vegano' };
    expect(fuel(elig([noLactose], S(90), { dietary_restrictions: 'libre de lactosa' }))).toBeUndefined();
    expect(checkDiet('vegano,libre de lactosa', 'vegetariano, libre de lactosa').ok).toBe(true);
    expect(passesHardFilters({ attributes: ['vegano'] }, { dietary_restrictions: 'libre de lactosa' })).toBe(false);
    expect(passesHardFilters({ attributes: ['libre de lactosa'] }, { dietary_restrictions: 'libre de lactosa' })).toBe(true);
  });
  it('tolerancia "no": exclusión absoluta de cualquier producto con cafeína', () => {
    const r = elig([nootropics, gel(2, 22, { caffeine: 75 })], S(180), { caffeine_tolerance: 'no' });
    expect(r.eligible).toHaveLength(0);
  });
  it('tolerancia baja: > 50 mg por porción se excluye como política conservadora (no umbral científico)', () => {
    const r = elig([nootropics], S(180), { caffeine_tolerance: 'bajo' });
    expect(r.rejected.some((x) => /P2/.test(x.reason))).toBe(true);
  });
  it('cafeína desconocida o contradictoria no se asume 0', () => {
    const unknown = product(60, ['fueling'], ['carbohydrate'], [ing('carbohydrate', 40, 'g')], { attributes: 'con cafeina,vegano' });
    const contradictory = { ...gel(61, 40, { caffeine: 75 }), nutrition_caffeine_mg: 100 };
    const r = elig([unknown, contradictory], S(90));
    expect(r.eligible).toHaveLength(0);
    expect(r.rejected.filter((x) => /cafeína desconocida/.test(x.reason))).toHaveLength(2);
    expect(passesHardFilters({ attributes: ['con cafeina'], caffeine_mg: 0 }, { caffeine_tolerance: 'bajo' })).toBe(false);
  });
});

describe('Sin evidencia aplicable', () => {
  it('cero recomendaciones cuando nada aplica (natación de 20 min, baja intensidad)', () => {
    const r = plan([betaFuel, rego, hydroBerry, nootropics], S(20, { intensity: 'bajo', sport_type: 'natacion', type: 'resistencia' }));
    expect(r.selected).toHaveLength(0);
  });
});
