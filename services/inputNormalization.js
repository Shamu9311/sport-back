// services/inputNormalization.js — ÚNICA fuente de verdad para normalizar los datos de entrenamiento y de perfil.
//
// La app envía etiquetas ('alta', 'soleado'), la BD guarda valores canónicos ('alto', 'calido') y el motor de
// elegibilidad usa categorías internas ('high', 'heat'). Controladores, modelos y motor usan ESTE módulo: no debe haber
// otro mapa de equivalencias. Reglas:
//   - Idempotente: normalizar un valor canónico devuelve el mismo valor.
//   - Ignora mayúsculas, tildes, guiones bajos y espacios sobrantes.
//   - Distingue 'missing' (no se informó) de 'unknown' (se informó un valor que no existe). Un valor desconocido NUNCA se
//     convierte en silencio en otro valor.
// Las equivalencias de clima son las que ya usaba la app (no son una reinterpretación científica).

/** Clave de comparación: minúsculas, sin tildes y con espacios simples ("  Muy  ALTA " → "muy alta"). */
export function normalizeKey(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[_\s]+/g, ' ').trim();
}

/** Valor canónico (el que guarda la BD) → etiquetas equivalentes aceptadas. */
export const FIELD_VALUES = {
  intensity: { bajo: ['baja'], medio: ['media'], alto: ['alta'], 'muy alto': ['muy alta'] },
  weather: { frio: [], fresco: [], moderado: ['nublado'], calido: ['soleado'], caliente: ['caluroso'], humedo: ['lluvia'] },
  type: { cardio: [], fuerza: [], hiit: [], resistencia: [], mixed: ['mixto'], otro: [] },
  sport_type: {
    '10K': [], '15K': [], 'media marathon': ['media maraton'], marathon: ['maraton'], trail: [], Triathlon: ['triatlon'],
    'ciclismo de ruta': [], 'ciclismo de montaña': [], natacion: [],
  },
  gender: { hombre: ['m', 'male', 'masculino'], mujer: ['f', 'female', 'femenino'], otro: ['other'], 'prefiero no decir': [] },
  activity_level: { sedentario: ['sedentary'], moderado: ['moderate'], activo: ['active'], 'muy activo': ['very active'] },
  training_frequency: { '1-2': [], '3-4': [], '5+': [], ocasional: ['ocacional'] },
  primary_goal: {
    'mejor rendimiento': ['performance'], 'perder peso': ['weight loss'], 'ganar musculo': ['muscle gain'],
    resistencia: [], recuperacion: [], 'por salud': ['general health'],
  },
  sweat_level: { bajo: ['baja', 'low'], medio: ['media', 'medium'], alto: ['alta', 'high'] },
  caffeine_tolerance: { no: ['none'], bajo: ['baja', 'low'], medio: ['media', 'medium'], alto: ['alta', 'high'] },
  dietary_restrictions: {
    no: ['none', 'ninguna'], vegetariano: ['vegetarian'], vegano: ['vegan'], 'libre de gluten': ['gluten free'],
    'libre de lactosa': ['lactose free'], 'libre de frutos secos': ['nut free'],
  },
};

/** Categorías internas del motor de elegibilidad por valor canónico. */
export const ENGINE_VALUES = {
  intensity: { bajo: 'low', medio: 'moderate', alto: 'high', 'muy alto': 'very_high' },
  weather: { calido: 'heat', caliente: 'heat', humedo: 'humid', frio: 'cold', fresco: 'temperate', moderado: 'temperate' },
  sweat_level: { bajo: 'low', medio: 'moderate', alto: 'high' },
  type: { fuerza: 'strength', hiit: 'intermittent', cardio: 'endurance', resistencia: 'endurance' }, // mixed/otro: según la modalidad
  gender: { hombre: 'male', mujer: 'female' },
};

const FIELD_LABEL = {
  intensity: 'Intensidad', weather: 'Clima', type: 'Tipo de entrenamiento', sport_type: 'Modalidad deportiva', duration_min: 'Duración',
  gender: 'Género', activity_level: 'Nivel de actividad', training_frequency: 'Frecuencia semanal', primary_goal: 'Objetivo',
  sweat_level: 'Sudoración', caffeine_tolerance: 'Tolerancia a la cafeína', dietary_restrictions: 'Restricción dietética',
};

const LOOKUP = Object.fromEntries(Object.entries(FIELD_VALUES).map(([field, values]) => [field,
  new Map(Object.entries(values).flatMap(([canonical, aliases]) => [canonical, ...aliases].map((x) => [normalizeKey(x), canonical])))]));

const isMissing = (value) => value === undefined || value === null || String(value).trim() === '';

