#!/usr/bin/env node
// scripts/simulateEvidenceRag.js — Simulaciones del recomendador Evidence RAG con el catálogo REAL (sin persistir).
//
// Uso: node --env-file=.env scripts/simulateEvidenceRag.js --out reports/<carpeta> [--corpus current|proposed|both] [--no-llm]
//
// - corpus "current": claims tal como están en la BD.
// - corpus "proposed": aplica EN MEMORIA los cambios de contrato v1.3 (y la corrección 018 del producto 17) de los manifiestos del repositorio que aún no
//   se han ingerido (conditions, comparator, outcome_domain), sin escribir nada en la BD.
// - Cada escenario se ejecuta con Gemini (si está disponible) y con el respaldo determinista, con los MISMOS
//   candidatos, para comprobar que productos, fases y planes son idénticos.
// Son simulaciones sintéticas (perfiles ficticios), no pruebas con deportistas reales.
import fs from 'fs';
import path from 'path';
import pool from '../config/db.js';
import { getCandidateProducts } from '../services/retrievalService.js';
import { generateEvidenceRecommendations, setEvidenceLLMForTests } from '../services/evidenceRecommendationService.js';
import { callLLMJson, isLLMAvailable, GEMINI_MODEL } from '../services/llmService.js';

const args = process.argv.slice(2);
const outDir = args[args.indexOf('--out') + 1];
if (!outDir || args.indexOf('--out') < 0) throw new Error('Indica --out <carpeta>');
const corpusArg = args.includes('--corpus') ? args[args.indexOf('--corpus') + 1] : 'both';
const useLLM = !args.includes('--no-llm');
// Pausa entre llamadas a Gemini (secuencial, respetando los límites por minuto). Sin reintentos ante 429.
const delayMs = args.includes('--delay-ms') ? Number(args[args.indexOf('--delay-ms') + 1]) : 5000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BASE = { weight: 70, age: 30, gender: 'hombre', primary_goal: 'resistencia', caffeine_tolerance: 'medio', dietary_restrictions: 'no',
  activity_level: 'activo', training_frequency: '3-4', sweat_level: 'medio' };
const T = (sport, type, durationMin, intensity, weather = 'moderado') => ({ sport_type: sport, type, durationMin, intensity, weather });

export const SCENARIOS = [
  { id: 'S01', name: 'Ciclismo de 30 min', check: 'Ausencia de suplementación innecesaria', profile: BASE, training: T('ciclismo de ruta', 'cardio', 30, 'alto') },
  { id: 'S02', name: 'Running de 60 min', check: 'Aplicabilidad según duración e intensidad', profile: BASE, training: T('10k', 'cardio', 60, 'alto') },
  { id: 'S03', name: 'Ciclismo de 90 min', check: 'Carbohidratos y cadencia', profile: BASE, training: T('ciclismo de ruta', 'cardio', 90, 'alto') },
  { id: 'S04', name: 'MTB de 3 h', check: 'Plan repetible, cantidades totales y cafeína', profile: BASE, training: T('ciclismo de montaña', 'cardio', 180, 'alto') },
  { id: 'S05', name: 'Trail running de 4 h', check: 'Aplicabilidad de la evidencia y tolerancia', profile: BASE, training: T('trail', 'cardio', 240, 'medio') },
  { id: 'S06', name: 'Resistencia de baja intensidad (2 h)', check: 'Diferenciación respecto a alta intensidad', profile: BASE, training: T('ciclismo de ruta', 'cardio', 120, 'bajo') },
  { id: 'S07', name: 'Entrenamiento de fuerza (75 min)', check: 'Diferenciación de objetivos proteicos', profile: { ...BASE, primary_goal: 'ganar musculo' }, training: T('fuerza', 'fuerza', 75, 'alto') },
  { id: 'S08', name: 'Calor y sudoración alta (running 90 min)', check: 'Aplicabilidad contextual del sodio', profile: { ...BASE, sweat_level: 'alto' }, training: T('media marathon', 'cardio', 90, 'alto', 'calido') },
  { id: 'S09', name: 'No tolera cafeína (MTB 3 h)', check: 'Exclusión absoluta', profile: { ...BASE, caffeine_tolerance: 'no' }, training: T('ciclismo de montaña', 'cardio', 180, 'alto') },
  { id: 'S10', name: 'Tolerancia baja a la cafeína (MTB 3 h)', check: 'Política conservadora documentada', profile: { ...BASE, caffeine_tolerance: 'bajo' }, training: T('ciclismo de montaña', 'cardio', 180, 'alto') },
  { id: 'S11', name: 'Restricciones dietéticas: vegano + sin lactosa (MTB 3 h)', check: 'Cumplimiento en todos los recuperadores', profile: { ...BASE, dietary_restrictions: 'vegano, libre de lactosa' }, training: T('ciclismo de montaña', 'cardio', 180, 'alto') },
  { id: 'S12', name: 'Gemini no disponible (MTB 3 h)', check: 'Mismos productos y planes que con Gemini', profile: BASE, training: T('ciclismo de montaña', 'cardio', 180, 'alto'), llm: 'unavailable' },
  { id: 'S13', name: 'Gemini omite una recomendación (MTB 3 h)', check: 'Respaldo determinista solo para la explicación faltante', profile: BASE, training: T('ciclismo de montaña', 'cardio', 180, 'alto'), llm: 'omit_one' },
  { id: 'S14', name: 'Gemini devuelve referencias inválidas (MTB 3 h)', check: 'Rechazo de la explicación sin perder la recomendación', profile: BASE, training: T('ciclismo de montaña', 'cardio', 180, 'alto'), llm: 'invalid_refs' },
  { id: 'S15', name: 'Ausencia de evidencia aplicable (natación 20 min, baja)', check: 'Cero recomendaciones', profile: BASE, training: T('natacion', 'resistencia', 20, 'bajo') },
];

