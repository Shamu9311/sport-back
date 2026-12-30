// Flujo REAL de creación de entrenamientos: payload del formulario → API → BD → recomendador → recomendaciones guardadas.
// Usa el corpus revisado del repositorio en la BD de test. Solo se sustituyen la redacción (MOCK_LLM) y los embeddings;
// la normalización, la elegibilidad, las políticas y la persistencia son las reales.
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import request from 'supertest';
import fs from 'fs';
import path from 'path';
import app from '../../app.js';
import pool from '../../config/db.js';
import { ingestFiles, listManifestFiles } from '../../scripts/ingestEvidence.js';
import { normalizeSession } from '../../services/evidenceEligibilityService.js';
import { POLICY_VERSION } from '../../services/recommendationPolicy.js';
import Recommendation from '../../models/recommendationModel.js';
import TrainingRecommendationService from '../../services/trainingRecommendationService.js';
import { resetUserData } from '../db/resetTestDb.js';
import { resetEvidenceAndIngredients, normalizeCatalog, withClient, silent } from '../evidence/helpers.js';
import { authHeader, createUserAndLogin } from '../helpers/authHelpers.js';
import { validProfilePayload } from '../helpers/requestHelpers.js';

const GEL = 25, DRINK = 17, HYDRO = 36, REGO = 11, NOOTROPICS = 5;
const MTB = { type: 'cardio', sport_type: 'ciclismo de montaña' };
// Condiciones evaluadas (perfil de prueba), sin datos de ningún usuario real
const HIGH_SWEAT = { age: 33, weight: 78, height: 180, activity_level: 'activo', sweat_level: 'alto' };

const form = (over) => ({ session_date: '2027-01-10', start_time: '08:00:00', duration_min: 60, intensity: 'media', type: 'cardio',
  sport_type: '10K', weather: 'nublado', notes: '', ...over });

let spy;
const generated = (id) => spy.mock.calls.filter((c) => c[1] === id).map((c) => c[2]);

async function athlete(profile = {}) {
  const { user, token } = await createUserAndLogin();
  const res = await request(app).post(`/api/profile/${user.id}/profile`).set(authHeader(token)).send(validProfilePayload(profile));
  expect(res.status).toBe(200);
  return { user, token };
}
async function settled(token, id) {
  for (let i = 0; i < 240; i += 1) {
    const res = await request(app).get(`/api/training/${id}/recommendations`).set(authHeader(token));
    const status = res.body?.meta?.recommendation_status;
    // 'ready' significa que la lista ya está: nunca puede verse 'ready' con la lista vacía ni 'pending' con la anterior
    expect({ status, vacia: res.body.data.length === 0 }).toEqual({ status, vacia: status !== 'ready' });
    if (status === 'ready' || status === 'none') return { recs: res.body.data, meta: res.body.meta };
    if (status === 'failed') throw new Error(`generación fallida en la sesión ${id}`);
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`sin resultado para la sesión ${id}`);
}
async function create({ user, token }, over) {
  const res = await request(app).post('/api/training').set(authHeader(token)).send({ userId: user.id, ...form(over) });
  expect(res.status).toBe(201);
  const id = res.body.data.session_id;
  const out = await settled(token, id);
  const row = (await pool.query('SELECT * FROM training_sessions WHERE session_id = $1', [id])).rows[0];
  const profile = (await pool.query('SELECT * FROM user_profiles WHERE user_id = $1', [user.id])).rows[0];
  return { id, row, ...out, handed: generated(id), context: normalizeSession(generated(id)[0], profile) };
}
/** Ejecuta por lotes en paralelo (BD remota) conservando el orden. */
async function inBatches(items, fn, size = 6) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(...await Promise.all(items.slice(i, i + size).map(fn)));
  return out;
}
const byId = (recs, id) => recs.find((r) => r.product_id === id);
const ids = (recs) => recs.map((r) => r.product_id).sort((a, b) => a - b);
const strategy = (up, id) => up.timing_plan.strategies.find((s) => s.id === id);
/** Plan completo sin identificadores de fila ni textos redactados. */
const planOf = (recs) => recs.map((r) => ({ product: r.product_id, timing: r.consumption_timing, role: r.functional_role ?? r.role, target: r.target,
  usage_plan: r.usage_plan, alternatives: (r.alternatives || []).map((a) => ({ product: a.product_id, usage_plan: a.usage_plan })) }))
  .sort((a, b) => a.product - b.product);

