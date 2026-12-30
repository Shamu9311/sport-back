// services/evidenceEligibilityService.js — Elegibilidad y selección basadas en evidencia (Evidence RAG).
//
// Orden de decisión:
//   claim científico/guía revisado APLICABLE a la sesión (condiciones, tipo de ejercicio, requisitos necesarios)
//   → el rol funcional del tipo de producto es compatible (clasificación versionada; restringe, nunca habilita)
//   → filtros duros (dieta, cafeína conocida y tolerada)
//   → el producto contiene una cantidad útil del nutriente (según el TIPO de objetivo del claim)
//   → la ficha oficial REVISADA del fabricante confirma o restringe la forma/frecuencia (nunca demuestra eficacia)
//   → ranking → huecos fase + función (políticas operativas P1–P4, cafeína acumulada, plan discreto coherente).
//
// Cadencia:
//   cadence_verified   = existe una instrucción oficial revisada con frecuencia numérica para esa fase.
//   cadence_unverified = no la hay. Solo se admite UNA porción que cumpla por sí sola la dosis; nunca tasas
//                        por hora, porciones múltiples (tampoco de cafeína) ni daily_chronic.
//
// Tipos de objetivo (target_type): range (rango explícito del claim), up_to (máximo orientativo, sin mínimo),
// at_least (solo mínimo), derived (dosis tomada de otro claim de la MISMA fuente que también aplica a la sesión).
import pool from '../config/db.js';
import { checkDiet, parseDietaryRestrictions } from './dietRules.js';
import { ENGINE_VALUES, canonicalOrThrow, normalizeField, positiveNumber } from './inputNormalization.js';
import {
  proteinPolicy, caffeineSlotPolicy, evaluateRequirement, LOW_TOLERANCE_CAFFEINE_MAX_MG,
  CAFFEINE_SAFETY_NOTE, OPTIONAL_SUPPORT_NOTE, PROTEIN_DIET_NOTE, POLICY_VERSION, P6_NOTE, P6_REJECT_REASON,
  P8_NOTE, HYDRATION_NEEDS_NOTE, preparationNote, isContextualHydration,
} from './recommendationPolicy.js';
import { buildTimingPlan, drinkVolumeOf, minimumFeasible } from './timingPlanService.js';

export const TIMING_TO_PHASE = { pre: 'antes', during: 'durante', post: 'despues', daily_chronic: 'diario' };
export const PHASE_TO_TIMING = Object.fromEntries(Object.entries(TIMING_TO_PHASE).map(([k, v]) => [v, k]));
export const PHASE_ORDER = ['antes', 'durante', 'despues', 'diario'];

export const MAX_RECOMMENDATIONS = 5;
export const MAX_ALTERNATIVES = 2;

/** Pesos del ranking (heurísticas del recomendador, documentadas en data/evidence/README.md; no son probabilidades). */
export const LEVEL_WEIGHT = { A: 1.0, B: 0.85, C: 0.6, D: 0.3 };
export const RELATION_WEIGHT = { direct_product: 1.0, formulation: 0.9, ingredient: 0.75 };
export const TIMING_STRENGTH_WEIGHT = { strong: 1.0, moderate: 0.8 };
export const EFFECT_WEIGHT = { positive: 1.0, mixed: 0.5 };
export const CADENCE_WEIGHT = { cadence_verified: 1.0, cadence_unverified: 0.6 };
export const APPLICABILITY_WEIGHT = { direct: 1.0, partial: 0.9, extrapolated: 0.7 };
const APPLICABILITY_ORDER = ['direct', 'partial', 'extrapolated'];
const CONTEXTUAL_TIER_WEIGHT = 0.7;
const UNSTRUCTURED_CONDITIONS_WEIGHT = 0.85;
const CAVEAT_EFFECTS = ['neutral', 'negative', 'insufficient'];

/**
 * Por encima de 60 g/h los claims AIS de ejercicio prolongado indican múltiples carbohidratos transportables.
 * Un producto sin una formulación de varios carbohidratos DECLARADA y habilitada por un claim revisado para esa
 * fase no se usa para objetivos (ni máximos orientativos) por encima de este valor.
 */
export const SINGLE_SOURCE_CHO_MAX_G_PER_H = 60;

export const NUTRIENT_LABEL = { carbohydrate: 'carbohidrato', protein: 'proteína', sodium: 'sodio', caffeine: 'cafeína', creatine_monohydrate: 'creatina' };

const round = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const ceil1 = (x) => Math.ceil(x * 10 - 1e-9) / 10;
const floor1 = (x) => Math.floor(x * 10 + 1e-9) / 10;
const EPS = 1e-9;

// ------------------------------------------------------------------ Normalización de sesión y perfil
// Las equivalencias (app → BD → motor) viven solo en inputNormalization.js.

/** Familia deportiva a partir del deporte de la sesión (opciones del frontend) o del campo sport de un claim. */
export function sportFamily(value) {
  const s = String(value || '').toLowerCase();
  if (!s) return null;
  if (s.includes('ciclis') || s.includes('cycl') || s.includes('mtb') || s.includes('bici')) return 'cycling';
  if (['10k', '15k', 'marathon', 'maratón', 'maraton', 'trail', 'running', 'carrera', 'run'].some((k) => s.includes(k))) return 'running';
  if (s.includes('triat')) return 'triathlon';
  if (s.includes('nata') || s.includes('swim')) return 'swimming';
  if (s.includes('fuerza') || s.includes('strength') || s.includes('resistance training')) return 'strength';
  return null;
}
const FAMILY_TYPE = { cycling: 'endurance', running: 'endurance', triathlon: 'endurance', swimming: 'endurance', strength: 'strength' };
const FAMILY_LABEL = { cycling: 'ciclismo', running: 'carrera a pie', triathlon: 'triatlón', swimming: 'natación', strength: 'entrenamiento de fuerza' };
const TYPE_LABEL = { endurance: 'resistencia aeróbica', strength: 'fuerza', intermittent: 'intermitente/HIIT' };

/**
 * Contexto interno de la sesión. Acepta el vocabulario de la app o el de la BD (idempotente). Un valor desconocido de
 * intensidad, clima o tipo lanza InvalidInputError; un dato no informado queda en null ("desconocido"), nunca "bajo".
 */
export function normalizeSession(trainingData = {}, profile = {}) {
  const engine = (field, value) => ENGINE_VALUES[field][canonicalOrThrow(field, value)] ?? null;
  // El perfil ya está validado al guardarse: un valor no reconocido se trata como no informado
  const profileValue = (field) => normalizeField(field, profile[field]).value;
  const sport = normalizeField('sport_type', trainingData.sport_type).value ?? (trainingData.sport_type || null);
  const family = sportFamily(sport);
  const activity = profileValue('activity_level');
  return {
    durationMin: positiveNumber(trainingData.durationMin ?? trainingData.duration_min ?? trainingData.duration),
    intensity: engine('intensity', trainingData.intensity),
    environment: engine('weather', trainingData.weather),
    type: canonicalOrThrow('type', trainingData.type),
    sport,
    sportFamily: family,
    // El tipo de sesión manda; si es genérico (mixto/otro), se deduce de la modalidad
    exerciseType: engine('type', trainingData.type) || (family ? FAMILY_TYPE[family] : null),
    weightKg: positiveNumber(profile.weight),
    caffeineTolerance: profileValue('caffeine_tolerance'),
    // Pérdidas de sudor declaradas en el perfil (sweat_level). No existe un dato de "salty sweat" en el perfil.
    sweatLoss: ENGINE_VALUES.sweat_level[profileValue('sweat_level')] ?? null,
    goal: profileValue('primary_goal'),
    sex: ENGINE_VALUES.gender[profileValue('gender')] ?? null,
    trainingStatus: activity === 'sedentario' ? 'untrained'
      : (activity === 'muy activo' || profileValue('training_frequency') === '5+') ? 'trained' : null,
    diet: parseDietaryRestrictions(profile.dietary_restrictions),
  };
}

// ------------------------------------------------------------------ Condiciones y aplicabilidad
/** Comprueba un disparador de any_of. Devuelve los motivos de incumplimiento. */
function unmetConditions(c, session) {
  const reasons = [];
  if (c.min_exercise_minutes != null || c.max_exercise_minutes != null) {
    if (session.durationMin == null) reasons.push('duración de la sesión desconocida');
    else if (c.min_exercise_minutes != null && session.durationMin < c.min_exercise_minutes) reasons.push(`requiere ≥${c.min_exercise_minutes} min`);
    else if (c.max_exercise_minutes != null && session.durationMin > c.max_exercise_minutes) reasons.push(`aplica hasta ${c.max_exercise_minutes} min`);
  }
  if (Array.isArray(c.intensity) && c.intensity.length
      && !(c.intensity.includes(session.intensity) || (session.intensity === 'very_high' && c.intensity.includes('high')))) {
    reasons.push(`requiere intensidad ${c.intensity.join('/')}`);
  }
  if (Array.isArray(c.environment) && c.environment.length && !c.environment.includes(session.environment)) {
    reasons.push(`requiere ambiente ${c.environment.join('/')}`);
  }
  if (Array.isArray(c.sweat_loss) && c.sweat_loss.length && !c.sweat_loss.includes(session.sweatLoss)) {
    reasons.push(`requiere sudoración ${c.sweat_loss.join('/')}`);
  }
  return reasons;
}

/**
 * ¿Se cumplen las condiciones de aplicabilidad del claim en esta sesión?
 * - any_of: basta un disparador. min_exclusive: "más de X min".
 * - exercise_type: si la sesión no permite saber el tipo, el claim solo vale como evidencia contextual.
 * - requires: condiciones NECESARIAS; si no se pueden evaluar con los datos actuales, el claim no se aplica.
 * - notes: texto libre orientativo; nunca se considera una condición necesaria satisfecha (para eso existe requires).
 */
export function conditionsMatch(claim, session) {
  const c = claim.conditions || {};
  const min = c.min_exercise_minutes ?? claim.exercise_duration_min_minutes ?? null;
  const max = c.max_exercise_minutes ?? claim.exercise_duration_max_minutes ?? null;
  const reasons = [];
  const policies = [];
  let structured = false;
  let contextual = false;
  if (Array.isArray(c.any_of) && c.any_of.length) {
    structured = true;
    const results = c.any_of.map((trigger) => unmetConditions(trigger, session));
    if (!results.some((r) => r.length === 0)) reasons.push(`ningún disparador se cumple (${results.map((r) => r.join(', ')).join(' | ')})`);
  }
  if (Array.isArray(c.sweat_loss) && c.sweat_loss.length) {
    structured = true;
    reasons.push(...unmetConditions({ sweat_loss: c.sweat_loss }, session));
  }
  if (min != null || max != null) {
    structured = true;
    if (session.durationMin == null) reasons.push('duración de la sesión desconocida');
    else if (min != null && (c.min_exclusive ? session.durationMin <= min : session.durationMin < min)) {
      reasons.push(`requiere ${c.min_exclusive ? '>' : '≥'}${min} min`);
    } else if (max != null && session.durationMin > max) reasons.push(`aplica hasta ${max} min`);
  }
  if (Array.isArray(c.intensity) && c.intensity.length) {
    structured = true;
    const ok = c.intensity.includes(session.intensity) || (session.intensity === 'very_high' && c.intensity.includes('high'));
    if (!ok) reasons.push(`requiere intensidad ${c.intensity.join('/')}`);
  }
  if (Array.isArray(c.environment) && c.environment.length) {
    structured = true;
    if (!c.environment.includes(session.environment)) reasons.push(`requiere ambiente ${c.environment.join('/')}`);
  }
  if (Array.isArray(c.exercise_type) && c.exercise_type.length && !c.exercise_type.includes('any')) {
    structured = true;
    if (!session.exerciseType) contextual = true;
    else if (!c.exercise_type.includes(session.exerciseType)) {
      reasons.push(`la fuente se refiere a ${c.exercise_type.map((t) => TYPE_LABEL[t] || t).join('/')}, no a ${TYPE_LABEL[session.exerciseType] || session.exerciseType}`);
    }
  }
  for (const key of Array.isArray(c.requires) ? c.requires : []) {
    structured = true;
    const r = evaluateRequirement(key, session);
    if (!r.ok) reasons.push(r.reason);
    else if (r.policy) policies.push(r.policy);
  }
  return { ok: reasons.length === 0, structured, contextual, reasons, policies, coIngestion: Array.isArray(c.co_ingestion) ? c.co_ingestion : [] };
}

