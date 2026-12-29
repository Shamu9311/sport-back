// Correcciones de las pruebas manuales: P8 (hidratación contextual), motivos de P1/P3, cafeína y coherencia de textos.
// Puras: sin base de datos ni LLM.
import { describe, it, expect } from 'vitest';
import { proteinPolicy, caffeineSlotPolicy, POLICY_VERSION } from '../../services/recommendationPolicy.js';
import { coherenceViolation, unsupportedQuantity, deterministicExplanation, serverInstructions, buildEvidencePrompt, validateExplanations, buildEvidenceContext } from '../../services/evidencePromptService.js';
import { caffeineTotal } from '../../services/caffeineSummary.js';
import { timingPlanText } from '../../services/timingPlanService.js';
import { betaFuel, gel, rego, nootropics, fuelDrink, hydroBerry, S, plan } from './fixtures/corpus.js';

const find = (r, id) => r.selected.find((x) => x.product_id === id);
const HOT = { weather: 'soleado' };

describe('P8 — hidratación contextual opcional', () => {
  it('es flexible, sin ventana, sin recordatorios y con cualquier duración (sin mínimo arbitrario)', () => {
    for (const d of [20, 30, 90, 360]) {
      const rec = find(plan([hydroBerry], S(d, HOT)), 36);
      expect(rec.optional).toBe(true);
      expect(rec.usage_plan).toMatchObject({ servings: 1, concentration_mg_per_l: 690, preparation: { volume_ml: 500 }, policy_version: POLICY_VERSION });
      expect(rec.usage_plan.timing_plan).toMatchObject({ mode: 'flexible', window: null, intakes: [], reminders: [], policies: ['P8'] });
      expect(timingPlanText(rec.usage_plan.timing_plan)).not.toMatch(/\d+\s*min|min \d/);
    }
  });
  it('la elegibilidad no cambia: sin calor ni sudoración alta no aparece', () => {
    expect(find(plan([hydroBerry], S(90, { weather: 'nublado' })), 36)).toBeUndefined();
  });
  it('no se extiende a una bebida de carbohidratos con cadencia verificada', () => {
    const rec = find(plan([fuelDrink], S(120, HOT)), 17);
    expect(rec.optional).toBe(false);
    expect(rec.usage_plan.preparation).toBeUndefined();
    expect(rec.usage_plan.timing_plan.mode).toBe('progressive');
    expect(rec.usage_plan.timing_plan.reminders.length).toBeGreaterThan(0);
  });
});

describe('H6 — alternativas con máximo y sin mínimo', () => {
  it('trail 240 y maratón 360: la bebida de 80 g recibe su propio máximo', () => {
    for (const [d, n, g] of [[240, 4, 320], [360, 6, 480]]) {
      const rec = find(plan([betaFuel, fuelDrink, nootropics], S(d, { intensity: 'media', sport_type: 'trail' })), 25);
      const up = rec.alternatives.find((a) => a.product_id === 17).usage_plan;
      expect(up.discrete_without_optional).toMatchObject({ servings_min: null, servings_max: n, total_g_max: g });
      expect(up.timing_plan).toMatchObject({ mode: 'max_only', servings_max: n, reminders: [], intakes: [] });
      expect(up.text).toContain(`hasta ${n} porciones`);
      expect(up.discrete.total_g_max).toBeLessThanOrEqual((d / 60) * 90);
    }
  });
});

describe('Cantidad general = estrategias viables', () => {
  it('nunca anuncia más porciones que las estrategias sin opcional', () => {
    for (const d of [61, 76, 90, 100, 120, 150, 180, 185, 200, 300]) {
      for (const i of ['baja', 'alta']) {
        for (const products of [[betaFuel, nootropics], [gel(1, 22), nootropics], [fuelDrink]]) {
          for (const rec of plan(products, S(d, { intensity: i })).selected.filter((x) => x.plan.type === 'rate')) {
            const shown = rec.usage_plan.discrete_without_optional || rec.usage_plan.discrete;
            const st = rec.usage_plan.timing_plan.strategies.filter((s) => !s.includes_optional && s.servings != null);
            if (!st.length) continue;
            expect([shown.servings_min, shown.servings_max]).toEqual([Math.min(...st.map((s) => s.servings)), Math.max(...st.map((s) => s.servings))]);
          }
        }
      }
    }
  });
});