const previousFlag = process.env.USE_EVIDENCE_RAG;
beforeAll(async () => {
  process.env.USE_EVIDENCE_RAG = 'true';
  spy = vi.spyOn(TrainingRecommendationService, 'generateTrainingRecommendations'); // espía: ejecuta el método real
  await resetUserData();
  await resetEvidenceAndIngredients();
  await normalizeCatalog();
  const files = ['batch1', 'batch2', 'batch3'].flatMap((b) => listManifestFiles(path.resolve('data/evidence/sources', b)));
  const results = await withClient((c) => ingestFiles(c, files, { confirm: true, embed: false, log: silent }));
  expect(results.filter((r) => r.status !== 'success').map((r) => `${r.file}: ${r.errors}`)).toEqual([]);
  // Corrección de catálogo (porción oficial de BETA Fuel 80): normalizeCatalog reconstruye los ingredientes sin ella
  await pool.query(fs.readFileSync(path.resolve('db/migrations/018_beta_fuel_80_per_serving.sql'), 'utf8'));
  const { rows } = await pool.query(`SELECT (SELECT count(*)::int FROM evidence_sources) s, (SELECT count(*)::int FROM evidence_claims) c,
    (SELECT count(*)::int FROM evidence_chunks) k`);
  expect(rows[0]).toEqual({ s: 26, c: 71, k: 55 }); // mismo corpus que la BD principal
}, 240000);
afterAll(async () => {
  if (previousFlag === undefined) delete process.env.USE_EVIDENCE_RAG; else process.env.USE_EVIDENCE_RAG = previousFlag;
  spy?.mockRestore();
  await resetUserData();
});