const worse = (a, b) => (APPLICABILITY_ORDER.indexOf(b) > APPLICABILITY_ORDER.indexOf(a) ? b : a);

/**
 * Aplicabilidad de un claim a la sesión: direct (población y contexto dentro del alcance de la fuente), partial
 * (diferencias relevantes que limitan su aplicación), extrapolated (hay que extrapolar fuera del contexto estudiado).
 * not_applicable lo decide conditionsMatch. Una guía general sin deporte concreto NO es extrapolada por ello.
 */
export function applicabilityOf(claim, session, cond = null) {
  const notes = [];
  let level = 'direct';
  if (cond?.contextual) {
    level = 'extrapolated';
    notes.push('No se puede confirmar el tipo de ejercicio de la sesión: la evidencia se aplica de forma extrapolada.');
  }
  const fam = sportFamily(claim.sport);
  if (fam) {
    if (!session.sportFamily) {
      level = worse(level, 'partial');
      notes.push(`Evidencia obtenida en ${FAMILY_LABEL[fam]}; no se conoce la modalidad de tu sesión.`);
    } else if (fam !== session.sportFamily) {
      if (session.exerciseType && FAMILY_TYPE[fam] !== session.exerciseType) {
        level = worse(level, 'extrapolated');
        notes.push(`Evidencia obtenida en ${FAMILY_LABEL[fam]} (${TYPE_LABEL[FAMILY_TYPE[fam]]}); se extrapola a una sesión de ${TYPE_LABEL[session.exerciseType]}.`);
      } else {
        level = worse(level, 'partial');
        notes.push(`Evidencia obtenida en ${FAMILY_LABEL[fam]}, no en ${FAMILY_LABEL[session.sportFamily]}: aplicación parcial.`);
      }
    }
  }
  if ((claim.sex === 'male' && session.sex === 'female') || (claim.sex === 'female' && session.sex === 'male')) {
    level = worse(level, 'partial');
    notes.push(`Estudio realizado solo en ${claim.sex === 'male' ? 'hombres' : 'mujeres'}.`);
  }
  if (claim.training_status === 'trained' && session.trainingStatus === 'untrained') {
    level = worse(level, 'partial');
    notes.push('Estudio realizado en deportistas entrenados.');
  }
  return { level, notes };
}

// ------------------------------------------------------------------ Unidades
export function unitKind(unit) {
  if (!unit) return null;
  if (['g/h', 'g/min'].includes(unit)) return 'rate';
  if (unit === 'g/kg/h') return 'rate_per_kg';
  if (unit === 'mg/kg') return 'per_kg';
  if (unit === 'mg/L') return 'concentration';
  if (['g', 'mg', 'ug'].includes(unit)) return 'per_intake';
  if (unit === 'g/day') return 'daily';
  if (unit === 'g/kg/day') return 'daily_per_kg';
  return 'other';
}
/** Unidades de dosis que el recomendador NO calcula (documentadas): no generan recomendaciones. */
export const UNSUPPORTED_DOSE_KINDS = {
  rate_per_kg: 'g/kg/h (p. ej. recuperación rápida de glucógeno) requiere datos de recuperación entre sesiones que la app no registra',
  daily_per_kg: 'g/kg/día describe la ingesta diaria total, no una toma de un producto',
};

const MASS = { g: 1, mg: 1e-3, ug: 1e-6, 'µg': 1e-6, mcg: 1e-6 };
/** Convierte masas (g, mg, µg). null si alguna unidad no es de masa: nunca se comparan dimensiones distintas. */
export function convertMass(amount, from, to) {
  const f = MASS[String(from || '').toLowerCase()];
  const t = MASS[String(to || '').toLowerCase()];
  if (f == null || t == null || amount == null) return null;
  return (Number(amount) * f) / t;
}

const toPerHour = (value, unit) => (value == null ? null : unit === 'g/min' ? value * 60 : value);
const sameSubject = (a, b) =>
  (a.ingredient_id != null && a.ingredient_id === b.ingredient_id) ||
  (a.formulation_id != null && a.formulation_id === b.formulation_id);

/** ¿El momento de un claim de dosis es compatible con el momento evaluado? (flexible = cualquier toma) */
function timingCompatible(c, timing, kind) {
  const tc = c.timing_context || [];
  if (kind === 'daily' || kind === 'daily_per_kg') return timing === 'daily_chronic' && tc.includes('daily_chronic');
  if (kind === 'rate' || kind === 'rate_per_kg') return tc.includes(timing);
  return tc.includes(timing) || tc.includes('flexible');
}

/**
 * Dosis que exige el claim, en su unidad, con su tipo de objetivo.
 * - Sin dosis propia: hereda la de un claim de la MISMA fuente y sujeto, con momento compatible y que TAMBIÉN
 *   aplique a la sesión (nunca de un contexto incompatible, p. ej. una banda de duración distinta).
 * - Solo máximo: el mínimo solo se toma de un claim de la misma fuente aplicable a la sesión (derived); si no existe,
 *   es un máximo orientativo (up_to) y NO se convierte en objetivo obligatorio.
 */
export function resolveDose(claim, timing, claims, session = null) {
  const dosed = (c) => c.dose_unit && unitKind(c.dose_unit) !== 'other' && (c.dose_value != null || c.dose_value_max != null);
  const applies = (c) => !session || conditionsMatch(c, session).ok;
  let base = claim;
  const refs = [];
  let inherited = false;
  if (!dosed(claim) && claim.claim_type === 'dosage_guideline') return null;
  if (!dosed(claim)) {
    const KIND_PRIORITY = { per_intake: 0, per_kg: 1, concentration: 2, rate: 3, daily: 4 };
    const candidates = claims.filter((c) => c.claim_id !== claim.claim_id && c.source_id === claim.source_id && sameSubject(c, claim)
      && dosed(c) && c.dose_value != null && timingCompatible(c, timing, unitKind(c.dose_unit)) && applies(c));
    if (!candidates.length) return null;
    const strength = (c) => LEVEL_WEIGHT[c.evidence_strength] ?? 1;
    base = candidates.sort((a, b) => (KIND_PRIORITY[unitKind(a.dose_unit)] ?? 9) - (KIND_PRIORITY[unitKind(b.dose_unit)] ?? 9)
      || strength(b) - strength(a) || Number(a.dose_value) - Number(b.dose_value))[0];
    refs.push({ claim: base, reason: 'dosis heredada de la misma fuente (claim aplicable a la sesión)' });
    inherited = true;
  }
  const unit = base.dose_unit;
  let lo = base.dose_value != null ? Number(base.dose_value) : null;
  const hi = base.dose_value_max != null ? Number(base.dose_value_max) : null;
  let tier = ['C', 'D'].includes(base.evidence_strength) ? 'contextual' : 'principal';
  let targetType = inherited ? 'derived' : lo != null && hi != null ? 'range' : lo != null ? 'at_least' : 'up_to';
  // Una tasa por hora que solo fija un máximo ("hasta X g/h") es SIEMPRE un máximo orientativo: nunca hereda un mínimo
  if (lo == null && hi != null && unitKind(unit) === 'rate') {
    targetType = 'up_to';
  } else if (lo == null && hi != null) {
    const floors = claims.filter((c) => c.claim_id !== base.claim_id && c.source_id === base.source_id && c.ingredient_id != null
      && c.ingredient_id === base.ingredient_id && c.dose_unit === unit && c.dose_value != null && Number(c.dose_value) < hi
      && timingCompatible(c, timing, unitKind(unit)) && applies(c));
    // Fuera de las tasas por hora, un máximo sin mínimo no establece una cantidad ÚTIL: se busca el mínimo eficaz
    // en otro claim revisado del mismo ingrediente y unidad que también aplique a la sesión (banda contextual).
    const crossFloors = floors.length || unitKind(unit) === 'rate' ? [] : claims.filter((c) => c.claim_id !== base.claim_id
      && c.source_id !== base.source_id && c.ingredient_id != null && c.ingredient_id === base.ingredient_id && c.dose_unit === unit
      && c.dose_value != null && Number(c.dose_value) < hi && applies(c)
      && ((c.timing_context || []).some((t) => [timing, 'flexible', 'not_specified'].includes(t))));
    if (floors.length || crossFloors.length) {
      const floor = (floors.length ? floors : crossFloors).sort((a, b) => Number(a.dose_value) - Number(b.dose_value))[0];
      lo = Number(floor.dose_value);
      refs.push({ claim: floor, reason: floors.length ? 'mínimo tomado de un claim de la misma fuente aplicable a la sesión'
        : 'mínimo eficaz tomado de otro claim revisado aplicable a la sesión (banda contextual)' });
      if (!floors.length || ['C', 'D'].includes(floor.evidence_strength)) tier = 'contextual';
      targetType = 'derived';
    } else {
      targetType = 'up_to';
    }
  }
  if (lo == null && hi == null) return null;
  return { unit: unit === 'g/min' ? 'g/h' : unit, kind: unitKind(unit), lo: toPerHour(lo, unit), hi: toPerHour(hi, unit), tier, refs, target_type: targetType };
}

// ------------------------------------------------------------------ Producto
/** Cantidad por porción (per_serving o per_unit). Sin cantidad o con otra base, el nutriente no se puede evaluar. */
export function servingAmount(product, code) {
  const rows = (product.ingredients || []).filter((i) => i.code === code && i.amount != null);
  const row = rows.find((i) => i.basis === 'per_serving') || rows.find((i) => i.basis === 'per_unit');
  return row ? { amount: Number(row.amount), unit: row.unit, basis: row.basis, serving: row.serving_description } : null;
}

/** Volumen de bebida preparada declarado en la porción ("500ml drink", "50g en 500ml"); null si no es una bebida. */
export function drinkVolumeMl(serving) {
  const s = String(serving || '');
  const m = s.match(/(\d+)\s*ml\s*drink/i) || s.match(/en\s*(\d+)\s*ml/i);
  return m ? Number(m[1]) : null;
}

/** Cafeína declarada por porción en mg (composición); 0 si no declara cafeína. */
export function caffeineMgPerServing(product) {
  const a = servingAmount(product, 'caffeine');
  if (!a || !(a.amount > 0)) return 0;
  return convertMass(a.amount, a.unit || 'mg', 'mg') ?? 0;
}

/**
 * Cafeína del producto con su fiabilidad. Una cantidad desconocida o contradictoria NO se asume 0: el producto se
 * excluye (no se podría acumular la cafeína de la sesión con seguridad).
 */
export function caffeineInfo(product) {
  const rows = (product.ingredients || []).filter((i) => i.code === 'caffeine');
  const composition = caffeineMgPerServing(product);
  const nutrition = product.nutrition_caffeine_mg != null ? Number(product.nutrition_caffeine_mg) : null;
  const flagged = String(product.attributes || '').toLowerCase().includes('con cafeina');
  if (rows.length && !rows.some((r) => r.amount != null)) return { known: false, mg: null, reason: 'declara cafeína sin cantidad' };
  if (composition > 0 && nutrition != null && nutrition > 0 && Math.abs(composition - nutrition) > 1) {
    return { known: false, mg: null, reason: `composición (${composition} mg) y ficha nutricional (${nutrition} mg) discrepan` };
  }
  const mg = composition || nutrition || 0;
  if (flagged && !(mg > 0)) return { known: false, mg: null, reason: 'marcado "con cafeína" sin cantidad declarada' };
  return { known: true, mg, reason: null };
}

