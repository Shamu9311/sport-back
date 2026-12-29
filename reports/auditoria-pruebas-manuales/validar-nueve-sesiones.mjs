// Reproduce sesiones guardadas con su perfil real: vocabulario del formulario, recuperación vectorial, Gemini y respaldo.
// Solo LECTURA (transacciones read only). Uso, desde la raíz del backend:
//   node --env-file=.env reports/auditoria-pruebas-manuales/validar-nueve-sesiones.mjs <user_id> <id,id,…> <salida.json> [--delay-ms N]
import fs from 'node:fs';
import { pool } from '../../config/db.js';
import { getCandidateProducts } from '../../services/retrievalService.js';
import { callLLMJson } from '../../services/llmService.js';
import { normalizeTrainingData, trainingDataFromSession } from '../../services/inputNormalization.js';
import { generateEvidenceRecommendations, setEvidenceLLMForTests } from '../../services/evidenceRecommendationService.js';

pool.on('connect', (c) => { c.query('SET default_transaction_read_only = on').catch(() => {}); });
const [userId, idList, out] = process.argv.slice(2);
const delay = process.argv.includes('--delay-ms') ? Number(process.argv[process.argv.indexOf('--delay-ms') + 1]) : 4000;
const q = async (sql, p) => (await pool.query(sql, p)).rows;
const [profile] = await q('SELECT * FROM user_profiles WHERE user_id = $1', [Number(userId)]);
const sessions = await q('SELECT * FROM training_sessions WHERE session_id = ANY($1::int[]) ORDER BY session_id', [idList.split(',').map(Number)]);
const UI_I = { bajo: 'baja', medio: 'media', alto: 'alta', 'muy alto': 'muy alta' };
const UI_W = { calido: 'soleado', moderado: 'nublado', humedo: 'húmedo', fresco: 'fresco', caliente: 'caluroso' };
const plan = (r) => r.recommendations.map((x) => ({ producto: x.product_id, nombre: x.product_name, fase: x.consumption_timing, funcion: x.role,
  opcional: x.usage_plan.optional, cantidad: x.quantity, instrucciones: x.instructions, objetivo: x.target, usage_plan: x.usage_plan,
  alternativas: x.alternatives.map((a) => ({ producto: a.product_id, nombre: a.product_name, usage_plan: a.usage_plan })) }));
const results = [];
for (const s of sessions) {
  const form = { ...trainingDataFromSession(s), intensity: UI_I[s.intensity], weather: UI_W[s.weather], notes: null };
  const training = normalizeTrainingData(form);
  const candidates = await getCandidateProducts({ ...profile, training_type: training.type, duration: training.durationMin }, training);
  const run = (fn) => { setEvidenceLLMForTests(fn); return generateEvidenceRecommendations({ profile, trainingData: training, candidates }).finally(() => setEvidenceLLMForTests(null)); };
  const fallback = await run(() => { throw new Error('desactivado'); });
  let ms = null;
  const llm = await run(async ({ prompt }) => { const t = Date.now(); try { return await callLLMJson(prompt); } finally { ms = Date.now() - t; } });
  const same = JSON.stringify(plan(llm)) === JSON.stringify(plan(fallback));
  results.push({ sesion: s.session_id, formulario: form, normalizado: training, politicas: llm.policyVersion, modo_gemini: llm.mode, error_proveedor: llm.llmError ?? null,
    latencia_ms: ms, plan_identico_con_y_sin_gemini: same, notas_sesion: llm.sessionNotes, cafeina: llm.caffeine, decisiones: llm.slotDecisions,
    fases_omitidas: llm.omittedPhases, rechazadas: llm.discarded.map((d) => ({ ref: d.rec?.product_ref, texto: d.rec?.explanation ?? null, motivo: d.reason })),
    plan: plan(llm), explicaciones: llm.recommendations.map((x) => ({ producto: x.product_id, origen: x.explanation_source, texto: x.reasoning })),
    respaldo: fallback.recommendations.map((x) => ({ producto: x.product_id, texto: x.reasoning })) });
  console.log(`SESION ${s.session_id} modo=${llm.mode} idéntico=${same} ${ms} ms`);
  fs.writeFileSync(out, JSON.stringify(results, null, 1));
  await new Promise((r) => setTimeout(r, delay));
}
await pool.end();