describe('Crear entrenamientos por la API: las nueve sesiones manuales', () => {
  const CASES = {
    maraton360: { duration_min: 360, intensity: 'media', type: 'resistencia', sport_type: 'marathon', weather: 'húmedo' },
    mtb30: { ...MTB, duration_min: 30, intensity: 'baja', weather: 'soleado' },
    mtb60: { ...MTB, duration_min: 60, intensity: 'alta', weather: 'soleado' },
    mtb65: { ...MTB, duration_min: 65, intensity: 'alta', weather: 'soleado' },
    mtb90: { ...MTB, duration_min: 90, intensity: 'alta', weather: 'soleado' },
    ruta120: { type: 'cardio', sport_type: 'ciclismo de ruta', duration_min: 120, intensity: 'baja', weather: 'soleado' },
    mtb185: { ...MTB, duration_min: 185, intensity: 'alta', weather: 'soleado' },
    trail240: { type: 'cardio', sport_type: 'trail', duration_min: 240, intensity: 'media', weather: 'soleado' },
    fuerza60: { type: 'fuerza', sport_type: '10K', duration_min: 60, intensity: 'alta', weather: 'soleado' },
  };
  const DB = { baja: 'bajo', media: 'medio', alta: 'alto', soleado: 'calido', 'húmedo': 'humedo' };
  const ENGINE = { baja: 'low', media: 'moderate', alta: 'high', soleado: 'heat', 'húmedo': 'humid' };
  const S = {};
  beforeAll(async () => {
    const who = await athlete(HIGH_SWEAT);
    const keys = Object.keys(CASES);
    (await inBatches(keys, (k) => create(who, CASES[k]))).forEach((r, i) => { S[keys[i]] = r; });
  }, 240000);

  it('BD, recomendador y contexto reciben valores normalizados del payload del formulario', () => {
    for (const [k, payload] of Object.entries(CASES)) {
      const expected = { type: payload.type, sport_type: payload.sport_type, intensity: DB[payload.intensity], weather: DB[payload.weather] };
      expect(S[k].row).toMatchObject({ ...expected, duration_min: payload.duration_min });
      expect(S[k].handed).toHaveLength(1);
      expect(S[k].handed[0]).toMatchObject({ ...expected, durationMin: payload.duration_min });
      expect(S[k].context).toMatchObject({ intensity: ENGINE[payload.intensity], environment: ENGINE[payload.weather] });
    }
  });

  it('30 min baja: sin gel ni recuperación', () => expect(ids(S.mtb30.recs)).toEqual([HYDRO]));

  it('60 min alta: P6 sin gel, con la explicación en la sesión; recuperación opcional', () => {
    expect(ids(S.mtb60.recs)).toEqual([REGO, HYDRO]);
    expect(byId(S.mtb60.recs, REGO).usage_plan.optional).toBe(true);
    expect(S.mtb60.meta.recommendation_note).toMatch(/45–75 min de alta intensidad/);
  });

  it('65 min alta: gel opcional sin recordatorios', () => {
    expect(ids(S.mtb65.recs)).toEqual([REGO, GEL, HYDRO]);
    const up = byId(S.mtb65.recs, GEL).usage_plan;
    expect(up).toMatchObject({ optional: true, discrete: { servings_min: 1, servings_max: 1 } });
    expect(up.timing_plan.reminders).toEqual([]);
    expect(up.policy_notes.join()).toMatch(/P6/);
    expect(S.mtb65.meta.recommendation_note).toBeNull();
  });

  it('90 min alta: dos geles en los minutos 25 y 70', () => {
    const tp = byId(S.mtb90.recs, GEL).usage_plan.timing_plan;
    expect(tp.intakes.map((x) => x.minute)).toEqual([25, 70]);
    expect(tp.reminders).toHaveLength(2);
    expect(byId(S.mtb90.recs, REGO).usage_plan.optional).toBe(true);
  });

  it('120 min baja: 2–3 geles en estrategias independientes, sin recuperación', () => {
    expect(ids(S.ruta120.recs)).toEqual([GEL, HYDRO]);
    expect(byId(S.ruta120.recs, GEL).usage_plan.timing_plan.strategies.map((s) => [s.id, s.servings])).toEqual([['minimum', 2], ['maximum', 3]]);
  });

  it('185 min alta: 3–4 geles sin cafeína; Nootropics opcional sustituye una porción', () => {
    const up = byId(S.mtb185.recs, GEL).usage_plan;
    expect(up.discrete_without_optional).toMatchObject({ servings_min: 3, servings_max: 4 });
    expect(strategy(up, 'minimum')).toMatchObject({ servings: 3, total_carbohydrate_g: 120, caffeine_mg: 0 });
    // 2 geles + 1 Nootropics = los mismos 120 g, con sus 200 mg de cafeína
    expect(strategy(up, 'with_optional_minimum')).toMatchObject({ servings: 2, total_carbohydrate_g: 120, caffeine_mg: 200, caffeine_mg_per_kg: 2.56 });
    expect(byId(S.mtb185.recs, NOOTROPICS).usage_plan).toMatchObject({ optional: true, replaces: { product_id: GEL, servings: 1, carbohydrate_g: 40 } });
    expect(S.mtb185.meta.caffeine_total).toMatchObject({ base: { mg_max: 0 }, with_optional: { mg_min: 200, mg_max: 200, mg_per_kg_max: 2.56 } });
    // H6: la bebida de 80 g tiene un rango, no una equivalencia 1:1 con el gel de 40 g
    const alt = byId(S.mtb185.recs, GEL).alternatives.find((a) => a.product_id === DRINK).usage_plan;
    expect(alt.discrete).toMatchObject({ servings_min: 2, servings_max: 2, total_g_max: 160, complements: [] });
    // La combinación con Nootropics se descartó: solo queda como traza, no en los campos de consumo
    expect(alt.discrete_without_optional).toBeUndefined();
    expect(alt.timing_plan.strategies.map((s) => s.id)).toEqual(['minimum']);
    expect(alt.timing_plan.discarded_strategies).toEqual([expect.objectContaining({ id: 'with_optional_minimum', available: false,
      reason: expect.stringContaining('ventana oficial'), discarded_plan: expect.objectContaining({ servings_max: 1, total_g_max: 120 }) })]);
    expect(alt.not_combinable_with.note).toContain('Nootropics');
    expect(alt.timing_plan).toMatchObject({ mode: 'progressive', reminders: [] });
  });

  it.each([['trail240', 9, 360, 4, 320, 4, 360], ['maraton360', 13, 520, 6, 480, 6, 520]])(
    '%s: máximo orientativo sin calendario, también en la bebida alternativa (H6)', (k, gels, gelG, drinks, drinkG, withOpt, withOptG) => {
      const rec = byId(S[k].recs, GEL);
      expect(rec.usage_plan.discrete_without_optional).toMatchObject({ servings_min: null, servings_max: gels, total_g_min: null, total_g_max: gelG });
      expect(rec.usage_plan.timing_plan).toMatchObject({ mode: 'max_only', intakes: [], reminders: [] });
      expect(byId(S[k].recs, NOOTROPICS).usage_plan.optional).toBe(true);
      const alt = rec.alternatives.find((a) => a.product_id === DRINK).usage_plan;
      expect(alt.discrete_without_optional).toMatchObject({ servings_min: null, servings_max: drinks, total_g_max: drinkG });
      expect(alt.discrete).toMatchObject({ servings_min: null, servings_max: withOpt, total_g_max: withOptG });
      expect(alt.text).toMatch(new RegExp(`^hasta ${drinks} porciones`));
      expect(alt.timing_plan).toMatchObject({ mode: 'max_only', format: 'progressive_drink', servings_max: drinks, intakes: [], reminders: [] });
      expect(alt.timing_plan.strategies.map((s) => [s.id, s.servings_max, s.caffeine_mg_max]))
        .toEqual([['orientative_max', drinks, 0], ['with_optional_orientative_max', withOpt, 200]]);
    });

  it('fuerza 60 min alta: recuperación opcional, sin geles', () => {
    expect(ids(S.fuerza60.recs)).toEqual([REGO, HYDRO]);
    expect(byId(S.fuerza60.recs, REGO).usage_plan.optional).toBe(true);
  });

  it('HYDRO (P8): opcional, una porción, flexible, sin recordatorios y con la nota de preparación', () => {
    for (const s of Object.values(S)) {
      const rec = byId(s.recs, HYDRO);
      expect(rec.usage_plan).toMatchObject({ optional: true, servings: 1, concentration_mg_per_l: 690, per_serving: { amount: 345, unit: 'mg' } });
      expect(rec.usage_plan.preparation).toMatchObject({ volume_ml: 500,
        note: 'Los 500 ml corresponden al volumen de preparación de una porción de este producto y no representan tus necesidades totales de hidratación durante el entrenamiento.' });
      expect(rec.usage_plan.timing_plan).toMatchObject({ mode: 'flexible', window: null, intakes: [], reminders: [], policies: ['P8'] });
    }
  });

  it('todas las recomendaciones y alternativas nuevas guardan la versión de políticas', () => {
    for (const r of Object.values(S).flatMap((s) => s.recs)) {
      expect(r.usage_plan.policy_version).toBe(POLICY_VERSION);
      (r.alternatives || []).forEach((a) => expect(a.usage_plan.policy_version).toBe(POLICY_VERSION));
    }
  });
});