/** El rol funcional restringe qué nutrientes y fases tiene sentido evaluar (no habilita nada). */
export function roleAllows(product, nutrient, timing, roleMatrix) {
  if (!product.roles || product.roles.includes('no_fueling')) return false;
  if (!(product.nutrients || []).includes(nutrient)) return false;
  return product.roles.some((r) => (roleMatrix[r]?.[nutrient] || []).includes(timing));
}

/**
 * Instrucción oficial revisada para esa fase y su cadencia numérica (si la declara). Si la instrucción declara
 * condiciones necesarias (requires) que la sesión no cumple, la ficha RESTRINGE ese uso.
 */
export function officialInstruction(product, timing, session = null) {
  const all = product.instructions || [];
  const forTiming = all.find((i) => (i.timing_context || []).includes(timing));
  const contradicted = all.length > 0 && !forTiming;
  let cadence = null;
  if (forTiming && ['servings_per_hour', 'servings_per_day'].includes(forTiming.dose_unit) && forTiming.dose_value_max != null) {
    cadence = { per: forTiming.dose_unit === 'servings_per_hour' ? 'hour' : 'day', max: Number(forTiming.dose_value_max),
      min: forTiming.dose_value != null ? Number(forTiming.dose_value) : null };
  }
  let blocked = null;
  let policies = [];
  if (forTiming && session) {
    const cond = conditionsMatch({ conditions: forTiming.conditions || {} }, session);
    if (!cond.ok) blocked = cond.reasons.join('; ');
    policies = cond.policies;
  }
  const finalWindow = forTiming?.conditions?.final_window_minutes != null ? Number(forTiming.conditions.final_window_minutes) : null;
  return { instruction: forTiming || null, contradicted, cadence, blocked, policies, finalWindow };
}

/** Máximo de porciones al día que declara alguna ficha oficial revisada del producto (null si ninguna). */
function dailyMaxOf(product) {
  const vals = (product.instructions || []).filter((i) => i.dose_unit === 'servings_per_day' && i.dose_value_max != null)
    .map((i) => Number(i.dose_value_max));
  return vals.length ? Math.min(...vals) : null;
}

// ------------------------------------------------------------------ Plan por porción / tasa
/** Plan de consumo para una dosis concreta, o { viable: false, reason }. Precisión interna completa; el redondeo
 * visible nunca supera el máximo del claim ni la cadencia (mínimo hacia arriba, máximo hacia abajo). */
export function computePlan({ dose, amount, session, status, cadence, nutrient }) {
  const label = NUTRIENT_LABEL[nutrient] || nutrient || 'nutriente';
  const requiresVerified = (n) => {
    if (status !== 'cadence_verified' || !cadence) return 'requiere cadencia oficial verificada';
    if (n > cadence.max) return `la ficha oficial permite como máximo ${cadence.max} porción(es) por ${cadence.per === 'hour' ? 'hora' : 'día'}`;
    return null;
  };
  if (UNSUPPORTED_DOSE_KINDS[dose.kind]) return { viable: false, reason: `unidad no soportada: ${UNSUPPORTED_DOSE_KINDS[dose.kind]}` };

  if (dose.kind !== 'rate' && dose.lo == null) {
    return { viable: false, reason: 'el claim solo fija un máximo y no hay un mínimo eficaz aplicable: no justifica una cantidad útil' };
  }

  if (dose.kind === 'rate') {
    if (status !== 'cadence_verified' || cadence?.per !== 'hour') {
      return { viable: false, reason: 'tasa por hora sin cadencia oficial verificada (cadence_unverified)' };
    }
    const g = convertMass(amount.amount, amount.unit || 'g', 'g');
    if (!(g > 0)) return { viable: false, reason: `unidades no comparables (${amount.unit} frente a g/h)` };
    const loExact = dose.lo != null ? dose.lo / g : null;
    const hiExact = Math.min(dose.hi != null ? dose.hi / g : cadence.max, cadence.max);
    if (loExact != null && loExact > cadence.max + EPS) {
      return { viable: false, reason: `necesita ${round(loExact)} porciones/h y la ficha permite ${cadence.max}` };
    }
    const minD = loExact != null ? ceil1(loExact) : null;
    const maxD = floor1(hiExact);
    if (!(maxD > 0) || (minD != null && minD > maxD + EPS)) {
      return { viable: false, reason: 'no existe una frecuencia por hora (redondeada) dentro del objetivo y la cadencia oficial' };
    }
    const gLo = minD != null ? round(minD * g, 0) : null;
    const gHi = Math.floor(maxD * g + EPS);
    return {
      viable: true,
      type: 'rate',
      amount_g: g,
      servings_per_hour: [minD, maxD],
      servings_per_hour_exact: [loExact, hiExact],
      target_g_per_hour: [dose.lo ?? null, dose.hi ?? null],
      achievable_g_per_hour: [gLo, gHi],
      interval_minutes: Math.round(60 / (minD ?? maxD)),
      quantity: minD != null
        ? `${minD}–${maxD} porciones/h (≈${gLo}–${gHi} g/h de ${label})`
        : `hasta ${maxD} porciones/h (≈ hasta ${gHi} g/h de ${label}; máximo orientativo)`,
    };
  }

  if (dose.kind === 'per_intake' || dose.kind === 'daily') {
    if (dose.kind === 'daily' && status !== 'cadence_verified') return { viable: false, reason: 'uso diario sin cadencia oficial verificada' };
    const targetUnit = dose.kind === 'daily' ? 'g' : dose.unit;
    const amt = convertMass(amount.amount, amount.unit, targetUnit);
    if (!(amt > 0)) return { viable: false, reason: `unidades no comparables (${amount.unit} frente a ${dose.unit})` };
    const n = dose.lo == null ? 1 : Math.ceil(dose.lo / amt - EPS);
    if (n > 1) {
      const why = requiresVerified(n);
      if (why) return { viable: false, reason: `una porción (${round(amt)} ${targetUnit}) no alcanza ${dose.lo} ${dose.unit}; ${why}` };
    }
    if (dose.hi != null && n * amt > dose.hi + EPS) {
      return { viable: false, reason: `${round(n * amt)} ${targetUnit} supera el máximo del claim (${dose.hi} ${dose.unit})` };
    }
    return { viable: true, type: 'servings', servings: n, quantity: `${n} porción${n > 1 ? 'es' : ''} (${round(n * amt)} ${targetUnit})` };
  }

  if (dose.kind === 'per_kg') {
    if (!session.weightKg) return { viable: false, reason: 'peso del usuario desconocido' };
    const mg = convertMass(amount.amount, amount.unit || 'mg', 'mg');
    if (!(mg > 0)) return { viable: false, reason: `unidades no comparables (${amount.unit} frente a mg/kg)` };
    const perServing = mg / session.weightKg;
    const n = dose.lo == null ? 1 : Math.ceil(dose.lo / perServing - EPS);
    if (n > 1) {
      const why = requiresVerified(n);
      if (why) return { viable: false, reason: `una porción aporta ${round(perServing, 2)} mg/kg (< ${dose.lo}); ${why}` };
    }
    const mgkg = (n * mg) / session.weightKg;
    if (dose.hi != null && mgkg > dose.hi + EPS) {
      return { viable: false, reason: `${round(mgkg, 2)} mg/kg supera el máximo del claim (${dose.hi} mg/kg)` };
    }
    return { viable: true, type: 'servings', servings: n, dose_mg_per_kg: round(mgkg, 2),
      quantity: `${n} porción${n > 1 ? 'es' : ''} (${round(n * mg, 0)} mg ≈ ${round(mgkg, 2)} mg/kg)` };
  }

  if (dose.kind === 'concentration') {
    const ml = drinkVolumeMl(amount.serving);
    if (!ml) return { viable: false, reason: 'la porción no declara volumen de bebida' };
    const mg = convertMass(amount.amount, amount.unit || 'mg', 'mg');
    if (!(mg > 0)) return { viable: false, reason: `unidades no comparables (${amount.unit} frente a mg/L)` };
    const mgPerL = round((mg / ml) * 1000, 0);
    if (dose.lo != null && mgPerL < dose.lo) return { viable: false, reason: `${mgPerL} mg/L < ${dose.lo} mg/L` };
    // Por encima del máximo del claim, ese claim no respalda la concentración. Diluir solo sería válido si la
    // ficha oficial revisada declarase un volumen de preparación alternativo (el contrato aún no lo estructura).
    if (dose.hi != null && mgPerL > dose.hi) {
      return { viable: false, reason: `${mgPerL} mg/L supera el rango respaldado (${dose.lo ?? '…'}–${dose.hi} mg/L); requiere otro claim revisado o una preparación oficial que lo diluya` };
    }
    return { viable: true, type: 'servings', servings: 1, concentration_mg_per_l: mgPerL,
      target_mg_per_l: [dose.lo, dose.hi],
      quantity: `1 porción (${ml} ml, ≈${mgPerL} mg/L de ${label}; rango respaldado ${dose.lo ?? '…'}–${dose.hi ?? '…'} mg/L)` };
  }

  return { viable: false, reason: `unidad de dosis no evaluable (${dose.unit})` };
}

// ------------------------------------------------------------------ Elegibilidad
function claimWeight(claim, relation, cond, tier, applicability = 'direct') {
  const level = LEVEL_WEIGHT[claim.source_evidence_level] ?? 0.5;
  const own = claim.evidence_strength ? LEVEL_WEIGHT[claim.evidence_strength] : 1;
  return Math.min(level, own ?? 1)
    * (RELATION_WEIGHT[relation] ?? 0.75)
    * (TIMING_STRENGTH_WEIGHT[claim.timing_evidence_strength] ?? 0)
    * (EFFECT_WEIGHT[claim.effect_direction] ?? 0)
    * (cond?.structured ? 1 : UNSTRUCTURED_CONDITIONS_WEIGHT)
    * (tier === 'contextual' ? CONTEXTUAL_TIER_WEIGHT : 1)
    * (APPLICABILITY_WEIGHT[applicability] ?? 1);
}

/**
 * ¿La evidencia neutral/negativa responde a la MISMA pregunta que la evidencia de apoyo? Solo entonces penaliza.
 * Si no, se muestra como contexto (p. ej. comparación de formatos: no es evidencia contra la eficacia del nutriente).
 */
function classifyCaveat(c, { session, supportDomains, dose, upper }) {
  if (c.comparator !== 'placebo_or_none') {
    const why = {
      other_form: 'compara formatos de consumo, no la eficacia del nutriente',
      other_dose: 'compara dosis distintas, no la eficacia del nutriente',
      other_timing: 'compara momentos de ingesta, no la eficacia del nutriente',
      other_formulation: 'compara formulaciones, no la eficacia del nutriente',
      not_applicable: 'no evalúa la eficacia del nutriente',
    }[c.comparator] || 'el claim no declara frente a qué compara: no se usa para penalizar';
    return { penalize: false, why };
  }
  if (!c.outcome_domain || !supportDomains.size || !supportDomains.has(c.outcome_domain)) {
    return { penalize: false, why: 'evalúa un dominio de resultado distinto (o no declarado) del de la evidencia de apoyo' };
  }
  if (!conditionsMatch(c, session).ok || applicabilityOf(c, session).level === 'extrapolated') {
    return { penalize: false, why: 'población o contexto no comparables con la sesión' };
  }
  if (c.dose_value != null && dose && c.dose_unit === dose.unit) {
    const top = Math.max(dose.hi ?? 0, upper ?? 0) || Infinity;
    if (Number(c.dose_value) > top + EPS || (dose.lo != null && c.dose_value_max != null && Number(c.dose_value_max) < dose.lo - EPS)) {
      return { penalize: false, why: 'la dosis estudiada queda fuera del rango del plan' };
    }
  }
  return { penalize: true, why: null };
}

