// services/recommendationPolicy.js — Políticas OPERATIVAS del recomendador Evidence RAG.
//
// Estas reglas NO son conclusiones de las fuentes científicas: son decisiones de diseño del sistema, conservadoras y
// documentadas, que deciden cuándo merece la pena ofrecer un apoyo nutricional que la evidencia permite pero no exige.
// Cada recomendación guarda las políticas que la afectaron (usage_plan.policy_notes) y la UI las muestra aparte de la
// evidencia. Los umbrales que se usan aquí se toman, cuando existe, del propio corpus revisado (y se indica de cuál).
//
// Versiones: p-2026-12-11 (P1–P7) · p-2026-12-29 (P8 hidratación contextual opcional; motivos de P1/P3 separados por causa).
// Se guarda en usage_plan.policy_version. Una recomendación sin ese campo es anterior a p-2026-12-29.
export const POLICY_VERSION = 'p-2026-12-29';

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
    if (session.intensity == null && !goalProtein) return { allowed: [], reason: 'P1: intensidad de la sesión desconocida: no se ofrece proteína' };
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
  const why = session.durationMin == null ? 'duración de la sesión desconocida'
    : session.intensity == null ? 'intensidad de la sesión desconocida'
    : !long ? `sesión corta (< ${NOT_SHORT_SESSION_MINUTES} min)`
    : session.intensity === 'low' ? 'sesión de intensidad baja'
    : `sesión de intensidad media de hasta ${PROLONGED_EXERCISE_MINUTES} min`;
  return { allowed: [], reason: `P1: ${why}, sin objetivo muscular o de recuperación: no se ofrece proteína` };
}