describe('Todas las opciones del formulario', () => {
  const INTENSITY = { baja: ['bajo', 'low'], media: ['medio', 'moderate'], alta: ['alto', 'high'], 'muy alta': ['muy alto', 'very_high'] };
  const WEATHER = { soleado: ['calido', 'heat'], nublado: ['moderado', 'temperate'], lluvia: ['humedo', 'humid'], fresco: ['fresco', 'temperate'],
    caluroso: ['caliente', 'heat'], 'húmedo': ['humedo', 'humid'] };
  const TYPE = ['cardio', 'fuerza', 'hiit', 'resistencia', 'mixed', 'otro'];
  const SPORT = ['10K', '15K', 'media marathon', 'marathon', 'trail', 'Triathlon', 'ciclismo de ruta', 'ciclismo de montaña', 'natacion'];

  it('cada opción llega normalizada y, con sudoración media, solo el calor activa la hidratación', async () => {
    const who = await athlete({ sweat_level: 'medio' });
    const at = (xs, i) => xs[i % xs.length];
    const combos = Array.from({ length: 12 }, (_, i) => ({ intensity: at(Object.keys(INTENSITY), i), weather: at(Object.keys(WEATHER), i),
      type: at(TYPE, i), sport_type: at(SPORT, i), duration_min: 90 }));
    const results = await inBatches(combos, (c) => create(who, c));
    results.forEach((r, i) => {
      const c = combos[i];
      expect(r.row).toMatchObject({ intensity: INTENSITY[c.intensity][0], weather: WEATHER[c.weather][0], type: c.type, sport_type: c.sport_type });
      expect(r.handed[0]).toMatchObject({ intensity: r.row.intensity, weather: r.row.weather, type: c.type, sport_type: c.sport_type });
      expect(r.context).toMatchObject({ intensity: INTENSITY[c.intensity][1], environment: WEATHER[c.weather][1], sweatLoss: 'moderate' });
      expect(r.recs.some((x) => x.product_id === HYDRO), `${c.weather}`).toBe(WEATHER[c.weather][1] === 'heat');
    });
  }, 240000);
});