/**
 * P6 — Claim contextual de carbohidrato "durante" SIN dosis numérica (AIS 45–75 min de alta intensidad sostenida:
 * "pequeñas cantidades o enjuague bucal") que aplica a la sesión. Nunca fija una dosis; solo activa P6.
 */
export function shortHighIntensityContext(claims, session) {
  return claims.find((c) => c.ingredient_code === 'carbohydrate' && (c.timing_context || []).includes('during')
    && c.dose_value == null && c.dose_value_max == null && ['positive', 'mixed'].includes(c.effect_direction)
    && Array.isArray(c.conditions?.intensity) && c.conditions.intensity.length
    && c.conditions?.max_exercise_minutes != null && conditionsMatch(c, session).ok) || null;
}

/** ¿El claim exige explícitamente intensidad alta? (respaldo cuantitativo compatible con el contexto P6) */
const requiresHighIntensity = (claim) => (claim.conditions?.intensity || []).length > 0
  && claim.conditions.intensity.every((x) => ['high', 'very_high'].includes(x));

/**
 * Calcula los pares (producto, fase, nutriente) elegibles. Función pura: recibe los datos ya cargados.
 * @returns {{ eligible: object[], rejected: object[], caffeineBands: object[] }}
 */
export function computeEligibility({ products, claims, roleMatrix }, session, { similarity = new Map(), positiveProductIds = [] } = {}) {
  const eligible = [];
  const rejected = [];
  const enabling = claims.filter((c) => (c.justified_timings || []).length > 0);
  const p6Claim = shortHighIntensityContext(claims, session);

  for (const product of products) {
    const reject0 = (reason) => rejected.push({ product_id: product.product_id, reason });
    if (!product.roles) { reject0('tipo de producto sin clasificación funcional'); continue; }
    if (product.roles.includes('no_fueling')) { reject0('rol no_fueling'); continue; }

    // Filtros duros: se repiten aquí aunque los recuperadores ya los apliquen (ningún camino puede saltárselos)
    if (session.diet?.length) {
      const diet = checkDiet(product.attributes, session.diet);
      if (!diet.ok) { reject0(`restricción dietética no cumplida (${diet.missing.join(', ')})`); continue; }
    }
    const caf = caffeineInfo(product);
    if (!caf.known) { reject0(`cafeína desconocida o contradictoria: ${caf.reason} (no se asume 0)`); continue; }
    if (caf.mg > 0 && session.caffeineTolerance === 'no') { reject0('contiene cafeína y la tolerancia es "no"'); continue; }
    if (caf.mg > LOW_TOLERANCE_CAFFEINE_MAX_MG && session.caffeineTolerance === 'bajo') {
      reject0(`P2: cafeína > ${LOW_TOLERANCE_CAFFEINE_MAX_MG} mg por porción con tolerancia baja (política conservadora del sistema)`); continue;
    }

    const groups = new Map(); // `${timing}|${nutrient}` → candidatos
    for (const claim of enabling) {
      let nutrient;
      let relation;
      if (claim.formulation_id != null) {
        if (!(product.formulation_ids || []).includes(claim.formulation_id)) continue;
        nutrient = 'carbohydrate';
        relation = 'formulation';
      } else if (claim.ingredient_id != null) {
        nutrient = claim.ingredient_code;
        relation = 'ingredient';
      } else continue;

      for (const timing of claim.justified_timings) {
        const key = `${timing}|${nutrient}`;
        const reject = (reason) => rejected.push({ product_id: product.product_id, timing, nutrient, claim_id: claim.claim_id, reason });
        if (timing === 'daily_chronic' && claim.ingredient_category === 'macronutrient') { reject('daily_chronic no se deriva de guías de ingesta total de macronutrientes'); continue; }
        if (!roleAllows(product, nutrient, timing, roleMatrix)) { reject('rol funcional no compatible'); continue; }
        const cond = conditionsMatch(claim, session);
        if (!cond.ok) { reject(`condiciones del claim: ${cond.reasons.join('; ')}`); continue; }
        const amount = servingAmount(product, nutrient);
        if (!amount || !(amount.amount > 0)) { reject('cantidad por porción no declarada'); continue; }
        const official = officialInstruction(product, timing, session);
        if (official.contradicted) { reject('la ficha oficial revisada no contempla este uso'); continue; }
        if (official.blocked) { reject(`la ficha oficial revisada restringe este uso: ${official.blocked}`); continue; }
        const status = official.instruction && official.cadence ? 'cadence_verified' : 'cadence_unverified';
        const applic = applicabilityOf(claim, session, cond);

        if (!groups.has(key)) {
          groups.set(key, { product, timing, nutrient, amount, status, instruction: official.instruction, cadence: official.cadence,
            instructionPolicies: official.policies, finalWindow: official.finalWindow, viable: [], formulation: [] });
        }
        if (relation === 'formulation') {
          // La formulación no fija el objetivo de CHO: respalda el uso del producto y habilita objetivos > 60 g/h
          groups.get(key).formulation.push({ claim, relation, cond, applic });
          continue;
        }
        const dose = resolveDose(claim, timing, claims, session);
        if (!dose) { reject('el claim no permite derivar una dosis aplicable a esta sesión'); continue; }
        groups.get(key).viable.push({ claim, relation, cond, dose, applic });
      }
    }

    for (const g of groups.values()) {
      let doseClaims = g.viable;
      // P6: en el contexto AIS 45–75 min de alta intensidad, los rangos generales sin condición de intensidad no
      // fijan una porción comercial; solo un claim cuantitativo que exija alta intensidad puede respaldarla (opcional).
      const p6 = !!p6Claim && g.timing === 'during' && g.nutrient === 'carbohydrate';
      if (p6) {
        doseClaims.filter((v) => !requiresHighIntensity(v.claim)).forEach((v) => rejected.push({ product_id: g.product.product_id,
          timing: g.timing, nutrient: g.nutrient, claim_id: v.claim.claim_id, reason: P6_REJECT_REASON }));
        doseClaims = doseClaims.filter((v) => requiresHighIntensity(v.claim));
      }
      if (!doseClaims.length) continue;
      const policyNotes = [...(g.instructionPolicies || []), ...(p6 ? [P6_NOTE] : [])];
      const rate = doseClaims.filter((v) => v.dose.kind === 'rate');
      let plan;
      let used;
      let dose;
      let orientativePlan = null;
      if (rate.length) {
        // Rango explícito aplicable si existe; los "hasta X" solo se muestran como máximo orientativo
        const multi = g.nutrient === 'carbohydrate' && g.formulation.length > 0;
        const cap = (x) => (x == null || g.nutrient !== 'carbohydrate' || multi ? x : Math.min(x, SINGLE_SOURCE_CHO_MAX_G_PER_H));
        const explicit = rate.filter((v) => v.dose.lo != null);
        const upTo = rate.filter((v) => v.dose.lo == null && v.dose.hi != null);
        const upMax = upTo.length ? Math.max(...upTo.map((v) => v.dose.hi)) : null;
        if (explicit.length) {
          const principal = explicit.filter((v) => v.dose.tier === 'principal' && v.applic.level !== 'extrapolated');
          const contextual = explicit.filter((v) => !principal.includes(v));
          const base = principal.length ? principal : contextual;
          const lo = Math.min(...base.map((v) => v.dose.lo));
          const his = base.map((v) => v.dose.hi).filter((x) => x != null);
          const hi = cap(his.length ? Math.max(...his) : null);
          let upper = upMax != null && (hi == null || upMax > hi) ? cap(upMax) : null;
          if (upper != null && hi != null && upper <= hi) upper = null;
          // Objetivo contextual que no coincide con el rango principal: se muestra aparte, como no obligatorio
          let ctx = null;
          if (principal.length && contextual.length) {
            const cLo = Math.min(...contextual.map((v) => v.dose.lo));
            const cHis = contextual.map((v) => v.dose.hi).filter((x) => x != null);
            const cHi = cap(cHis.length ? Math.max(...cHis) : null);
            if (cLo !== lo || cHi !== hi) ctx = { lo: cLo, hi: cHi, claim_keys: contextual.map((v) => v.claim.claim_key) };
          }
          dose = { kind: 'rate', unit: 'g/h', lo, hi, target_type: hi != null ? 'range' : 'at_least', upper_orientative: upper, contextual_target: ctx };
          used = [...explicit, ...upTo];
        } else {
          dose = { kind: 'rate', unit: 'g/h', lo: null, hi: cap(upMax), target_type: 'up_to', upper_orientative: null };
          used = upTo;
        }
        if (g.nutrient === 'carbohydrate' && !multi && ((upMax ?? 0) > SINGLE_SOURCE_CHO_MAX_G_PER_H)) {
          policyNotes.push(`Sin una formulación de varios carbohidratos verificada, el objetivo se limita a ${SINGLE_SOURCE_CHO_MAX_G_PER_H} g/h.`);
        }
        if (dose.lo != null && dose.hi != null && dose.lo > dose.hi) {
          rejected.push({ product_id: g.product.product_id, timing: g.timing, nutrient: g.nutrient, reason: 'el objetivo aplicable supera el máximo sin formulación verificada' });
          continue;
        }
        plan = computePlan({ dose, amount: g.amount, session, status: g.status, cadence: g.cadence, nutrient: g.nutrient });
        if (plan.viable && dose.upper_orientative != null) {
          const op = computePlan({ dose: { kind: 'rate', unit: 'g/h', lo: null, hi: dose.upper_orientative }, amount: g.amount, session, status: g.status, cadence: g.cadence, nutrient: g.nutrient });
          if (op.viable && op.servings_per_hour[1] > plan.servings_per_hour[1]) orientativePlan = op;
        }
      } else {
        const tried = doseClaims.map((v) => ({ v, plan: computePlan({ dose: v.dose, amount: g.amount, session, status: g.status, cadence: g.cadence, nutrient: g.nutrient }) }));
        const ok = tried.filter((t) => t.plan.viable);
        if (!ok.length) {
          tried.forEach((t) => rejected.push({ product_id: g.product.product_id, timing: g.timing, nutrient: g.nutrient, claim_id: t.v.claim.claim_id, reason: t.plan.reason }));
          continue;
        }
        // Se prefiere la banda principal y la evidencia más aplicable; la contextual solo si no hay otra
        const rank = (t) => (t.v.dose.tier === 'principal' && t.v.applic.level !== 'extrapolated' ? 0 : 1) * 10 + APPLICABILITY_ORDER.indexOf(t.v.applic.level);
        ok.sort((a, b) => rank(a) - rank(b));
        const bestRank = rank(ok[0]);
        const chosen = ok.filter((t) => rank(t) === bestRank);
        plan = chosen[0].plan;
        dose = { ...chosen[0].v.dose };
        used = chosen.map((t) => t.v);
      }
      if (!plan.viable) {
        rejected.push({ product_id: g.product.product_id, timing: g.timing, nutrient: g.nutrient, reason: plan.reason });
        continue;
      }

      // Aplicabilidad del par: la de la evidencia más aplicable que fija la dosis
      const bestApplic = used.map((v) => v.applic).sort((a, b) => APPLICABILITY_ORDER.indexOf(a.level) - APPLICABILITY_ORDER.indexOf(b.level))[0];
      const supporting = [...used, ...g.formulation].map((v) => {
        const tier = v.dose?.tier === 'contextual' || v.applic.level === 'extrapolated' ? 'contextual' : 'principal';
        const w = claimWeight(v.claim, v.relation, v.cond, tier, v.applic.level);
        const sim = similarity.get(v.claim.claim_id) ?? 0;
        return { claim: v.claim, relation: v.relation, tier, weight: w, similarity: sim, score: w * (0.5 + 0.5 * sim),
          structured: !!v.cond?.structured, applicability: v.applic.level };
      }).sort((a, b) => b.score - a.score);

      const doseRefs = used.flatMap((v) => v.dose?.refs || []).map((r) => r.claim);
      const subjectMatch = (c) => (c.ingredient_id != null && c.ingredient_code === g.nutrient)
        || (c.formulation_id != null && (g.product.formulation_ids || []).includes(c.formulation_id));
      const supportDomains = new Set(supporting.map((s) => s.claim.outcome_domain).filter(Boolean));
      const caveats = [];
      const context = [];
      for (const c of claims.filter((x) => CAVEAT_EFFECTS.includes(x.effect_direction) && subjectMatch(x) && (x.timing_context || []).includes(g.timing))) {
        const k = classifyCaveat(c, { session, supportDomains, dose, upper: dose.upper_orientative });
        if (k.penalize) caveats.push({ claim: c, weight: (LEVEL_WEIGHT[c.source_evidence_level] ?? 0.5) * (c.formulation_id ? 0.9 : 0.75) });
        else context.push({ claim: c, why: k.why });
      }

      const sources = new Set(supporting.map((s) => s.claim.source_id));
      const best = supporting[0].score;
      const caveatPenalty = caveats.length ? 0.5 * Math.max(...caveats.map((c) => c.weight)) : 0;
      let score = best + Math.min(0.2, 0.1 * (sources.size - 1)) - caveatPenalty;
      if (score <= 0) {
        rejected.push({ product_id: g.product.product_id, timing: g.timing, nutrient: g.nutrient, reason: 'la evidencia neutral/insuficiente sobre la misma pregunta pesa igual o más que el apoyo' });
        continue;
      }
      score *= CADENCE_WEIGHT[g.status];
      if (positiveProductIds.includes(g.product.product_id)) score += 0.05;
      const tier = used.some((v) => v.dose?.tier === 'principal' && v.applic.level !== 'extrapolated') ? 'principal' : 'contextual';
      const carbo = servingAmount(g.product, 'carbohydrate');

      eligible.push({
        product_id: g.product.product_id,
        product_name: g.product.name,
        type_name: g.product.type_name,
        roles: g.product.roles,
        timing: g.timing,
        phase: TIMING_TO_PHASE[g.timing],
        nutrient: g.nutrient,
        amount: g.amount,
        status: g.status,
        tier,
        dose: { kind: dose.kind, unit: dose.unit, lo: dose.lo ?? null, hi: dose.hi ?? null, target_type: dose.target_type || 'range',
          upper_orientative: dose.upper_orientative ?? null, contextual_target: dose.contextual_target ?? null },
        plan,
        orientative_plan: orientativePlan,
        instruction: g.instruction,
        cadence: g.cadence,
        final_window_minutes: g.finalWindow ?? null,
        daily_max: dailyMaxOf(g.product),
        supporting,
        doseRefs,
        caveats,
        context: p6 && !context.some((c) => c.claim.claim_id === p6Claim.claim_id)
          ? [...context, { claim: p6Claim, why: 'orientación contextual AIS (45–75 min de alta intensidad sostenida): pequeñas cantidades o enjuague bucal; no fija una dosis de producto' }]
          : context,
        p6: p6 ? { claim_id: p6Claim.claim_id, claim_key: p6Claim.claim_key } : null,
        applicability: bestApplic,
        policy_notes: [...new Set([...policyNotes, ...used.flatMap((v) => v.cond?.policies || [])])],
        co_ingestion: [...new Set(used.flatMap((v) => v.cond?.coIngestion || []))],
        warnings: plan.warnings || [],
        positive: positiveProductIds.includes(g.product.product_id),
        caffeine_mg_per_serving: caf.mg,
        carbohydrate_per_serving: carbo ? convertMass(carbo.amount, carbo.unit || 'g', 'g') ?? 0 : 0,
        score: Math.round(score * 10000) / 10000,
      });
    }
  }
  eligible.sort((a, b) => b.score - a.score || a.product_id - b.product_id);
  return { eligible, rejected, caffeineBands: caffeineBandsFor(claims, session),
    p6Context: p6Claim ? { claim_id: p6Claim.claim_id, claim_key: p6Claim.claim_key } : null };
}

