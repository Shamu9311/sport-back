// services/recommendationPolicy.js — Políticas OPERATIVAS del recomendador Evidence RAG.
//
// Estas reglas NO son conclusiones de las fuentes científicas: son decisiones de diseño del sistema, conservadoras y
// documentadas, que deciden cuándo merece la pena ofrecer un apoyo nutricional que la evidencia permite pero no exige.
// Cada recomendación guarda las políticas que la afectaron (usage_plan.policy_notes) y la UI las muestra aparte de la
// evidencia. Los umbrales que se usan aquí se toman, cuando existe, del propio corpus revisado (y se indica de cuál).
export const POLICY_VERSION = 'p-2026-11-24';

const PERFORMANCE_GOALS = ['mejor rendimiento', 'resistencia'];
const PROTEIN_GOALS = ['ganar musculo', 'recuperacion'];
const MODERATE_OR_MORE = ['moderate', 'high', 'very_high'];
const HIGH_OR_MORE = ['high', 'very_high'];

/**
 * Duración (min) a partir de la cual la sesión NO se considera corta para un apoyo proteico tras ejercicio de
 * resistencia aeróbica. Se reutiliza el umbral mínimo de duración que el corpus revisado usa para la nutrición
 * intra-sesión (claims AIS/Kerksick de carbohidrato: min_exercise_minutes = 60). Heurística, no umbral científico.
 */
export const NOT_SHORT_SESSION_MINUTES = 60;

/**
 * "Ejercicio prolongado" para instrucciones del fabricante que exigen las fases finales de un ejercicio prolongado
 * (requires: late_phase_prolonged). El fabricante no declara una duración mínima; se adopta de forma conservadora el
 * límite del corpus revisado para ejercicio prolongado: AIS "> 2.5 h" (claims ais-*-carb-ultra, min_exclusive).
 */
export const PROLONGED_EXERCISE_MINUTES = 150;

/** Tolerancia baja a la cafeína: tope por porción Y por sesión. Política conservadora, no umbral científico. */
export const LOW_TOLERANCE_CAFFEINE_MAX_MG = 50;

export const CAFFEINE_SAFETY_NOTE =
  'Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.';
export const OPTIONAL_SUPPORT_NOTE =
  'Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.';
export const PROTEIN_DIET_NOTE =
  'La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos.';

/**
 * P1 — Proteína: como máximo UNA toma por sesión, preferentemente después. Nunca tras una sesión corta o ligera de
 * resistencia aeróbica salvo que el objetivo del usuario sea muscular o de recuperación. "Antes" solo en sesiones
 * de fuerza/intermitentes (o con objetivo muscular) y únicamente si no hay opción viable después.
 * @returns {{ allowed: string[], reason: string|null }} fases permitidas, en orden de preferencia
 */
export function proteinPolicy(session) {
  const goal = session.goal || '';
  const strengthLike = ['strength', 'intermittent'].includes(session.exerciseType);
  const goalProtein = PROTEIN_GOALS.includes(goal);
  if (strengthLike || goalProtein) {
    if (!MODERATE_OR_MORE.includes(session.intensity) && !goalProtein) {
      return { allowed: [], reason: 'P1: sesión de intensidad baja sin objetivo muscular o de recuperación' };
    }
    return { allowed: ['despues', 'antes'], reason: null };
  }
  // Resistencia aeróbica (o tipo desconocido): solo después de una sesión ni corta ni ligera
  const long = (session.durationMin ?? 0) >= NOT_SHORT_SESSION_MINUTES;
  if (long && HIGH_OR_MORE.includes(session.intensity)) return { allowed: ['despues'], reason: null };
  if ((session.durationMin ?? 0) > PROLONGED_EXERCISE_MINUTES && MODERATE_OR_MORE.includes(session.intensity)) {
    return { allowed: ['despues'], reason: null };
  }
  return { allowed: [], reason: `P1: sesión corta (< ${NOT_SHORT_SESSION_MINUTES} min) o ligera sin objetivo muscular: no se ofrece proteína` };
}

/** P2/P3 — ¿Se puede LLENAR el hueco de cafeína? (la cafeína incidental de otros productos se cuenta igualmente) */
export function caffeineSlotPolicy(session) {
  if (['no', 'bajo'].includes(session.caffeineTolerance)) {
    return { allowed: false, reason: 'P2: tolerancia a la cafeína baja o nula: no se recomienda ningún producto por su cafeína' };
  }
  if (!PERFORMANCE_GOALS.includes(session.goal || '')) {
    return { allowed: false, reason: 'P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia' };
  }
  if (!MODERATE_OR_MORE.includes(session.intensity)) {
    return { allowed: false, reason: 'P3: la cafeína no se ofrece en sesiones de intensidad baja' };
  }
  return { allowed: true, reason: null };
}

/** P4 — condiciones necesarias declaradas por una fuente (conditions.requires). null = no evaluable con los datos. */
export function evaluateRequirement(key, session) {
  if (key === 'late_phase_prolonged') {
    if (session.durationMin == null) return { ok: false, reason: 'duración desconocida (fases finales de ejercicio prolongado)' };
    return session.durationMin > PROLONGED_EXERCISE_MINUTES
      ? { ok: true, policy: `P4: "ejercicio prolongado" se interpreta como > ${PROLONGED_EXERCISE_MINUTES} min (límite AIS de ejercicio prolongado); el fabricante no fija una duración` }
      : { ok: false, reason: `P4: solo en las fases finales de ejercicio prolongado (> ${PROLONGED_EXERCISE_MINUTES} min)` };
  }
  if (key === 'short_recovery_window') {
    return { ok: false, reason: 'requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra' };
  }
  return { ok: false, reason: `condición necesaria no evaluable (${key})` };
}