describe('Crear, regenerar y generar bajo demanda dan el mismo plan', () => {
  it('editar y volver a los mismos datos reproduce el plan de la creación', async () => {
    const who = await athlete(HIGH_SWEAT);
    const first = await create(who, { ...MTB, duration_min: 185, intensity: 'alta', weather: 'soleado' });
    const edit = async (body) => {
      const res = await request(app).put(`/api/training/${first.id}`).set(authHeader(who.token)).send(body);
      expect(res.body.recommendationsRegenerating).toBe(true);
      return settled(who.token, first.id);
    };
    const changed = await edit({ intensity: 'baja' });
    expect(planOf(changed.recs)).not.toEqual(planOf(first.recs));
    const back = await edit({ intensity: 'ALTA ' });
    expect(planOf(back.recs)).toEqual(planOf(first.recs));

    // POST /recommendations: el vocabulario de la app y el de la BD son equivalentes
    const post = (trainingData) => request(app).post('/api/recommendations').set(authHeader(who.token)).send({ trainingData });
    const ui = await post({ ...MTB, durationMin: 185, intensity: 'alta', weather: 'soleado' });
    expect(ui.status).toBe(200);
    const pick = (recs) => recs.map((r) => [r.product_id, r.usage_plan]).sort((a, b) => a[0] - b[0]);
    expect(pick(ui.body.data.recommendations)).toEqual(pick(first.recs));
  }, 120000);
});