// ------------------------------------------------------------------ Huecos: fase + función
/**
 * Función neutra de un par (nutriente, momento). No es el rol del tipo de producto: es el objetivo nutricional que
 * cubre la recomendación. La UI la traduce según la fase (p. ej. después + protein_support → "Recuperación proteica").
 * El orden de la lista es el orden de llenado: la cafeína va al final para conocer la cafeína ya acumulada.
 */
export const FUNCTIONS = ['fueling', 'protein_support', 'hydration', 'supplementation', 'caffeine'];
const FUNCTION_BY_NUTRIENT = { carbohydrate: 'fueling', protein: 'protein_support', sodium: 'hydration', caffeine: 'caffeine' };
export function functionOf(nutrient, timing) {
  if (timing === 'daily_chronic') return 'supplementation';
  return FUNCTION_BY_NUTRIENT[nutrient] || 'supplementation';
}

/**
 * Porciones ENTERAS de un plan por hora en la sesión (sin complementos): mínimo para alcanzar el objetivo y máximo
 * permitido por el objetivo, la cadencia y un posible tope de sesión (p. ej. por cafeína).
 */
export function discreteBounds(plan, session) {
  if (plan.type !== 'rate') return { min: plan.servings ?? 1, max: plan.servings ?? 1 };
  const h = session?.durationMin ? session.durationMin / 60 : 1;
  const amt = plan.amount_g;
  const lo = plan.target_g_per_hour[0];
  const hi = plan.target_g_per_hour[1] ?? plan.achievable_g_per_hour[1];
  const max = Math.min(Math.floor((hi * h) / amt + EPS), Math.floor(plan.servings_per_hour[1] * h + EPS), plan.max_servings_session ?? Infinity);
  const min = Math.max(1, lo != null ? Math.ceil((lo * h) / amt - EPS) : 1);
  return { min, max };
}

/** Cafeína que aporta un plan durante toda la sesión: todas las porciones (enteras), no solo una. */
export function caffeineOfPlan(mgPerServing, plan, session) {
  if (!mgPerServing) return { min: 0, max: 0 };
  const b = discreteBounds(plan, session);
  return { min: Math.min(b.min, b.max) * mgPerServing, max: b.max * mgPerServing };
}

/**
 * Bandas de cafeína (mg/kg) de los claims revisados aplicables a la sesión. Son las únicas fronteras que se usan;
 * una banda "hasta X" no tiene mínimo (lo = null). Sin bandas no hay frontera.
 */
export function caffeineBandsFor(claims, session) {
  const bands = [];
  for (const c of claims) {
    if (c.ingredient_code !== 'caffeine') continue;
    for (const t of c.justified_timings || []) {
      if (!conditionsMatch(c, session).ok) continue;
      const d = resolveDose(c, t, claims, session);
      if (d?.kind === 'per_kg') bands.push({ timing: t, lo: d.lo, hi: d.hi, tier: d.tier, claim_id: c.claim_id });
    }
  }
  return bands;
}

/** Limita las porciones/h máximas de un plan por hora (p. ej. por la cafeína acumulada). null si no queda margen. */
function capRatePlan(plan, maxPerHour, nutrient) {
  const lo = plan.servings_per_hour[0];
  const hi = floor1(maxPerHour);
  if (!(hi > 0) || (lo != null && hi < lo - EPS)) return null;
  const g = plan.amount_g;
  const gLo = plan.achievable_g_per_hour[0];
  const gHi = Math.floor(hi * g + EPS);
  return { ...plan, servings_per_hour: [lo, hi], achievable_g_per_hour: [gLo, gHi],
    quantity: lo != null
      ? `${lo}–${hi} porciones/h (≈${gLo}–${gHi} g/h de ${NUTRIENT_LABEL[nutrient] || nutrient})`
      : `hasta ${hi} porciones/h (≈ hasta ${gHi} g/h de ${NUTRIENT_LABEL[nutrient] || nutrient}; máximo orientativo)` };
}

const TARGET_UNIT = { rate: 'g/h', per_kg: 'mg/kg', concentration: 'mg/L' };
/** Objetivo derivado del claim (no del producto), con su tipo (range, up_to, at_least, derived). */
export function targetOf(pair) {
  const d = pair.dose || {};
  return { nutrient: pair.nutrient, type: d.target_type || 'range', min: d.lo ?? null, max: d.hi ?? null,
    unit: TARGET_UNIT[d.kind] || d.unit || null, tier: pair.tier, upper_orientative: d.upper_orientative ?? null,
    contextual_min: d.contextual_target?.lo ?? null, contextual_max: d.contextual_target?.hi ?? null };
}

/** Plan de uso calculado por el servidor (porciones/h, intervalo, totales, cafeína acumulada del producto). */
export function usagePlanOf(pair, session, caffeine) {
  const p = pair.plan;
  const hours = session?.durationMin ? session.durationMin / 60 : null;
  const base = p.type === 'rate'
    ? {
      type: 'rate',
      servings_per_hour_min: p.servings_per_hour[0],
      servings_per_hour_max: p.servings_per_hour[1],
      interval_minutes_min: Math.round(60 / p.servings_per_hour[1]),
      interval_minutes_max: p.servings_per_hour[0] ? Math.round(60 / p.servings_per_hour[0]) : null,
      achievable: { min: p.achievable_g_per_hour[0], max: p.achievable_g_per_hour[1], unit: 'g/h' },
      repeat_same_product: true,
    }
    : {
      type: 'servings',
      servings: p.servings,
      ...(p.concentration_mg_per_l != null ? { concentration_mg_per_l: p.concentration_mg_per_l } : {}),
      ...(p.dose_mg_per_kg != null ? { dose_mg_per_kg: p.dose_mg_per_kg } : {}),
    };
  const w = session?.weightKg;
  const orient = pair.orientative_plan;
  return {
    ...base,
    hours: hours ? round(hours, 2) : null,
    per_serving: { nutrient: pair.nutrient, amount: pair.amount.amount, unit: pair.amount.unit || null },
    caffeine: caffeine && caffeine.max > 0
      ? { mg_min: round(caffeine.min, 0), mg_max: round(caffeine.max, 0),
        mg_per_kg_min: w ? round(caffeine.min / w, 2) : null, mg_per_kg_max: w ? round(caffeine.max / w, 2) : null }
      : null,
    orientative: orient
      ? { max_g_per_hour: pair.dose.upper_orientative, servings_per_hour_max: orient.servings_per_hour[1],
        note: `Máximo orientativo de la evidencia (hasta ${pair.dose.upper_orientative} g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.` }
      : null,
    contextual_target: pair.dose?.contextual_target
      ? { min: pair.dose.contextual_target.lo, max: pair.dose.contextual_target.hi, unit: 'g/h',
        note: `Objetivo contextual para competición (${pair.dose.contextual_target.lo}–${pair.dose.contextual_target.hi} g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.` }
      : null,
    applicability: pair.applicability || null,
    text: p.quantity,
    policy_version: POLICY_VERSION,
  };
}

/** Hidratación: volumen de PREPARACIÓN de la porción, separado de las necesidades totales de hidratación (P8). */
function preparationOf(fn, pair) {
  const ml = fn === 'hydration' ? drinkVolumeOf(pair.amount?.serving) : null;
  return ml ? { preparation: { volume_ml: ml, note: preparationNote(ml), needs_note: HYDRATION_NEEDS_NOTE, basis: 'operational_policy' } } : {};
}