/** Cambios v1.3 de los manifiestos del repositorio, aplicados en memoria sobre los claims cargados de la BD. */
export function proposedCorpusTransform(root = 'data/evidence/sources') {
  const byKey = new Map();
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) walk(p);
    else if (d.name.endsWith('.json')) {
      const m = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (m.schema_version !== '1.3') return;
      for (const c of m.claims || []) byKey.set(`${m.source.source_key}|${c.claim_key}`, c);
    }
  });
  walk(root);
  return (inputs) => {
    const apply = (row) => {
      const c = byKey.get(`${row.source_key}|${row.claim_key}`);
      if (!c) return;
      row.conditions = c.conditions || {};
      if ('comparator' in c) row.comparator = c.comparator;
      if ('outcome_domain' in c) row.outcome_domain = c.outcome_domain;
    };
    inputs.claims.forEach(apply);
    inputs.products.forEach((p) => (p.instructions || []).forEach(apply));
    // Migración 018 (aún no aplicada en la BD principal): porción oficial de BETA FUEL 80 (producto 17)
    const p17 = inputs.products.find((p) => p.product_id === 17);
    const cho = p17?.ingredients.find((i) => i.code === 'carbohydrate');
    if (cho && !p17.ingredients.some((i) => i.code === 'carbohydrate' && i.basis === 'per_serving')) {
      p17.ingredients.push({ ...cho, amount: 80, unit: 'g', basis: 'per_serving', serving_description: '1 sobre (82 g) en 600 ml' });
    }
  };
}

const planKey = (r) => r.recommendations.map((x) => ({
  phase: x.consumption_timing, role: x.role, also_covers: x.also_covers, product_id: x.product_id, quantity: x.quantity,
  instructions: x.instructions, target: x.target, discrete: x.usage_plan?.discrete ?? null, alternatives: (x.alternatives || []).map((a) => a.product_id),
}));

async function runScenario(sc, corpus) {
  const transformInputs = corpus === 'proposed' ? proposedCorpusTransform() : null;
  const profile = sc.profile;
  const candidates = await getCandidateProducts({ ...profile, training_type: sc.training.type, duration: sc.training.durationMin }, sc.training);
  const run = (override) => {
    setEvidenceLLMForTests(override);
    return generateEvidenceRecommendations({ profile, trainingData: sc.training, candidates, transformInputs }).finally(() => setEvidenceLLMForTests(null));
  };
  const fallback = await run(() => { throw new Error('LLM desactivado para la comparación'); });
  let llm = null;
  let latencyMs = null;
  if (useLLM && isLLMAvailable() && sc.llm !== 'unavailable') {
    // Latencia real de la llamada a Gemini (solo la llamada al modelo, no la recuperación ni la validación)
    const timed = (post) => async ({ prompt }) => {
      const t0 = Date.now();
      try { return post(await callLLMJson(prompt)); } finally { latencyMs = Date.now() - t0; }
    };
    if (sc.llm === 'omit_one') llm = await run(timed((r) => { r.explanations = (r.explanations || []).slice(1); return r; }));
    else if (sc.llm === 'invalid_refs') llm = await run(timed((r) => { if (r.explanations?.[0]) r.explanations[0].evidence = [{ claim_ref: 'C999', role: 'supports' }]; return r; }));
    else llm = await run(timed((r) => r));
    if (latencyMs != null) await sleep(delayMs);
  }
  const same = llm ? JSON.stringify(planKey(llm)) === JSON.stringify(planKey(fallback)) : null;
  return { corpus, scenario: sc, candidates: candidates.length, fallback, llm, identical_plan: same, llm_latency_ms: latencyMs };
}

const slim = (r) => r && ({
  mode: r.mode, llmError: r.llmError, candidateStats: r.candidateStats, caffeine: r.caffeine, slotDecisions: r.slotDecisions, omittedPhases: r.omittedPhases,
  discarded: r.discarded?.map((d) => ({ product_ref: d.rec?.product_ref, reason: d.reason })), llmReasoning: r.llmReasoning,
  recommendations: r.recommendations.map((x) => ({ ...x, evidence: x.evidence.map((e) => ({ claim_id: e.claim_id, role: e.role })) })),
});