describe('Motivos de P1 y P3', () => {
  const session = (over) => ({ exerciseType: 'endurance', goal: 'mejor rendimiento', caffeineTolerance: 'medio', durationMin: 90, intensity: 'high', ...over });
  it('distinguen intensidad baja, intensidad desconocida, duración corta y duración desconocida', () => {
    expect(proteinPolicy(session({ intensity: 'low' })).reason).toMatch(/intensidad baja/);
    expect(proteinPolicy(session({ intensity: null })).reason).toMatch(/intensidad de la sesión desconocida/);
    expect(proteinPolicy(session({ durationMin: 45 })).reason).toMatch(/sesión corta/);
    expect(proteinPolicy(session({ durationMin: null })).reason).toMatch(/duración de la sesión desconocida/);
    expect(proteinPolicy(session({ intensity: 'moderate' })).reason).toMatch(/intensidad media/);
    expect(proteinPolicy(session({ exerciseType: 'strength', intensity: null })).reason).toMatch(/desconocida/);
    expect(caffeineSlotPolicy(session({ intensity: 'low' })).reason).toMatch(/intensidad baja/);
    expect(caffeineSlotPolicy(session({ intensity: null })).reason).toMatch(/desconocida/);
  });
});

describe('Cafeína de la sesión sin sumar estrategias excluyentes', () => {
  it('Nootropics opcional: plan principal sin cafeína y plan con opcional aparte', () => {
    expect(caffeineTotal(plan([betaFuel, nootropics], S(180)).selected)).toMatchObject({ base: { mg_min: 0, mg_max: 0 }, with_optional: { mg_min: 200, mg_max: 200 } });
  });
  it('un gel cafeinado principal cuenta en el plan base; sin cafeína no hay encabezado', () => {
    const r = plan([gel(1, 40, { caffeine: 75 })], S(90)).selected;
    expect(caffeineTotal(r)).toMatchObject({ base: { mg_min: 150, mg_max: 150 }, with_optional: null });
    expect(caffeineTotal(plan([betaFuel], S(90)).selected)).toBeNull();
  });
  it('gel cafeinado + opcional: usa la estrategia conjunta, no la suma', () => {
    const rec = (over) => ({ product_name: 'x', usage_plan: { caffeine: null, ...over } });
    const fuel = rec({ caffeine: { mg_min: 225, mg_max: 300, mg_per_kg_min: 2.25, mg_per_kg_max: 3 }, timing_plan: { strategies: [
      { includes_optional: false, caffeine_mg: 225 }, { includes_optional: false, caffeine_mg: 300 }, { includes_optional: true, caffeine_mg: 350 }] } });
    const opt = rec({ optional: true, caffeine: { mg_min: 200, mg_max: 200, mg_per_kg_min: 2, mg_per_kg_max: 2 } });
    expect(caffeineTotal([fuel, opt])).toMatchObject({ base: { mg_min: 225, mg_max: 300 }, with_optional: { mg_min: 350, mg_max: 350, mg_per_kg_max: 3.5 } });
  });
});