// Orden de desempate del principal de un hueco (de más a menos importante). La similitud vectorial solo entra al
// final, dentro de "score". Cada criterio: [motivo si la alternativa pierde en él, valor (mayor = mejor)].
const bestOf = (pair, f) => Math.max(...pair.supporting.map(f));
const RANK_CRITERIA = [
  ['banda de evidencia contextual (respaldo menor)', (c) => (c.pair.tier === 'principal' ? 1 : 0)],
  ['evidencia científica menos fuerte', (c) => bestOf(c.pair, (s) => LEVEL_WEIGHT[s.claim.source_evidence_level] ?? 0.5)],
  ['evidencia menos aplicable a la sesión', (c) => -APPLICABILITY_ORDER.indexOf(c.pair.applicability?.level || 'direct')],
  ['relación con la evidencia menos directa', (c) => bestOf(c.pair, (s) => RELATION_WEIGHT[s.relation] ?? 0.5)],
  ['cadencia no verificada por la ficha oficial', (c) => (c.pair.status === 'cadence_verified' ? 1 : 0)],
  ['alcanza menos del objetivo con la cadencia oficial', (c) => (c.pair.plan.type === 'rate'
    ? c.pair.plan.achievable_g_per_hour[1] / (c.pair.plan.target_g_per_hour[1] || c.pair.plan.achievable_g_per_hour[1] || 1) : 1)],
  ['necesita más porciones para el mismo objetivo', (c) => -(c.pair.plan.type === 'rate'
    ? (c.pair.plan.servings_per_hour[0] ?? c.pair.plan.servings_per_hour[1]) : (c.pair.plan.servings ?? 1))],
  ['condiciones del claim menos específicas para esta sesión', (c) => (c.pair.supporting.some((s) => s.structured) ? 1 : 0)],
  ['no cubre a la vez la cafeína, o aporta cafeína que no se busca en este hueco', (c) => c.caffeineFit],
  ['sin feedback positivo del usuario', (c) => (c.pair.positive ? 1 : 0)],
  ['menor puntuación de evidencia (incluye similitud semántica)', (c) => c.pair.score],
  ['', (c) => -c.pair.product_id],
];
function compareCandidates(a, b) {
  for (const [, f] of RANK_CRITERIA) {
    const d = f(b) - f(a);
    if (Math.abs(d) > 1e-9) return d;
  }
  return 0;
}
function lossReason(primary, alt) {
  for (const [label, f] of RANK_CRITERIA) {
    if (Math.abs(f(primary) - f(alt)) > 1e-9) return label || 'evidencia y plan equivalentes (desempate estable)';
  }
  return 'evidencia y plan equivalentes (desempate estable)';
}

const mergeBy = (lists, key) => {
  const seen = new Set();
  return lists.flat().filter((x) => (seen.has(key(x)) ? false : seen.add(key(x))));
};

/** Porciones del producto en la sesión según su plan (para límites diarios del fabricante). */
function sessionServings(plan, session) {
  return discreteBounds(plan, session).max;
}

/**
 * Plan discreto de un producto de combustible por hora: porciones ENTERAS en la sesión, dentro del objetivo del
 * claim, descontando el carbohidrato de los productos complementarios de la misma fase (sustitución real).
 * @returns {{ viable: boolean, servings_min?: number, servings_max?: number, ... }}
 */
export function fuelingDiscrete(fuel, complements, session) {
  const p = fuel.plan;
  if (p.type !== 'rate') return { viable: true };
  const h = session.durationMin ? session.durationMin / 60 : null;
  if (!h) return { viable: false, reason: 'duración desconocida: no se puede calcular una cantidad total' };
  const amt = p.amount_g;
  const comp = complements.reduce((t, c) => t + c.carbohydrate_g, 0);
  const loT = p.target_g_per_hour[0] != null ? p.target_g_per_hour[0] * h : null;
  const hiT = (p.target_g_per_hour[1] ?? p.achievable_g_per_hour[1]) * h;
  const perHourMax = p.servings_per_hour_exact?.[1] != null ? Math.min(p.servings_per_hour_exact[1], p.servings_per_hour[1] + 0.05) : p.servings_per_hour[1];
  const cadenceMax = Math.min(Math.floor(perHourMax * h + EPS), p.max_servings_session ?? Infinity);
  const nMax = Math.min(Math.floor((hiT - comp) / amt + EPS), cadenceMax, fuel.daily_max ?? Infinity);
  const nMin = Math.max(1, loT != null ? Math.ceil((loT - comp) / amt - EPS) : 1);
  const upTo = loT == null;
  if (nMax < nMin) {
    return { viable: false, reason: comp
      ? `con ${round(comp, 0)} g de carbohidrato de otros productos no queda una cantidad entera de porciones dentro del objetivo`
      : 'no existe una cantidad entera de porciones dentro del objetivo para esta duración' };
  }
  const totalMin = nMin * amt + comp;
  const totalMax = nMax * amt + comp;
  return {
    viable: true,
    target_type: upTo ? 'up_to' : 'range',
    // Con un máximo orientativo la evidencia no fija un mínimo: no se presenta una porción como mínimo científico
    servings_min: upTo ? null : nMin,
    servings_max: nMax,
    total_g_min: upTo ? null : round(totalMin, 0),
    total_g_max: round(totalMax, 0),
    avg_g_per_hour_min: upTo ? null : round(totalMin / h, 0),
    avg_g_per_hour_max: round(totalMax / h, 0),
    // Promedio del PROPIO producto (porciones/h) e intervalo orientativo derivados de las porciones enteras
    servings_per_hour_min: upTo ? null : round(nMin / h, 2),
    servings_per_hour_max: round(nMax / h, 2),
    // Intervalo medio de CADA estrategia (nunca un intervalo de repetición con una sola porción). El momento de cada
    // toma lo fija timing_plan (P5); estos campos se conservan por compatibilidad.
    interval_minutes_min: upTo || nMax < 2 ? null : Math.round((60 * h) / nMax),
    interval_minutes_max: upTo || nMin < 2 ? null : Math.round((60 * h) / nMin),
    complements: complements.map((c) => ({ product_id: c.product_id, product_name: c.product_name, carbohydrate_g: round(c.carbohydrate_g, 0), optional: !!c.optional })),
  };
}

/** Texto de cantidad coherente con el plan discreto (lo que realmente se consume en la sesión). */
function discreteQuantity(d) {
  if (d.servings_min == null) {
    return `hasta ${d.servings_max} porciones en la sesión (≈ hasta ${d.avg_g_per_hour_max} g/h; máximo orientativo, sin mínimo fijado por la evidencia)`;
  }
  const n = d.servings_min === d.servings_max ? `${d.servings_min}` : `${d.servings_min}–${d.servings_max}`;
  const g = d.avg_g_per_hour_min === d.avg_g_per_hour_max ? `${d.avg_g_per_hour_max}` : `${d.avg_g_per_hour_min}–${d.avg_g_per_hour_max}`;
  return `${n} porción(es) en la sesión (≈${g} g/h en promedio)`;
}

/**
 * Guarda en el plan de uso la cantidad discreta y, si hay productos opcionales, la estrategia sin ellos (que es la que
 * se muestra por defecto). Lo usan igual el principal y las alternativas, tengan rango o solo un máximo orientativo.
 */
function applyDiscrete(pair, up, comps, session) {
  const d = fuelingDiscrete(pair, comps, session);
  if (!d.viable || d.servings_max == null) return false;
  up.discrete = d;
  const optional = comps.filter((c) => c.optional);
  const d0 = optional.length ? fuelingDiscrete(pair, comps.filter((c) => !c.optional), session) : null;
  if (d0?.viable) up.discrete_without_optional = { ...d0, without: optional.map((c) => c.product_name) };
  syncQuantity(up);
  return true;
}

/** Cantidad visible (texto, porciones/h e intervalo) = plan por defecto, SIN productos opcionales. */
function syncQuantity(up) {
  const shown = up.discrete_without_optional || up.discrete;
  up.servings_per_hour_min = shown.servings_per_hour_min;
  up.servings_per_hour_max = shown.servings_per_hour_max;
  up.interval_minutes_min = shown.interval_minutes_min;
  up.interval_minutes_max = shown.interval_minutes_max;
  up.text = discreteQuantity(shown);
}

/**
 * El plan con el producto opcional solo se ofrece si tiene una estrategia temporal viable. Si se descartó, los campos de
 * consumo quedan con el plan sin el opcional y el cálculo descartado pasa a timing_plan.discarded_strategies (traza técnica).
 */
function dropDiscardedOptional(up) {
  const tp = up.timing_plan;
  if (!up.discrete_without_optional || (tp?.strategies || []).some((s) => s.includes_optional)) return;
  const discarded = up.discrete;
  const { without, ...plan } = up.discrete_without_optional;
  up.discrete = plan;
  delete up.discrete_without_optional;
  tp.discarded_strategies = (tp.discarded_strategies || []).map((s) => (s.id.startsWith('with_optional')
    ? { ...s, available: false, discarded_plan: { servings_min: discarded.servings_min, servings_max: discarded.servings_max,
      total_g_max: discarded.total_g_max, complements: discarded.complements } } : { ...s, available: false }));
  up.not_combinable_with = { product_names: without,
    note: `En esta sesión no se ofrece un plan que combine este producto con ${without.join(' ni con ')}: no hay una distribución de tomas compatible. No los combines por tu cuenta.` };
  syncQuantity(up);
}

/** La cantidad no puede anunciar más porciones de las que tienen una distribución temporal viable (P5). */
function capToFeasible(pair, up, session) {
  const strategies = (up.timing_plan?.strategies || []).filter((s) => s.servings != null);
  const h = session.durationMin / 60;
  for (const [key, withOptional] of [['discrete', !!up.discrete_without_optional], ['discrete_without_optional', false]]) {
    const d = up[key];
    const feasible = strategies.filter((s) => !!s.includes_optional === withOptional).map((s) => s.servings);
    if (!d || d.servings_min == null || !feasible.length || Math.max(...feasible) >= d.servings_max) continue;
    const n = Math.max(...feasible);
    const total = d.total_g_max - (d.servings_max - n) * pair.plan.amount_g;
    up[key] = { ...d, servings_max: n, total_g_max: round(total, 0), avg_g_per_hour_max: round(total / h, 0),
      servings_per_hour_max: round(n / h, 2), interval_minutes_min: n < 2 ? null : Math.round((60 * h) / n) };
  }
  if (up.discrete) syncQuantity(up);
}

/**
 * Selección por huecos (fase + función): 1 principal por hueco, hasta 2 alternativas (no cuentan), máximo 5
 * principales y un producto como máximo una vez por fase. Un producto que cubre varias funciones de su fase ocupa
 * todos esos huecos como UNA recomendación. La cafeína se acumula en toda la sesión (todas las porciones y fases) y
 * se limita con las bandas de los claims revisados (y P2 con tolerancia baja). Políticas operativas P1–P4. Plan
 * discreto coherente: el carbohidrato de los complementos se descuenta del principal de combustible. Nunca rellena
 * fases ni obliga a variar de producto.
 */