function scenarioMarkdown(res) {
  const r = res.llm || res.fallback;
  const lines = [`### ${res.scenario.id} · ${res.scenario.name} (corpus ${res.corpus})`, '',
    `Qué se verifica: ${res.scenario.check}. Candidatos: ${res.candidates} vectoriales + ${r.candidateStats?.structural_added ?? 0} estructurales.`,
    `Modo con Gemini: ${res.llm ? res.llm.mode : 'no ejecutado'} · respaldo: ${res.fallback.mode} · plan idéntico LLM vs respaldo: ${res.identical_plan == null ? 'n/a' : res.identical_plan ? 'sí' : '**NO**'}`, ''];
  if (!r.recommendations.length) lines.push('**Sin recomendaciones.**', '');
  for (const x of r.recommendations) {
    const p = x.usage_plan || {};
    lines.push(`- **${x.consumption_timing} · ${x.role}${x.also_covers?.length ? ` (+${x.also_covers.join(', ')})` : ''}** — #${x.product_id} ${x.product_name} · ${x.cadence_status}${p.optional ? ' · opcional' : ''}`);
    lines.push(`  - Objetivo: ${x.target ? `${x.target.type} ${x.target.min ?? '…'}–${x.target.max ?? '…'} ${x.target.unit}${x.target.upper_orientative ? ` (máx. orientativo ${x.target.upper_orientative})` : ''}` : '—'}`);
    lines.push(`  - Instrucciones (servidor): ${x.instructions}`);
    if (p.caffeine) lines.push(`  - Cafeína del producto: ${p.caffeine.mg_min}–${p.caffeine.mg_max} mg (${p.caffeine.mg_per_kg_min}–${p.caffeine.mg_per_kg_max} mg/kg)`);
    for (const a of x.alternatives || []) lines.push(`  - Alternativa #${a.product_id} ${a.product_name}: ${a.reason}${a.coverage_loss ? ` · pierde ${a.coverage_loss.join(', ')}` : ''}`);
    lines.push(`  - Avisos: ${x.evidence_note || '—'}`);
    lines.push(`  - Explicación (${x.explanation_source}): ${x.reasoning}`);
  }
  if (r.caffeine) lines.push('', `Cafeína total de la sesión: ${r.caffeine.base.mg_min}–${r.caffeine.base.mg_max} mg en el plan principal${r.caffeine.with_optional ? `; ${r.caffeine.with_optional.mg_min}–${r.caffeine.with_optional.mg_max} mg con el producto opcional` : ""}.`);
  if (r.slotDecisions?.length) lines.push('', `Decisiones de huecos: ${r.slotDecisions.map((d) => `${d.slot}${d.product_id ? ` #${d.product_id}` : ''}: ${d.reason}`).join(' | ')}`);
  lines.push('', `Fases sin recomendación: ${r.omittedPhases.map((o) => `${o.timing}: ${o.reason}`).join(' | ') || '—'}`);
  if (res.llm?.discarded?.length) lines.push('', `Explicaciones de Gemini rechazadas: ${res.llm.discarded.map((d) => d.reason).join(' | ')}`);
  if (res.llm?.llmError) lines.push('', `Error de Gemini (se usaron explicaciones deterministas): ${res.llm.llmError}`);
  return lines.join('\n');
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const corpora = corpusArg === 'both' ? ['current', 'proposed'] : [corpusArg];
  const results = [];
  for (const corpus of corpora) {
    for (const sc of SCENARIOS) {
      const res = await runScenario(sc, corpus);
      results.push(res);
      console.log(`${corpus} ${sc.id}: ${(res.llm || res.fallback).recommendations.map((x) => `${x.consumption_timing}/${x.role}/#${x.product_id}`).join(' ') || '—'} · idéntico=${res.identical_plan}`);
    }
  }
  const json = results.map((r) => ({ corpus: r.corpus, id: r.scenario.id, name: r.scenario.name, check: r.scenario.check, profile: r.scenario.profile,
    training: r.scenario.training, identical_plan: r.identical_plan, llm_latency_ms: r.llm_latency_ms, llm: slim(r.llm), fallback: slim(r.fallback) }));
  fs.writeFileSync(path.join(outDir, 'simulations.json'), JSON.stringify({ generated_at: new Date().toISOString(), synthetic: true, model: GEMINI_MODEL, delay_ms: delayMs, results: json }, null, 2));
  const md = ['# Simulaciones Evidence RAG con el catálogo real', '',
    `Generado: ${new Date().toISOString()}. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.`, '',
    '- **current**: claims tal como están en la BD principal.',
    '- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).', '',
    ...results.map(scenarioMarkdown)].join('\n\n');
  fs.writeFileSync(path.join(outDir, 'simulations.md'), md);
  const sample = results.find((r) => r.corpus === 'proposed' && r.scenario.id === 'S04') || results.find((r) => r.scenario.id === 'S04') || results[0];
  const r = sample.llm || sample.fallback;
  if (r.promptUsed) fs.writeFileSync(path.join(outDir, 'prompt-example-S04.md'), `# Prompt final enviado a Gemini (S04, corpus ${sample.corpus})\n\n\`\`\`text\n${r.promptUsed}\n\`\`\`\n`);
  await pool.end();
}

main().catch(async (e) => { console.error(e); await pool.end(); process.exit(1); });