describe('Coherencia de las explicaciones con el servidor', () => {
  const r = plan([betaFuel, nootropics, hydroBerry, rego], S(185, { ...HOT, intensity: 'alta' }));
  const [fuel, noot, hydro, prot] = [25, 5, 36, 11].map((id) => find(r, id));

  it('rechaza obligaciones y cambios de clasificación', () => {
    expect(coherenceViolation('Es imprescindible para rendir.', prot)).toMatch(/opcional como obligatorio/);
    expect(coherenceViolation('Es el producto principal de tu sesión.', noot)).toMatch(/estrategia principal/);
    expect(coherenceViolation('Este gel es un apoyo opcional.', fuel)).toMatch(/principal como opcional/);
    expect(coherenceViolation('Necesitas este carbohidrato.', fuel)).toMatch(/obligación nutricional/);
  });
  it('acepta matices correctos', () => {
    expect(coherenceViolation('Es un apoyo opcional, no es obligatorio.', prot)).toBeNull();
    expect(coherenceViolation('Forma parte de la estrategia principal, sin ser imprescindible.', fuel)).toBeNull();
    expect(coherenceViolation(`${noot.product_name} es una estrategia opcional que sustituye parte del combustible.`, fuel)).toBeNull();
    expect(coherenceViolation('El sodio ayuda a retener líquidos cuando hay sudoración alta.', hydro)).toBeNull();
  });
  it('una obligación NEGADA no se rechaza; una afirmada sí', () => {
    const ok = 'La toma puede cubrirse con alimentos y no constituye una necesidad obligatoria individual.';
    expect(unsupportedQuantity(ok, prot)).toBeNull();
    expect(unsupportedQuantity('Se evalúa de forma orientativa, sin constituir una necesidad demostrada ni una pauta obligatoria.', hydro)).toBeNull();
    expect(unsupportedQuantity('No lo dudes: es obligatorio.', prot)).toMatch(/obligatorio/);
    expect(unsupportedQuantity('No es un capricho pero necesitas tomarlo.', prot)).toMatch(/obligatorio/);
    expect(coherenceViolation('Es obligatorio, no lo dudes.', prot)).toMatch(/obligatorio/);
  });
  it('no confunde el volumen de preparación con la hidratación total', () => {
    expect(coherenceViolation('Cubre tus necesidades de hidratación.', hydro)).toMatch(/hidratación completa/);
    expect(coherenceViolation('Aporta una hidratación completa.', hydro)).toMatch(/hidratación completa/);
    expect(coherenceViolation('No cubre toda tu hidratación.', hydro)).toBeNull();
    expect(coherenceViolation('Se prepara en 500 ml de agua.', hydro)).toBeNull();
    expect(coherenceViolation('Conviene beber 750 ml.', hydro)).toMatch(/volumen/);
    expect(coherenceViolation('Equivale a 500 ml/h.', hydro)).toMatch(/volumen/);
  });
  it('una explicación incoherente activa el respaldo solo en esa recomendación y no cambia el plan', () => {
    const { refs, context } = buildEvidenceContext({ profile: {}, session: r.session, shortlist: r.selected, chunksByClaim: new Map() });
    const answer = { explanations: context.productos.map((p) => ({ product_ref: p.ref,
      explanation: p.product_id === 11 ? 'La proteína es imprescindible.' : 'La evidencia respalda este nutriente en esta sesión.',
      evidence: [{ claim_ref: p.evidencia_apoyo[0], role: 'supports' }] })) };
    const { accepted, discarded } = validateExplanations(answer, { refs, shortlist: r.selected, session: r.session });
    expect(accepted.map((a) => [a.pair.product_id, a.source]).sort((a, b) => a[0] - b[0])).toEqual([[5, 'llm'], [11, 'fallback'], [25, 'llm'], [36, 'llm']]);
    expect(discarded[0].reason).toMatch(/^coherencia:/);
  });
  it('el respaldo determinista respeta la clasificación y sus propias reglas', () => {
    for (const x of r.selected) {
      const text = deterministicExplanation(x);
      expect(coherenceViolation(text, x, x.supporting.map((s) => s.claim))).toBeNull();
      expect(/apoyo opcional/.test(text)).toBe(x.optional);
    }
    expect(serverInstructions(hydro)).toMatch(/opcional.*500 ml \(volumen de preparación/);
  });
  it('el prompt conserva las 16 reglas anteriores y añade solo las de coherencia', () => {
    const p = buildEvidencePrompt({});
    expect(p.match(/^\d+\. /gm)).toHaveLength(19);
    expect(p).toMatch(/16\. No afirmes que existe una ventana obligatoria/);
  });
});
