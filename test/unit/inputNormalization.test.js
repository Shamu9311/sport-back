// Fuente única de normalización: vocabulario de la app ↔ BD ↔ motor. Sin base de datos.
import { describe, it, expect } from 'vitest';
import {
  FIELD_VALUES, ENGINE_VALUES, InvalidInputError, normalizeField, canonicalOrThrow, normalizeDuration, positiveNumber,
  normalizeTrainingData, normalizeProfileInput, normalizeDietaryRestriction, trainingDataFromSession,
} from '../../services/inputNormalization.js';
import { normalizeSession } from '../../services/evidenceEligibilityService.js';
import TrainingSession from '../../models/trainingSessionModel.js';

// Opciones reales de AddTrainingModal.tsx → valor guardado (equivalencias que ya existían)
const FORM = {
  intensity: { baja: 'bajo', media: 'medio', alta: 'alto', 'muy alta': 'muy alto' },
  weather: { soleado: 'calido', nublado: 'moderado', lluvia: 'humedo', fresco: 'fresco', caluroso: 'caliente', 'húmedo': 'humedo' },
  type: { cardio: 'cardio', fuerza: 'fuerza', hiit: 'hiit', resistencia: 'resistencia', mixed: 'mixed', otro: 'otro' },
  sport_type: { '10K': '10K', '15K': '15K', 'media marathon': 'media marathon', marathon: 'marathon', trail: 'trail', Triathlon: 'Triathlon',
    'ciclismo de ruta': 'ciclismo de ruta', 'ciclismo de montaña': 'ciclismo de montaña', natacion: 'natacion' },
};

describe('Normalización centralizada', () => {
  it.each(Object.entries(FORM))('%s: todas las opciones del formulario y su valor guardado', (field, options) => {
    for (const [ui, db] of Object.entries(options)) expect(normalizeField(field, ui)).toEqual({ status: 'ok', value: db });
  });

  it('es idempotente para todos los campos, valores canónicos y etiquetas equivalentes', () => {
    for (const [field, values] of Object.entries(FIELD_VALUES)) {
      for (const [canonical, aliases] of Object.entries(values)) {
        for (const x of [canonical, ...aliases]) {
          const once = canonicalOrThrow(field, x);
          expect(once).toBe(canonical);
          expect(canonicalOrThrow(field, once)).toBe(once);
        }
      }
    }
  });

  it('tolera mayúsculas, espacios y tildes', () => {
    expect(canonicalOrThrow('intensity', '  MUY   Alta ')).toBe('muy alto');
    expect(canonicalOrThrow('weather', 'HUMEDO')).toBe('humedo');
    expect(canonicalOrThrow('weather', 'cálido')).toBe('calido');
    expect(canonicalOrThrow('sport_type', 'Ciclismo de montana')).toBe('ciclismo de montaña');
    expect(canonicalOrThrow('sport_type', 'triathlon')).toBe('Triathlon');
  });

  it('distingue no informado de desconocido y nunca lo convierte en otro valor', () => {
    expect(normalizeField('intensity', '')).toEqual({ status: 'missing', value: null });
    expect(normalizeField('intensity', 'extrema')).toEqual({ status: 'unknown', value: null });
    expect(() => canonicalOrThrow('weather', 'templado', 'moderado')).toThrow(InvalidInputError);
    expect(TrainingSession.mapIntensity(undefined)).toBe('medio');
    expect(() => TrainingSession.mapIntensity('extrema')).toThrow(/Intensidad: valor no válido/);
    expect(() => TrainingSession.mapWeather('tormenta')).toThrow(/Clima: valor no válido/);
  });

  it('cada valor guardado de intensidad, clima y sudoración tiene categoría en el motor', () => {
    for (const field of ['intensity', 'weather', 'sweat_level']) {
      expect(Object.keys(ENGINE_VALUES[field]).sort()).toEqual(Object.keys(FIELD_VALUES[field]).sort());
    }
  });

  it('el motor recibe el mismo contexto con el vocabulario de la app y con el de la BD', () => {
    const profile = { weight: '78.00', primary_goal: 'mejor rendimiento', sweat_level: 'alto', caffeine_tolerance: 'medio' };
    for (const [ui, db] of Object.entries(FORM.intensity)) {
      for (const [uw, dw] of Object.entries(FORM.weather)) {
        const a = normalizeSession({ durationMin: 60, intensity: ui, weather: uw, type: 'cardio', sport_type: 'trail' }, profile);
        expect(a).toEqual(normalizeSession({ durationMin: 60, intensity: db, weather: dw, type: 'cardio', sport_type: 'trail' }, profile));
        expect(a.intensity).not.toBeNull();
        expect(a.environment).not.toBeNull();
      }
    }
    expect(normalizeSession({ durationMin: 60 }, {}).intensity).toBeNull(); // desconocida, no "low"
    expect(() => normalizeSession({ durationMin: 60, intensity: 'extrema' }, {})).toThrow(InvalidInputError);
  });

  it('duración y peso: sin interpretaciones parciales', () => {
    expect(normalizeDuration('90')).toEqual({ status: 'ok', value: 90 });
    for (const x of ['60abc', 0, -5, 1441, 45.5]) expect(normalizeDuration(x).status).toBe('unknown');
    expect(positiveNumber('78,5')).toBe(78.5);
    expect(positiveNumber('0')).toBeNull();
  });

  it('datos de entrenamiento en crudo y sesión guardada producen lo mismo', () => {
    const raw = normalizeTrainingData({ type: 'Cardio', intensity: 'alta', durationMin: '60', weather: 'soleado', sport_type: 'trail' });
    expect(raw).toEqual(trainingDataFromSession({ type: 'cardio', intensity: 'alto', duration_min: 60, weather: 'calido', sport_type: 'trail', notes: null }));
    expect(normalizeTrainingData(raw)).toEqual(raw);
    expect(() => normalizeTrainingData({ intensity: 'altísima' })).toThrow(InvalidInputError);
  });

  it('perfil: valores conocidos, ausentes y desconocidos', () => {
    const p = normalizeProfileInput({ gender: 'Hombre', activity_level: 'activo', training_frequency: '3-4', primary_goal: 'ganar músculo',
      sweat_level: 'ALTO', caffeine_tolerance: 'no', dietary_restrictions: ['vegano'] });
    expect(p).toEqual({ gender: 'hombre', activity_level: 'activo', training_frequency: '3-4', primary_goal: 'ganar musculo',
      sweat_level: 'alto', caffeine_tolerance: 'no', dietary_restrictions: 'vegano' });
    expect(normalizeProfileInput(p)).toEqual(p);
    expect(normalizeProfileInput({})).toMatchObject({ gender: 'otro', sweat_level: null, dietary_restrictions: 'no' });
    expect(() => normalizeProfileInput({ sweat_level: 'muchísimo' })).toThrow(InvalidInputError);
    expect(normalizeDietaryRestriction(['no'])).toBe('no');
    expect(() => normalizeDietaryRestriction('vegano,libre de gluten')).toThrow(/una restricción/);
  });
});