describe('Estado durante la regeneración', () => {
  it('al editar, el estado y la lista son coherentes en todo momento y una generación superada se descarta', async () => {
    const who = await athlete(HIGH_SWEAT);
    const s = await create(who, { ...MTB, duration_min: 185, intensity: 'alta', weather: 'soleado' });
    const get = async () => (await request(app).get(`/api/training/${s.id}/recommendations`).set(authHeader(who.token))).body;
    // Las dos regeneraciones se retienen y se lanzan a mano (sin temporizadores): se observa justo el instante del fallo
    const held = [];
    const hold = (...args) => { held.push(args); return Promise.resolve([]); };
    spy.mockImplementationOnce(hold).mockImplementationOnce(hold);
    const edit = (body) => request(app).put(`/api/training/${s.id}`).set(authHeader(who.token)).send(body);
    const res = await edit({ duration_min: 60 });
    expect(res.body.data.recommendation_status).toBe('pending');
    expect(await get()).toMatchObject({ data: [], meta: { recommendation_status: 'pending', recommendation_note: null } });
    await edit({ duration_min: 30, intensity: 'baja' });
    expect(held.map((args) => args[2].durationMin)).toEqual([60, 30]);
    // La primera edición (60 min) termina tarde: su resultado no se guarda ni cambia el estado
    expect(await TrainingRecommendationService.generateTrainingRecommendations(...held[0])).toEqual([]);
    expect(await get()).toMatchObject({ data: [], meta: { recommendation_status: 'pending' } });
    await TrainingRecommendationService.generateTrainingRecommendations(...held[1]);
    const end = await get();
    expect(end.meta.recommendation_status).toBe('ready');
    expect(ids(end.data)).toEqual([HYDRO]);
  }, 120000);

  it('una lectura simultánea al borrado nunca ve «ready» con la lista vacía', async () => {
    const who = await athlete(HIGH_SWEAT);
    const s = await create(who, { ...MTB, duration_min: 60, intensity: 'alta', weather: 'soleado' });
    const reads = Array.from({ length: 6 }, () => Recommendation.getByTrainingSession(who.user.id, s.id));
    const [, ...seen] = await Promise.all([Recommendation.resetForRegeneration(s.id, 'pending'), ...reads]);
    seen.push(await Recommendation.getByTrainingSession(who.user.id, s.id));
    for (const x of seen) expect(x.recommendations.length > 0).toBe(x.status === 'ready');
    expect(seen.at(-1)).toMatchObject({ status: 'pending', recommendations: [] });
  }, 60000);
});

describe('Valores inválidos: error controlado y nada guardado', () => {
  it('crear, editar y generar rechazan valores desconocidos', async () => {
    const who = await athlete();
    const count = async () => (await pool.query('SELECT count(*)::int n FROM training_sessions WHERE user_id = $1', [who.user.id])).rows[0].n;
    const post = (over) => request(app).post('/api/training').set(authHeader(who.token)).send({ userId: who.user.id, ...form(over) });
    for (const over of [{ intensity: 'extrema' }, { intensity: '' }, { intensity: undefined }, { weather: 'templado' }, { type: 'entrenamiento' },
      { sport_type: 'running' }, { duration_min: '60abc' }]) {
      const res = await post(over);
      expect(res.status, JSON.stringify(over)).toBe(400);
      expect(res.body).toMatchObject({ success: false });
    }
    expect(await count()).toBe(0);

    const ok = await create(who, { weather: '' }); // el clima es opcional: sin dato se guarda el valor por defecto documentado
    expect(ok.row.weather).toBe('moderado');
    const bad = await request(app).put(`/api/training/${ok.id}`).set(authHeader(who.token)).send({ intensity: 'extrema' });
    expect(bad.status).toBe(400);
    expect(generated(ok.id)).toHaveLength(1);

    const gen = await request(app).post('/api/recommendations').set(authHeader(who.token)).send({ trainingData: { intensity: 'extrema', durationMin: 60 } });
    expect(gen.status).toBe(400);
    const prof = await request(app).post(`/api/profile/${who.user.id}/profile`).set(authHeader(who.token)).send(validProfilePayload({ sweat_level: 'muchísimo' }));
    expect(prof.status).toBe(400);
  }, 120000);
});
