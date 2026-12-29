// Fixtures puros alineados con los claims REALES del corpus revisado (contrato v1.3 propuesto). Sin base de datos.
import { computeEligibility, selectSlots, normalizeSession } from '../../../services/evidenceEligibilityService.js';

// Matriz rol de tipo de producto → nutriente → fases (misma que la migración 014)
export const roleMatrix = {
  fueling: { carbohydrate: ['pre', 'during'], caffeine: ['pre', 'during'], sodium: ['pre', 'during'] },
  hydration: { sodium: ['pre', 'during', 'post'], caffeine: ['pre', 'during'] },
  recovery: { protein: ['pre', 'post'], carbohydrate: ['post'] },
};
export const ING = { carbohydrate: 1, protein: 2, caffeine: 6, sodium: 7 };
export const ing = (code, amount, unit, serving = '1 porción') => ({ code, ingredient_id: ING[code], amount, unit, basis: 'per_serving', serving_description: serving });
export const product = (id, roles, nutrients, ingredients, extra = {}) => ({
  product_id: id, name: `Producto ${id}`, type_name: 'tipo', roles, nutrients, ingredients, formulation_ids: [], instructions: [],
  attributes: 'vegano,libre de gluten,libre de lactosa', nutrition_caffeine_mg: null, ...extra,
});
let nextClaim = 100;
export const claim = (over) => ({
  claim_id: nextClaim++, source_id: 1, claim_type: 'dosage_guideline', effect_direction: 'positive',
  timing_evidence_strength: 'moderate', source_evidence_level: 'A', source_title: 'Fuente', source_year: 2020,
  result_summary: 'Resumen', conditions: {}, timing_context: [], justified_timings: [], chunk_ids: [], ...over,
});
export const withIngredient = (code, over) => claim({ ingredient_id: ING[code], ingredient_code: code,
  ingredient_category: ['carbohydrate', 'protein'].includes(code) ? 'macronutrient' : 'other', ...over });

// --- Carbohidrato (AIS geles/bebidas, Kerksick, O'Brien, Hearris)
export const aisCho = withIngredient('carbohydrate', { source_id: 10, claim_key: 'ais-gel-carb-1-2_5h', timing_context: ['during'], justified_timings: ['during'],
  dose_value: 30, dose_value_max: 60, dose_unit: 'g/h', outcome_domain: 'performance',
  conditions: { min_exercise_minutes: 60, max_exercise_minutes: 150, exercise_type: ['endurance'] }, result_summary: 'AIS: 30–60 g/h durante 1–2.5 h.' });
export const aisUltra = withIngredient('carbohydrate', { source_id: 10, claim_key: 'ais-gel-carb-ultra', timing_context: ['during'], justified_timings: ['during'],
  dose_value: null, dose_value_max: 90, dose_unit: 'g/h', outcome_domain: 'performance',
  conditions: { min_exercise_minutes: 150, min_exclusive: true, exercise_type: ['endurance'] }, result_summary: 'AIS: hasta 90 g/h en ejercicio > 2.5 h.' });
export const kerksickCho = withIngredient('carbohydrate', { source_id: 11, claim_key: 'carbohydrate-30-60-during', timing_context: ['during'], justified_timings: ['during'],
  dose_value: 30, dose_value_max: 60, dose_unit: 'g/h', outcome_domain: 'performance',
  conditions: { min_exercise_minutes: 60, min_exclusive: true, intensity: ['high'], exercise_type: ['endurance'] },
  dose_text: '~30–60 g/h durante ejercicio >60 min', result_summary: 'Para ejercicio intenso y prolongado, ISSN recomienda aproximadamente 30–60 g de carbohidrato por hora durante la sesión.' });