/** P2/P3 — ¿Se puede LLENAR el hueco de cafeína? (la cafeína incidental de otros productos se cuenta igualmente) */
export function caffeineSlotPolicy(session) {
  if (['no', 'bajo'].includes(session.caffeineTolerance)) {
    return { allowed: false, reason: 'P2: tolerancia a la cafeína baja o nula: no se recomienda ningún producto por su cafeína' };
  }
  if (!PERFORMANCE_GOALS.includes(session.goal || '')) {
    return { allowed: false, reason: 'P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia' };
  }
  if (session.intensity == null) {
    return { allowed: false, reason: 'P3: intensidad de la sesión desconocida: no se ofrece cafeína' };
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

// ------------------------------------------------------------------ Timing (políticas P5–P7, versión p-2026-12-11)
/**
 * P5 — Distribución temporal de tomas "durante". La evidencia revisada fija CUÁNTO (g/h, porciones en la sesión), no
 * el minuto de cada toma. El sistema reparte N tomas en el centro de N tramos iguales: t_k = D·(2k−1)/(2N), con
 * redondeo a 5 min solo si el resultado sigue siendo válido (si no, al minuto; si tampoco, no hay distribución viable).
 * Ni la fórmula, ni el redondeo, ni el margen final son conclusiones científicas ni instrucciones del fabricante.
 */
export const P5_ROUND_MINUTES = 5;
/** Margen operativo antes del final de la sesión: ninguna toma "durante" se programa en los últimos 10 min. */
export const P5_END_MARGIN_MINUTES = 10;
/** Semiancho máximo de la ventana orientativa de cada toma discreta. */
export const P5_MAX_HALF_WINDOW_MINUTES = 15;
export const P5_NOTE =
  'P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto.';

/**
 * P6 — Solapamiento AIS en sesiones de 45–75 min de alta intensidad sostenida. AIS indica "pequeñas cantidades o
 * enjuague bucal" (claims ais-*-carb-45-75-small, sin dosis) y, para 1–2,5 h de resistencia, 30–60 g/h sin condición
 * de intensidad. Si la sesión cumple el contexto 45–75 min de alta intensidad:
 *   - los rangos generales de carbohidrato "durante" SIN condición explícita de intensidad no se usan para fijar una
 *     porción comercial (40 g no equivalen a "pequeñas cantidades");
 *   - solo un claim cuantitativo independiente que exija explícitamente alta intensidad y aplique a la sesión
 *     (p. ej. Kerksick 2017, > 60 min) puede respaldar una opción comercial, que es OPCIONAL y sin recordatorios.
 * Resolución operativa del solapamiento entre guías, no una prohibición científica de los geles en sesiones cortas.
 */
export const P6_NOTE =
  'P6: en sesiones de 45–75 min de alta intensidad, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; una porción completa del producto es opcional, no necesaria, y no genera recordatorios.';
export const P6_OMITTED_REASON =
  'P6: para sesiones de 45–75 min de alta intensidad sostenida, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; no hay respaldo cuantitativo independiente para recomendar una porción completa de un producto';
/** Nota de la sesión cuando P6 deja la sesión sin combustible aunque haya recomendaciones de otras funciones. */
export const P6_SESSION_NOTE =
  'No te recomendamos un gel ni otra porción de carbohidrato para esta sesión: en esfuerzos de 45–75 min de alta intensidad, AIS orienta a pequeñas cantidades de carbohidrato o a enjuagarte la boca con él, y no hay respaldo cuantitativo para una porción completa.';
export const P6_REJECT_REASON =
  'P6: rango general sin condición de intensidad; en el contexto AIS de 45–75 min de alta intensidad no fija una porción comercial';

/**
 * P7 — Referencias y recordatorios antes/después. "Antes" se refiere al inicio de la sesión y "después" a su final
 * (inicio + duración). Ventanas y avisos por defecto del sistema, no conclusiones científicas: la evidencia revisada no
 * fija un minuto (no existe una "ventana anabólica" obligatoria). Prevalece una instrucción oficial verificada más
 * específica cuando exista.
 */
export const P7_PRE_WINDOW = { from_minute: -60, to_minute: -15 };
export const P7_PRE_REMINDER_MINUTES = 30;
export const P7_POST_WINDOW = { from_minute: 0, to_minute: 120 };
export const P7_POST_REMINDER_MINUTES = 30;
export const P7_PRE_NOTE =
  'P7: antes del entrenamiento, orientativamente en la hora previa; el aviso 30 min antes es un criterio del sistema, no un minuto de la evidencia.';
export const P7_POST_NOTE =
  'P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.';
/** Recordatorios: solo de la estrategia por defecto de recomendaciones NO opcionales (nunca alternativas ni opcionales). */
export const OPTIONAL_NO_REMINDER_NOTE =
  'Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción.';

/**
 * P8 — Hidratación contextual. Un producto de hidratación con respaldo contextual y cadencia no verificada es un apoyo
 * OPCIONAL: máximo una porción, sin recordatorios y sin repartirla por la sesión (P5 no se aplica). El consumo es
 * flexible durante el ejercicio, sin plazo para terminar la porción. Decisión operativa conservadora del sistema, no un
 * claim científico: no cambia la elegibilidad, el sodio ni la concentración, y no calcula ml/h ni pérdidas de sodio.
 * No se aplica a bebidas de carbohidrato con plan cuantitativo y cadencia verificada.
 */
export function isContextualHydration(fn, pair) {
  return fn === 'hydration' && pair?.tier === 'contextual' && pair?.status === 'cadence_unverified';
}
export const P8_NOTE =
  'P8: apoyo de hidratación opcional; la evidencia lo respalda según el ambiente o la sudoración, no como una necesidad demostrada para ti. La app no mide tus pérdidas de sudor.';
export const P8_TIMING_NOTE =
  'P8: consumo flexible durante el ejercicio, sin horario ni plazo para terminar la porción. Ni la evidencia ni la ficha oficial revisadas fijan una pauta.';
export const preparationNote = (ml) =>
  `Los ${ml} ml corresponden al volumen de preparación de una porción de este producto y no representan tus necesidades totales de hidratación durante el entrenamiento.`;
export const HYDRATION_NEEDS_NOTE =
  'El volumen que necesitas depende de tus pérdidas individuales de sudor, el ambiente, la duración y tu tolerancia.';