/** Error controlado de entrada: los controladores lo devuelven como 400. */
export class InvalidInputError extends Error {
  constructor(field, value) {
    const allowed = FIELD_VALUES[field] ? ` Valores admitidos: ${Object.keys(FIELD_VALUES[field]).join(', ')}.` : '';
    super(`${FIELD_LABEL[field] || field}: ${isMissing(value) ? 'dato obligatorio' : 'valor no válido'}.${allowed}`);
    this.name = 'InvalidInputError';
    this.statusCode = 400;
    this.field = field;
  }
}

/** @returns {{ status: 'ok'|'missing'|'unknown', value: string|null }} */
export function normalizeField(field, value) {
  if (isMissing(value)) return { status: 'missing', value: null };
  const canonical = LOOKUP[field].get(normalizeKey(value));
  return canonical === undefined ? { status: 'unknown', value: null } : { status: 'ok', value: canonical };
}

/** Valor canónico; `fallback` SOLO si no se informó. Un valor desconocido lanza InvalidInputError. */
export function canonicalOrThrow(field, value, fallback = null) {
  const r = normalizeField(field, value);
  if (r.status === 'unknown') throw new InvalidInputError(field, value);
  return r.status === 'missing' ? fallback : r.value;
}

/** Duración en minutos enteros (1–1440). Acepta número o texto numérico; nunca interpreta "60abc" como 60. */
export function normalizeDuration(value) {
  if (isMissing(value)) return { status: 'missing', value: null };
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 1440 ? { status: 'ok', value: n } : { status: 'unknown', value: null };
}

/** Número positivo ("78", "78.00", "78,5"); null si falta o no es válido. */
export function positiveNumber(value) {
  if (isMissing(value)) return null;
  const n = Number(String(value).trim().replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * Datos de entrenamiento recibidos en crudo (cualquier vocabulario) → valores canónicos para el recomendador.
 * Lanza InvalidInputError ante un valor desconocido; un dato no informado queda en null (el motor lo trata como desconocido,
 * nunca como intensidad baja).
 */
export function normalizeTrainingData(raw = {}) {
  const duration = raw.durationMin ?? raw.duration_min ?? raw.duration;
  const d = normalizeDuration(duration);
  if (d.status === 'unknown') throw new InvalidInputError('duration_min', duration);
  return {
    type: canonicalOrThrow('type', raw.type),
    intensity: canonicalOrThrow('intensity', raw.intensity),
    durationMin: d.value,
    weather: canonicalOrThrow('weather', raw.weather),
    sport_type: canonicalOrThrow('sport_type', raw.sport_type),
    notes: raw.notes ?? null,
  };
}

/** Sesión GUARDADA → datos de entrenamiento. Crear y editar usan esta misma función. */
export function trainingDataFromSession(session) {
  return {
    type: session.type ?? null,
    intensity: session.intensity ?? null,
    durationMin: session.duration_min ?? null,
    weather: session.weather ?? null,
    sport_type: session.sport_type ?? null,
    notes: session.notes ?? null,
  };
}

/** ¿Los datos que influyen en las recomendaciones son los mismos? (las notas no influyen: no provocan regeneración) */
export function sameTrainingInputs(a, b) {
  const [x, y] = [normalizeTrainingData(a), normalizeTrainingData(b)];
  return ['type', 'intensity', 'durationMin', 'weather', 'sport_type'].every((k) => (x[k] ?? null) === (y[k] ?? null));
}

export const PROFILE_FIELDS = ['gender', 'activity_level', 'training_frequency', 'primary_goal', 'sweat_level', 'caffeine_tolerance'];

/** La BD admite UNA restricción: con varias se rechaza en lugar de descartar alguna en silencio. */
export function normalizeDietaryRestriction(value) {
  const list = (Array.isArray(value) ? value : String(value ?? '').split(',')).filter((x) => !isMissing(x));
  const canonical = [...new Set(list.map((x) => canonicalOrThrow('dietary_restrictions', x)))].filter((x) => x !== 'no');
  if (canonical.length > 1) {
    const err = new InvalidInputError('dietary_restrictions', value);
    err.message = 'Solo se admite una restricción dietética.';
    throw err;
  }
  return canonical[0] ?? 'no';
}

/** Campos categóricos del perfil en su valor canónico. No informado → null (género: 'otro'); desconocido → error. */
export function normalizeProfileInput(profile = {}) {
  const out = {};
  for (const field of PROFILE_FIELDS) out[field] = canonicalOrThrow(field, profile[field], field === 'gender' ? 'otro' : null);
  out.dietary_restrictions = normalizeDietaryRestriction(profile.dietary_restrictions);
  return out;
}