// AIS 45–75 min de alta intensidad sostenida: pequeñas cantidades o enjuague bucal (sin dosis numérica, activa P6)
export const aisSmall = withIngredient('carbohydrate', { source_id: 10, claim_key: 'ais-gel-carb-45-75-small', timing_context: ['during'], justified_timings: ['during'],
  dose_value: null, dose_value_max: null, dose_unit: null, evidence_strength: null, outcome_domain: 'performance',
  conditions: { min_exercise_minutes: 45, max_exercise_minutes: 75, intensity: ['high'], exercise_type: ['endurance', 'intermittent'] },
  result_summary: 'AIS: en 45–75 min de alta intensidad sostenida, pequeñas cantidades de carbohidrato o enjuague bucal.' });
export const kerksickRapid = withIngredient('carbohydrate', { source_id: 11, claim_key: 'carbohydrate-rapid-post', timing_context: ['post'], justified_timings: ['post'],
  dose_value: 1.2, dose_unit: 'g/kg/h', conditions: { requires: ['short_recovery_window'] } });
export const obrien = claim({ source_id: 12, claim_key: 'ratio-0_8-oxidation', formulation_id: 3, formulation_code: 'maltodextrin_fructose_1_0_8',
  timing_context: ['during'], justified_timings: ['during'], sport: 'cycling', training_status: 'trained', comparator: 'other_formulation',
  outcome_domain: 'metabolic', conditions: { exercise_type: ['endurance'] } });
export const hearrisPerf = claim({ source_id: 13, claim_key: '120g-form-performance-neutral', formulation_id: 3, formulation_code: 'maltodextrin_fructose_1_0_8',
  effect_direction: 'neutral', timing_context: ['during'], dose_value: 120, dose_unit: 'g/h', sport: 'cycling', sex: 'male', training_status: 'trained',
  comparator: 'other_form', outcome_domain: 'performance', conditions: { exercise_type: ['endurance'] } });

// --- Cafeína (IOC, Guest)
export const iocPre = withIngredient('caffeine', { source_id: 20, claim_key: 'ioc-caffeine-pre', timing_context: ['pre'], justified_timings: ['pre'],
  dose_value: 3, dose_value_max: 6, dose_unit: 'mg/kg', comparator: 'placebo_or_none', outcome_domain: 'performance', conditions: { exercise_type: ['any'] } });
export const iocLow = withIngredient('caffeine', { source_id: 20, claim_key: 'ioc-caffeine-before-during-low-dose', timing_context: ['pre', 'during'], justified_timings: ['pre', 'during'],
  dose_value: null, dose_value_max: 3, dose_unit: 'mg/kg', comparator: 'placebo_or_none', outcome_domain: 'performance',
  conditions: { exercise_type: ['endurance'], co_ingestion: ['carbohydrate'] }, result_summary: 'Dosis bajas (<3 mg/kg) antes y durante, junto con carbohidrato.' });
export const guestMin = withIngredient('caffeine', { source_id: 21, claim_key: 'caffeine-minimal-effective-dose', timing_context: ['not_specified'],
  dose_value: 2, dose_value_max: 3, dose_unit: 'mg/kg', evidence_strength: 'C', timing_evidence_strength: 'not_assessed' });

// --- Proteína (Jäger)
export const jagerTiming = withIngredient('protein', { source_id: 30, claim_key: 'protein-pre-post', claim_type: 'timing_guideline',
  timing_context: ['pre', 'post', 'flexible'], justified_timings: ['pre', 'post'], outcome_domain: 'recovery', conditions: { exercise_type: ['any'] } });
export const jagerServing = withIngredient('protein', { source_id: 30, claim_key: 'protein-serving-20-40', timing_context: ['daily_chronic', 'flexible'],
  dose_value: 20, dose_value_max: 40, dose_unit: 'g', outcome_domain: 'recovery' });

// --- Sodio (AIS electrolitos)
export const naContext = withIngredient('sodium', { source_id: 40, claim_key: 'ais-sodium-contextual-timing', claim_type: 'timing_guideline',
  timing_context: ['pre', 'during', 'post'], justified_timings: ['pre', 'during', 'post'], outcome_domain: 'hydration',
  conditions: { any_of: [{ environment: ['heat'] }, { sweat_loss: ['high'] }] } });