export function selectSlots(eligible, { session = {}, caffeineBands = [], max = MAX_RECOMMENDATIONS, maxAlternatives = MAX_ALTERNATIVES } = {}) {
  const w = session.weightKg;
  const hours = session.durationMin ? session.durationMin / 60 : 1;
  const lowTolerance = session.caffeineTolerance === 'bajo';
  const bandsFor = (timings) => {
    const own = caffeineBands.filter((b) => timings.has(b.timing));
    return own.length ? own : caffeineBands;
  };
  const coverLoFor = (timings) => {
    const b = bandsFor(timings);
    if (!b.length) return null;
    const los = b.map((x) => x.lo).filter((x) => x != null);
    return los.length ? Math.min(...los) : EPS; // "hasta X": cualquier cantidad > 0 ya está en la banda
  };
  const budgetFor = (timings) => {
    const his = bandsFor(timings).map((x) => x.hi).filter((x) => x != null);
    return his.length ? Math.max(...his) : null;
  };
  const mgkg = (mg) => (w ? mg / w : null);
  const decisions = [];
  const protein = proteinPolicy(session);
  const caffeineSlot = caffeineSlotPolicy(session);

  // Pares por producto y fase (uno por función) y candidatos por hueco
  const byProductPhase = new Map();
  for (const pair of eligible) {
    const fn = functionOf(pair.nutrient, pair.timing);
    const key = `${pair.product_id}|${pair.phase}`;
    if (!byProductPhase.has(key)) byProductPhase.set(key, new Map());
    const m = byProductPhase.get(key);
    if (!m.has(fn) || m.get(fn).score < pair.score) m.set(fn, pair);
  }
  const slots = new Map();
  for (const fns of byProductPhase.values()) {
    for (const [fn, pair] of fns) {
      const hasCaffeine = (pair.caffeine_mg_per_serving || 0) > 0;
      const caffeineFit = fn === 'caffeine' || !hasCaffeine ? 0 : (fns.has('caffeine') ? 1 : -1);
      const slotKey = `${pair.phase}|${fn}`;
      if (!slots.has(slotKey)) slots.set(slotKey, { phase: pair.phase, fn, candidates: [] });
      slots.get(slotKey).candidates.push({ fn, pair, fns, caffeineFit });
    }
  }
  for (const s of slots.values()) s.candidates.sort(compareCandidates);

  // Orden de llenado: por función; la proteína en el orden de preferencia de P1 (después antes que antes)
  const proteinRank = (phase) => { const i = protein.allowed.indexOf(phase); return i < 0 ? 99 : i; };
  const order = [...slots.values()].sort((a, b) => FUNCTIONS.indexOf(a.fn) - FUNCTIONS.indexOf(b.fn)
    || (a.fn === 'protein_support' ? proteinRank(a.phase) - proteinRank(b.phase) : 0)
    || b.candidates[0].pair.score - a.candidates[0].pair.score || PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase));

  const chosen = [];
  const filled = new Map(); // `${fase}|${función}` → recomendación
  const usedProducts = new Set(); // `${producto}|${fase}`
  const used = (pair) => usedProducts.has(`${pair.product_id}|${pair.phase}`);
  const dailyUse = new Map(); // producto → porciones ya planificadas en la sesión
  const acc = { min: 0, max: 0, timings: new Set() }; // cafeína acumulada (mg) de los principales y sus momentos
  let proteinChosen = false;

  // Carbohidrato que los principales de una fase aportan como complemento del principal de combustible
  const complementsOf = (phase, extra = null, exclude = null) => [...chosen, ...(extra ? [extra] : [])]
    .filter((r) => r.phase === phase && r !== exclude && r.role !== 'fueling' && !r.also_covers?.includes('fueling')
      && (r.carbohydrate_per_serving || 0) > 0 && r.plan.type !== 'rate')
    .map((r) => ({ product_id: r.product_id, product_name: r.product_name, carbohydrate_g: r.carbohydrate_per_serving * (r.plan.servings ?? 1), optional: !!r.optional }));
  const fuelOf = (phase) => chosen.find((r) => r.phase === phase && (r.role === 'fueling' || r.also_covers.includes('fueling')) && r.plan.type === 'rate');

  // ¿Cabe la cafeína de este candidato (todas sus porciones) en la banda de los claims y en P2?
  const fitCaffeine = (cand, base) => {
    const perServing = cand.pair.caffeine_mg_per_serving || 0;
    let plan = cand.pair.plan;
    let c = caffeineOfPlan(perServing, plan, session);
    if (!perServing) return { ok: true, plan, caffeine: c, warnings: [] };
    if (lowTolerance && base.max + c.min > LOW_TOLERANCE_CAFFEINE_MAX_MG + EPS) {
      return { ok: false, reason: `P2: con tolerancia baja la cafeína acumulada de la sesión no debe superar ${LOW_TOLERANCE_CAFFEINE_MAX_MG} mg (política conservadora)` };
    }
    const timings = new Set([...base.timings, cand.pair.timing]);
    const budgetHi = budgetFor(timings);
    if (budgetHi == null || !w) {
      return { ok: true, plan, caffeine: c, warnings: ['Sin claim revisado de cafeína aplicable (o sin peso) para acotar la cafeína acumulada.'] };
    }
    const totalMin = mgkg(base.min + c.min);
    if (totalMin > budgetHi + EPS) {
      const how = plan.type === 'rate' ? `${plan.servings_per_hour[0] ?? plan.servings_per_hour[1]} porciones/h durante ${round(hours)} h` : `${plan.servings ?? 1} porción(es)`;
      return { ok: false, reason: `con el plan necesario (${how}) la cafeína acumulada de la sesión sería ${round(totalMin, 2)} mg/kg y los claims revisados aplicables admiten como máximo ${budgetHi} mg/kg` };
    }
    const warnings = [];
    const lowCap = lowTolerance ? LOW_TOLERANCE_CAFFEINE_MAX_MG : Infinity;
    if (mgkg(base.max + c.max) > budgetHi + EPS || base.max + c.max > lowCap + EPS) {
      if (plan.type !== 'rate') return { ok: false, reason: `la cafeína acumulada superaría ${budgetHi} mg/kg` };
      const mgRoom = Math.min(budgetHi * w, lowCap) - base.max;
      const maxServings = Math.floor(mgRoom / perServing + EPS);
      if (maxServings < discreteBounds(plan, session).min) {
        return { ok: false, reason: `con las porciones enteras necesarias para el objetivo, la cafeína acumulada superaría ${budgetHi} mg/kg` };
      }
      const capped = capRatePlan(plan, maxServings / hours, cand.pair.nutrient);
      if (!capped) return { ok: false, reason: `no queda margen de cafeína dentro de ${budgetHi} mg/kg para el plan necesario` };
      plan = { ...capped, max_servings_session: maxServings };
      c = caffeineOfPlan(perServing, plan, session);
      warnings.push(`Como máximo ${plan.max_servings_session} porciones en la sesión para que la cafeína acumulada no supere el máximo aplicable.`);
    }
    return { ok: true, plan, caffeine: c, warnings };
  };

  // Validación completa de un candidato dentro del plan (cafeína, límite diario, coherencia de carbohidrato)
  const fitCandidate = (cand, { base = acc, exclude = null } = {}) => {
    const fit = fitCaffeine(cand, base);
    if (!fit.ok) return fit;
    const pair = fit.plan === cand.pair.plan ? cand.pair : { ...cand.pair, plan: fit.plan };
    if (pair.daily_max != null) {
      const prior = [...chosen].filter((r) => r !== exclude && r.product_id === pair.product_id).reduce((t, r) => t + sessionServings(r.plan, session), 0);
      if (prior + sessionServings(pair.plan, session) > pair.daily_max) {
        return { ok: false, reason: `la ficha oficial permite como máximo ${pair.daily_max} porción(es) al día (sumando todas las fases)` };
      }
    }
    if (pair.plan.type === 'rate' && (cand.fn === 'fueling')) {
      const d = fuelingDiscrete(pair, complementsOf(pair.phase, null, exclude), session);
      if (!d.viable) return { ok: false, reason: d.reason };
      const t = minimumFeasible(pair, d, session);
      if (!t.ok) return { ok: false, reason: t.reason };
    } else if (pair.phase === 'durante' && pair.plan.type !== 'rate' && (pair.plan.servings ?? 1) > 1 && session.durationMin) {
      const t = minimumFeasible(pair, { servings_min: pair.plan.servings }, session);
      if (!t.ok) return { ok: false, reason: t.reason };
    } else if ((pair.carbohydrate_per_serving || 0) > 0 && pair.plan.type !== 'rate') {
      const fuel = fuelOf(pair.phase);
      if (fuel && fuel !== exclude) {
        const d = fuelingDiscrete(fuel, complementsOf(pair.phase, { ...pair, role: cand.fn, also_covers: [] }, exclude), session);
        if (!d.viable) return { ok: false, reason: `su carbohidrato descuadraría el plan de combustible: ${d.reason}` };
      }
    }
    return { ...fit, ok: true, pair };
  };

  for (const slot of order) {
    const slotKey = `${slot.phase}|${slot.fn}`;
    if (filled.has(slotKey)) continue;
    if (slot.fn === 'protein_support') {
      if (!protein.allowed.includes(slot.phase)) { decisions.push({ slot: slotKey, reason: protein.reason || `P1: proteína no ofrecida en la fase "${slot.phase}" para esta sesión` }); continue; }
      if (proteinChosen) { decisions.push({ slot: slotKey, reason: 'P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)' }); continue; }
    }
    if (slot.fn === 'caffeine') {
      if (!caffeineSlot.allowed) { decisions.push({ slot: slotKey, reason: caffeineSlot.reason }); continue; }
      const coverLo = coverLoFor(new Set([slot.candidates[0].pair.timing]));
      if (coverLo != null && w && acc.min > 0 && mgkg(acc.min) >= coverLo - EPS) {
        decisions.push({ slot: slotKey, reason: `cafeína ya cubierta por los productos principales (${round(mgkg(acc.min), 2)} mg/kg); no se añade otro producto cafeinado` });
        continue;
      }
    }
    if (chosen.length >= max) { decisions.push({ slot: slotKey, reason: `máximo de ${max} recomendaciones principales` }); continue; }

    for (const cand of slot.candidates) {
      if (used(cand.pair)) continue;
      if (slot.fn === 'caffeine' && cand.pair.co_ingestion.includes('carbohydrate')
          && !((cand.pair.carbohydrate_per_serving || 0) > 0 || filled.has(`${slot.phase}|fueling`))) {
        cand.excluded = 'la evidencia de cafeína aplicable se refiere a su uso junto con carbohidrato en la misma fase';
        decisions.push({ slot: slotKey, product_id: cand.pair.product_id, excluded: true, reason: cand.excluded });
        continue;
      }
      const fit = fitCandidate(cand);
      if (!fit.ok) {
        cand.excluded = fit.reason;
        decisions.push({ slot: slotKey, product_id: cand.pair.product_id, excluded: true, reason: fit.reason });
        continue;
      }
      const { pair } = fit;
      // Otras funciones de la misma fase que el mismo producto también cubre con el MISMO plan de consumo
      const alsoPairs = [];
      for (const [fn, other] of cand.fns) {
        if (fn === slot.fn || filled.has(`${slot.phase}|${fn}`)) continue;
        if (fn === 'caffeine') {
          if (!caffeineSlot.allowed) continue;
          const lo = coverLoFor(new Set([slot.candidates[0].pair.timing]));
          const total = mgkg(acc.min + fit.caffeine.min);
          if (lo == null || total == null || total < lo - EPS) continue;
        }
        if (fn === 'protein_support' && (proteinChosen || !protein.allowed.includes(slot.phase))) continue;
        alsoPairs.push({ fn, pair: other });
      }
      const policyNotes = [...(pair.policy_notes || [])];
      const contextualHydration = isContextualHydration(slot.fn, pair);
      const optional = slot.fn === 'protein_support' || slot.fn === 'caffeine' || !!pair.p6 || contextualHydration;
      if (slot.fn === 'protein_support') policyNotes.push('P1: una sola toma proteica por sesión, preferentemente después del ejercicio.', PROTEIN_DIET_NOTE);
      if (contextualHydration) policyNotes.push(P8_NOTE);
      else if (optional && !pair.p6) policyNotes.push(OPTIONAL_SUPPORT_NOTE);
      const rec = {
        ...pair,
        role: slot.fn,
        also_covers: alsoPairs.map((a) => a.fn),
        also_pairs: alsoPairs.map((a) => a.pair),
        supporting: mergeBy([pair.supporting, ...alsoPairs.map((a) => a.pair.supporting)], (s) => s.claim.claim_id),
        caveats: mergeBy([pair.caveats, ...alsoPairs.map((a) => a.pair.caveats)], (c) => c.claim.claim_id),
        context: mergeBy([pair.context || [], ...alsoPairs.map((a) => a.pair.context || [])], (c) => c.claim.claim_id),
        doseRefs: mergeBy([pair.doseRefs, ...alsoPairs.map((a) => a.pair.doseRefs)], (c) => c.claim_id),
        warnings: [...(pair.warnings || []), ...fit.warnings],
        policy_notes: [...new Set(policyNotes)],
        optional,
        contextual_hydration: contextualHydration,
        caffeine: fit.caffeine,
        slotCandidate: cand,
        target: targetOf(pair),
        also_meets: alsoPairs.map((a) => targetOf(a.pair)),
      };
      chosen.push(rec);
      usedProducts.add(`${pair.product_id}|${pair.phase}`);
      dailyUse.set(pair.product_id, (dailyUse.get(pair.product_id) || 0) + sessionServings(pair.plan, session));
      filled.set(slotKey, rec);
      alsoPairs.forEach((a) => filled.set(`${slot.phase}|${a.fn}`, rec));
      if (slot.fn === 'protein_support' || rec.also_covers.includes('protein_support')) proteinChosen = true;
      acc.min += fit.caffeine.min;
      acc.max += fit.caffeine.max;
      if (fit.caffeine.max > 0) acc.timings.add(pair.timing);
      break;
    }
  }

  // Plan de uso final: tasas, plan discreto con sustituciones reales y notas obligatorias
  for (const rec of chosen) {
    rec.usage_plan = { ...usagePlanOf(rec, session, rec.caffeine), ...preparationOf(rec.role, rec) };
    rec.usage_plan.policy_notes = rec.policy_notes;
    rec.usage_plan.optional = rec.optional;
    if (rec.caffeine?.max > 0) rec.usage_plan.policy_notes = [...rec.usage_plan.policy_notes, CAFFEINE_SAFETY_NOTE];
  }
  for (const rec of chosen.filter((r) => r.plan.type === 'rate' && (r.role === 'fueling' || r.also_covers.includes('fueling')))) {
    applyDiscrete(rec, rec.usage_plan, complementsOf(rec.phase, null, rec), session);
  }
  for (const rec of chosen) {
    if (rec.final_window_minutes && session.durationMin) {
      const span = Math.min(rec.final_window_minutes, session.durationMin);
      rec.usage_plan.window = { from_minute: session.durationMin - span, to_minute: session.durationMin, minutes: span,
        basis: 'ventana orientativa al final de la sesión declarada por la ficha oficial' };
    }
  }
  for (const caf of chosen.filter((r) => r.role !== 'fueling' && !r.also_covers.includes('fueling') && (r.carbohydrate_per_serving || 0) > 0)) {
    const fuel = fuelOf(caf.phase);
    if (!fuel) continue;
    const cho = caf.carbohydrate_per_serving * (caf.plan.servings ?? 1);
    caf.usage_plan.replaces = { product_id: fuel.product_id, product_name: fuel.product_name,
      servings: round(cho / fuel.plan.amount_g), carbohydrate_g: round(cho, 0) };
    fuel.usage_plan.includes = [...(fuel.usage_plan.includes || []),
      { product_id: caf.product_id, product_name: caf.product_name, carbohydrate_g: round(cho, 0), replaces_servings: round(cho / fuel.plan.amount_g) }];
  }

  // Plan temporal estructurado: primero los combustibles (sus estrategias con opcional ubican a los complementos)
  const isFuel = (r) => r.plan.type === 'rate' && (r.role === 'fueling' || r.also_covers.includes('fueling'));
  for (const rec of [...chosen.filter(isFuel), ...chosen.filter((r) => !isFuel(r))]) {
    rec.usage_plan.timing_plan = buildTimingPlan(rec, session, { chosen });
    const tp = rec.usage_plan.timing_plan;
    if (isFuel(rec)) {
      dropDiscardedOptional(rec.usage_plan);
      capToFeasible(rec, rec.usage_plan, session);
    }
    rec.plan = { ...rec.plan, quantity: rec.usage_plan.text, interval_minutes: tp.interval_minutes ?? null };
  }

  // Alternativas: mismo hueco, en lugar de (no además), reevaluadas dentro del plan completo
  for (const rec of chosen) {
    const slot = slots.get(`${rec.phase}|${rec.role}`);
    const base = { min: acc.min - rec.caffeine.min, max: acc.max - rec.caffeine.max, timings: acc.timings };
    rec.alternatives = [];
    for (const cand of slot.candidates) {
      if (rec.alternatives.length >= maxAlternatives) break;
      if (cand === rec.slotCandidate || used(cand.pair) || cand.excluded) continue;
      const fit = fitCandidate(cand, { base, exclude: rec });
      if (!fit.ok) continue;
      const lost = rec.also_covers.filter((fn) => !cand.fns.has(fn));
      const alt = {
        product_id: cand.pair.product_id,
        product_name: cand.pair.product_name,
        cadence_status: cand.pair.status,
        usage_plan: { ...usagePlanOf(fit.pair, session, fit.caffeine), ...preparationOf(rec.role, fit.pair) },
        reason: lossReason(rec.slotCandidate, cand),
        ...(lost.length ? { coverage_loss: lost } : {}),
      };
      if (fit.pair.plan.type === 'rate' && rec.role === 'fueling') {
        applyDiscrete(fit.pair, alt.usage_plan, complementsOf(rec.phase, null, rec), session);
      }
      alt.usage_plan.timing_plan = buildTimingPlan({ ...fit.pair, optional: rec.optional, contextual_hydration: isContextualHydration(rec.role, fit.pair),
        usage_plan: alt.usage_plan }, session, { chosen, alternative: true });
      dropDiscardedOptional(alt.usage_plan);
      if (alt.usage_plan.discrete) capToFeasible(fit.pair, alt.usage_plan, session);
      rec.alternatives.push(alt);
    }
  }

  const selected = chosen.sort((a, b) => PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase)
    || FUNCTIONS.indexOf(a.role) - FUNCTIONS.indexOf(b.role));
  const caffeine = acc.max > 0
    ? { mg_min: round(acc.min, 0), mg_max: round(acc.max, 0), mg_per_kg_min: w ? round(acc.min / w, 2) : null,
      mg_per_kg_max: w ? round(acc.max / w, 2) : null,
      band: budgetFor(acc.timings) != null ? { min: coverLoFor(acc.timings) > EPS ? coverLoFor(acc.timings) : null, max: budgetFor(acc.timings), unit: 'mg/kg' } : null,
      safety_note: CAFFEINE_SAFETY_NOTE }
    : null;
  return { selected, decisions, caffeine, policy_version: POLICY_VERSION };
}