export const naDose = withIngredient('sodium', { source_id: 40, claim_key: 'ais-sodium-500-700mgl', timing_context: ['during'], timing_evidence_strength: 'limited', evidence_strength: 'C',
  effect_direction: 'mixed', dose_value: 500, dose_value_max: 700, dose_unit: 'mg/L', outcome_domain: 'hydration' });

export const CORPUS = [aisCho, aisUltra, aisSmall, kerksickCho, kerksickRapid, obrien, hearrisPerf, iocPre, iocLow, guestMin, jagerTiming, jagerServing, naContext, naDose];

// --- Productos del catálogo (cantidades reales por porción)
const perHour = (id, max, timings = ['during'], extra = {}) => ({ claim_id: 900 + id, source_id: 99, claim_key: `use-${id}`, timing_context: timings,
  dose_unit: 'servings_per_hour', dose_value: 1, dose_value_max: max, frequency: `1–${max} por hora`, conditions: {}, ...extra });
const perDay = (id, timings = ['during'], conditions = {}) => ({ claim_id: 900 + id, source_id: 99, claim_key: `use-${id}`, timing_context: timings,
  dose_unit: 'servings_per_day', dose_value: null, dose_value_max: 1, frequency: 'máximo 1 porción al día', conditions });
export const gel = (id, cho, { max = 3, caffeine = 0, formulation = false, verified = true, attributes } = {}) => product(id, ['fueling'],
  caffeine ? ['carbohydrate', 'caffeine'] : ['carbohydrate'],
  [ing('carbohydrate', cho, 'g'), ...(caffeine ? [ing('caffeine', caffeine, 'mg')] : [])],
  { instructions: verified ? [perHour(id, max)] : [], formulation_ids: formulation ? [3] : [], ...(attributes ? { attributes } : {}) });
export const betaFuel = gel(25, 40, { formulation: true });
export const nootropics = product(5, ['fueling'], ['carbohydrate', 'caffeine'], [ing('caffeine', 200, 'mg'), ing('carbohydrate', 40, 'g')],
  { formulation_ids: [3], instructions: [perDay(5, ['during'], { requires: ['late_phase_prolonged'], final_window_minutes: 60 })] });
export const rego = product(11, ['recovery'], ['protein', 'carbohydrate'], [ing('protein', 20, 'g'), ing('carbohydrate', 38, 'g')],
  { attributes: 'libre de gluten' });
// Bebida de combustible (como BETA Fuel 80): porción preparada que se bebe de forma progresiva
export const fuelDrink = product(17, ['fueling'], ['carbohydrate'], [ing('carbohydrate', 80, 'g', '1 sobre (82 g) en 600 ml')],
  { formulation_ids: [3], instructions: [perHour(17, 1)] });
export const hydroBerry = product(36, ['hydration'], ['sodium'], [ing('sodium', 345, 'mg', '500ml drink')]); // 690 mg/L

export const PROFILE = { weight: 70, primary_goal: 'resistencia', caffeine_tolerance: 'medio', gender: 'hombre', sweat_level: 'medio', dietary_restrictions: 'no' };
export const S = (durationMin, extra = {}) => ({ durationMin, intensity: 'alto', weather: 'moderado', type: 'cardio', sport_type: 'ciclismo de ruta', ...extra });

/** Elegibilidad + selección completas sobre el corpus sintético. */
export function plan(products, training, profile = PROFILE, claims = CORPUS, opts = {}) {
  const session = normalizeSession(training, { ...PROFILE, ...profile });
  const r = computeEligibility({ products, claims, roleMatrix }, session);
  return { ...r, session, ...selectSlots(r.eligible, { session, caffeineBands: r.caffeineBands, ...opts }) };
}
export const slotKeys = (selected) => selected.flatMap((s) => [s.role, ...s.also_covers].map((fn) => `${s.phase}|${fn}`));