/** Compatibilidad: solo las recomendaciones principales de selectSlots. */
export function selectRecommendations(eligible, opts = {}) {
  return selectSlots(eligible, opts).selected;
}

// ------------------------------------------------------------------ Carga de datos (solo lectura)
export async function loadEligibilityInputs(productIds, { client = pool } = {}) {
  const ids = [...new Set(productIds.map(Number))];
  const q = async (sql, params) => (await client.query(sql, params)).rows;

  const products = await q(
    `SELECT p.product_id, p.name, p.type_id, pt.name AS type_name, r.roles, r.nutrients, r.classification_version,
            (SELECT string_agg(DISTINCT lower(pa.name), ',') FROM product_attributes_mapping pam
               JOIN product_attributes pa ON pa.attribute_id = pam.attribute_id WHERE pam.product_id = p.product_id) AS attributes,
            (SELECT MAX(pn.caffeine_mg)::float FROM product_nutrition pn WHERE pn.product_id = p.product_id) AS nutrition_caffeine_mg
       FROM products p JOIN product_types pt USING (type_id)
       LEFT JOIN product_type_functional_roles r USING (type_id)
      WHERE p.product_id = ANY($1::int[]) AND p.is_active`, [ids]);
  const ingredients = await q(
    `SELECT pi.product_id, i.ingredient_id, i.code, i.category, pi.amount::float AS amount, pi.unit, pi.basis, pi.serving_description
       FROM product_ingredients pi JOIN ingredients i USING (ingredient_id)
      WHERE pi.product_id = ANY($1::int[]) AND i.is_active`, [ids]);
  const formulations = await q(
    `SELECT pf.product_id, pf.formulation_id, f.code FROM product_formulations pf JOIN formulations f USING (formulation_id)
      WHERE pf.product_id = ANY($1::int[])`, [ids]);
  const instructions = await q(
    `SELECT c.claim_id, c.claim_key, c.source_id, c.product_id, c.timing_context, c.timing_details, c.frequency, c.dose_value::float AS dose_value,
            c.dose_value_max::float AS dose_value_max, c.dose_unit, c.conditions, c.result_summary, s.source_key, s.title, s.url
       FROM evidence_claims c JOIN evidence_sources s USING (source_id)
      WHERE s.source_category = 'manufacturer_specification' AND s.review_status = 'reviewed' AND c.review_status = 'reviewed'
        AND c.claim_type = 'usage_instruction' AND c.product_id = ANY($1::int[])`, [ids]);
  const roleRows = await q('SELECT role, nutrient, timings FROM functional_role_nutrients');

  const ingredientIds = [...new Set(ingredients.map((i) => i.ingredient_id))];
  const formulationIds = [...new Set(formulations.map((f) => f.formulation_id))];
  const claims = await q(
    `SELECT c.claim_id, c.source_id, c.claim_key, c.claim_type, c.ingredient_id, c.formulation_id, c.product_id,
            c.timing_context, c.timing_evidence_strength, c.effect_direction, c.statistical_significance, c.outcome,
            c.result_summary, c.population, c.sex, c.training_status, c.sport, c.exercise_context, c.conditions, c.dose_text,
            c.dose_value::float AS dose_value, c.dose_value_max::float AS dose_value_max, c.dose_unit, c.frequency,
            c.exercise_duration_min_minutes, c.exercise_duration_max_minutes, c.evidence_strength, c.limitations,
            c.comparator, c.outcome_domain,
            s.source_key, s.title AS source_title, s.year AS source_year, s.source_type, s.source_category,
            s.evidence_level AS source_evidence_level, s.doi, s.pmid, s.url,
            i.code AS ingredient_code, i.category AS ingredient_category, f.code AS formulation_code,
            COALESCE((SELECT array_agg(DISTINCT t.timing) FROM v_claim_timing_support t
                       WHERE t.claim_id = c.claim_id AND t.can_justify_timing), '{}') AS justified_timings,
            COALESCE((SELECT array_agg(cc.chunk_id ORDER BY cc.chunk_id) FROM evidence_claim_chunks cc
                       WHERE cc.claim_id = c.claim_id), '{}') AS chunk_ids
       FROM evidence_claims c JOIN evidence_sources s USING (source_id)
       LEFT JOIN ingredients i ON i.ingredient_id = c.ingredient_id
       LEFT JOIN formulations f ON f.formulation_id = c.formulation_id
      WHERE c.review_status = 'reviewed' AND s.review_status = 'reviewed'
        AND s.source_category <> 'manufacturer_specification'
        AND (c.ingredient_id = ANY($1::int[]) OR c.formulation_id = ANY($2::int[]))`, [ingredientIds, formulationIds]);

  const roleMatrix = {};
  for (const r of roleRows) (roleMatrix[r.role] ||= {})[r.nutrient] = r.timings;

  for (const p of products) {
    p.ingredients = ingredients.filter((i) => i.product_id === p.product_id);
    p.formulation_ids = formulations.filter((f) => f.product_id === p.product_id).map((f) => f.formulation_id);
    p.formulation_codes = formulations.filter((f) => f.product_id === p.product_id).map((f) => f.code);
    p.instructions = instructions.filter((i) => i.product_id === p.product_id);
  }
  return { products, claims, roleMatrix, ingredientIds, formulationIds };
}
