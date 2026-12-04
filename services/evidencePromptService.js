// services/evidencePromptService.js — Contexto para Gemini, validación de sus explicaciones y respaldo determinista.
//
// El SERVIDOR decide: productos principales, alternativas, fases, cantidades, intervalos, objetivos, restricciones,
// instrucciones de consumo y avisos obligatorios. Gemini solo REDACTA la explicación de cada recomendación ya
// decidida y cita la evidencia que el servidor le entregó (referencias cortas P1, C1, S1, K1). No puede eliminar,
// añadir ni sustituir productos, ni modificar cantidades, fases o instrucciones. Si la explicación de una
// recomendación falta o no es válida, se usa la explicación determinista SOLO para esa recomendación: el conjunto
// de recomendaciones y sus planes es idéntico con o sin Gemini.
import { PHASE_ORDER, NUTRIENT_LABEL } from './evidenceEligibilityService.js';

const truncate = (s, n) => (s && s.length > n ? `${s.slice(0, n - 1)}…` : s || null);
const FUNCTION_TEXT = {
  fueling: 'combustible (carbohidrato)', hydration: 'hidratación (sodio/líquidos)', protein_support: 'aporte de proteína',
  caffeine: 'cafeína', supplementation: 'suplementación',
};
const CADENCE_TEXT = {
  cadence_verified: 'verificada por la ficha oficial revisada',
  cadence_unverified: 'NO verificada: máximo 1 porción, sin repetir ni calcular tasas',
};
const APPLICABILITY_TEXT = { direct: 'directa', partial: 'parcial', extrapolated: 'extrapolada' };
const fmt = (n) => (n == null ? '…' : String(n).replace('.', ','));

/** Objetivo legible del claim, con su tipo ("30–60 g/h", "hasta 90 g/h (máximo orientativo)"). */
export function targetText(target) {
  if (!target) return null;
  const unit = target.unit === 'g' ? 'g por toma' : target.unit || '';
  const nutrient = NUTRIENT_LABEL[target.nutrient] || target.nutrient;
  if (target.type === 'up_to' || (target.min == null && target.max != null)) return `hasta ${fmt(target.max)} ${unit} de ${nutrient} (máximo orientativo)`;
  if (target.max == null) return `al menos ${fmt(target.min)} ${unit} de ${nutrient}`;
  return `${fmt(target.min)}–${fmt(target.max)} ${unit} de ${nutrient}`;
}

/** Instrucciones de consumo: las compone SIEMPRE el servidor a partir del plan y de la ficha oficial. */
export function serverInstructions(pair) {
  const p = pair.usage_plan || {};
  const parts = [];
  const servings = (d) => (d.servings_min == null ? `hasta ${d.servings_max}`
    : d.servings_min === d.servings_max ? `${d.servings_min}` : `${d.servings_min}–${d.servings_max}`);
  const avg = (d) => (d.avg_g_per_hour_min == null ? `≈ hasta ${d.avg_g_per_hour_max} g/h`
    : d.avg_g_per_hour_min === d.avg_g_per_hour_max ? `≈${d.avg_g_per_hour_max} g/h en promedio` : `≈${d.avg_g_per_hour_min}–${d.avg_g_per_hour_max} g/h en promedio`);
  if (p.type === 'rate' && p.discrete) {
    const d = p.discrete;
    const comp = (d.complements || []).map((c) => `${c.product_name} (${c.carbohydrate_g} g)`).join(' + ');
    if (d.servings_min == null) {
      // Máximo orientativo: sin mínimo ni intervalo obligatorio
      parts.push(`hasta ${d.servings_max} porciones de este producto en la sesión según tu tolerancia${comp ? `, más ${comp}, incluido(s) en el total` : ''} (total ≤ ${d.total_g_max} g, ${avg(d)}; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión)`);
    } else {
      parts.push(`${servings(d)} porción(es) de este producto en la sesión${d.interval_minutes_min ? ` (aprox. una cada ${d.interval_minutes_min}–${d.interval_minutes_max} min)` : ''}${comp ? `, más ${comp}, incluido(s) en el total` : ''} (total ${d.total_g_min === d.total_g_max ? d.total_g_max : `${d.total_g_min}–${d.total_g_max}`} g, ${avg(d)})`);
    }
    if (p.discrete_without_optional) {
      const d0 = p.discrete_without_optional;
      parts.push(`si no tomas ${d0.without.join(' ni ')}: ${servings(d0)} porción(es) de este producto (total ${d0.total_g_min == null ? '≤ ' : ''}${d0.total_g_min == null || d0.total_g_min === d0.total_g_max ? d0.total_g_max : `${d0.total_g_min}–${d0.total_g_max}`} g, ${avg(d0)}); son dos opciones, no se suman`);
    }
  } else if (p.type === 'rate') {
    parts.push(p.servings_per_hour_min != null
      ? `${fmt(p.servings_per_hour_min)}–${fmt(p.servings_per_hour_max)} porciones por hora (promedio)`
      : `hasta ${fmt(p.servings_per_hour_max)} porciones por hora (máximo orientativo)`);
  } else if (p.servings != null) {
    parts.push(`${p.servings} porción${p.servings > 1 ? 'es' : ''}${p.optional ? ' (opcional)' : ''}`);
  }
  if (p.replaces) parts.push(`si lo tomas, sustituye ${fmt(p.replaces.servings)} porción(es) de ${p.replaces.product_name} (sus ${p.replaces.carbohydrate_g} g de carbohidrato cuentan en ese objetivo)`);
  if (p.window) parts.push(`ventana orientativa: la última ${p.window.minutes === 60 ? 'hora' : `parte (${p.window.minutes} min)`} de la sesión, aprox. min ${p.window.from_minute}–${p.window.to_minute} (ficha oficial)`);
  else if ((pair.instruction?.conditions?.requires || []).includes('late_phase_prolonged')) parts.push('en las fases finales de la sesión, según la ficha oficial');
  if (pair.instruction?.frequency) parts.push(`según la ficha oficial: ${pair.instruction.frequency}`);
  return parts.join('; ') || pair.plan?.quantity || null;
}

/** Avisos obligatorios de una recomendación: los fija el servidor (nunca dependen del LLM). */
export function mandatoryNotes(pair, { includePolicies = true } = {}) {
  return [
    pair.supporting.every((s) => s.relation !== 'direct_product') ? 'Evidencia del ingrediente o la formulación, no del producto específico.' : null,
    pair.tier === 'contextual' ? 'Respaldo contextual: menor e incierto.' : null,
    pair.status === 'cadence_unverified' ? 'Frecuencia no verificada por el fabricante: máximo 1 porción.' : null,
    ...(pair.applicability?.notes || []),
    pair.caveats.length ? 'Hay evidencia neutral o insuficiente sobre la misma pregunta.' : null,
    ...(includePolicies ? pair.usage_plan?.policy_notes || [] : []),
    pair.usage_plan?.orientative?.note || null,
    pair.usage_plan?.contextual_target?.note || null,
  ].filter(Boolean).map((n) => (/[.!?)]$/.test(n.trim()) ? n.trim() : `${n.trim()}.`));
}

/** Construye el contexto con referencias cortas y el mapa ref → ids. */
export function buildEvidenceContext({ profile, session, shortlist, chunksByClaim, omittedPhases = [] }) {
  const refs = { products: new Map(), claims: new Map(), sources: new Map(), chunks: new Map() };
  const ref = (map, prefix, key, value) => {
    if (!map.has(key)) map.set(key, { ref: `${prefix}${map.size + 1}`, ...value });
    return map.get(key).ref;
  };
  const claimRef = (c, value) => {
    ref(refs.sources, 'S', c.source_id, { source: c });
    return ref(refs.claims, 'C', c.claim_id, { claim: c, ...value });
  };

  const productos = shortlist.map((pair) => {
    const apoyo = pair.supporting.map((s) => claimRef(s.claim, { relation: s.relation, role: 'apoyo', tier: s.tier }));
    const matiz = pair.caveats.map((cv) => claimRef(cv.claim, { relation: cv.claim.formulation_id ? 'formulation' : 'ingredient', role: 'matiz' }));
    const contexto = (pair.context || []).map((cx) => claimRef(cx.claim, { relation: cx.claim.formulation_id ? 'formulation' : 'ingredient', role: 'contexto', why: cx.why }));
    const pRef = ref(refs.products, 'P', `${pair.product_id}|${pair.phase}|${pair.nutrient}`, { pair });
    return {
      ref: pRef,
      product_id: pair.product_id,
      nombre: pair.product_name,
      tipo: pair.type_name,
      fase: pair.phase,
      funcion: pair.role ? FUNCTION_TEXT[pair.role] : undefined,
      tambien_cubre: pair.also_covers?.length ? pair.also_covers.map((fn) => FUNCTION_TEXT[fn]) : undefined,
      opcional: pair.optional || undefined,
      objetivo: targetText(pair.target) || undefined,
      plan_fijado_por_el_servidor: serverInstructions(pair),
      cadencia: CADENCE_TEXT[pair.status],
      banda_de_evidencia: pair.tier === 'contextual' ? 'contextual (respaldo menor e incierto)' : 'principal',
      aplicabilidad: pair.applicability ? { nivel: APPLICABILITY_TEXT[pair.applicability.level], notas: pair.applicability.notes } : undefined,
      avisos_obligatorios: mandatoryNotes(pair),
      evidencia_apoyo: apoyo,
      evidencia_matiz: matiz,
      evidencia_contexto: contexto,
    };
  });

  const evidencia = [...refs.claims.values()].map(({ ref: r, claim: c, relation, role, tier, why }) => ({
    ref: r,
    fuente: refs.sources.get(c.source_id).ref,
    rol: role,
    tipo: c.claim_type,
    sujeto: c.ingredient_code || c.formulation_code,
    relacion_con_producto: relation === 'formulation' ? 'formulación declarada por el producto' : 'ingrediente contenido en el producto (no es evidencia directa del producto)',
    momento: c.timing_context,
    fuerza_timing: c.timing_evidence_strength,
    direccion_efecto: c.effect_direction,
    compara_con: c.comparator || undefined,
    dominio_resultado: c.outcome_domain || undefined,
    por_que_no_penaliza: why || undefined,
    resultado: truncate(c.result_summary, 320),
    dosis: c.dose_text || null,
    poblacion: c.population || null,
    condiciones: c.conditions && Object.keys(c.conditions).length ? c.conditions : null,
    limitaciones: truncate(c.limitations, 200),
    banda: tier === 'contextual' ? 'contextual' : undefined,
    fragmentos: (chunksByClaim.get(c.claim_id) || []).map((k) => ref(refs.chunks, 'K', k.chunk_id, { chunk: k, claim_id: c.claim_id })),
  }));

  const fuentes = [...refs.sources.values()].map(({ ref: r, source: c }) => ({
    ref: r, titulo: c.source_title, anio: c.source_year, tipo: c.source_type, categoria: c.source_category, nivel: c.source_evidence_level,
  }));
  const fragmentos = [...refs.chunks.values()].map(({ ref: r, chunk: k }) => ({ ref: r, fuente: refs.sources.get(k.source_id)?.ref, texto: truncate(k.content, 500) }));

  const context = {
    perfil: {
      peso_kg: session.weightKg, objetivo: profile.primary_goal || null, genero: profile.gender || null,
      tolerancia_cafeina: profile.caffeine_tolerance || null, restricciones: profile.dietary_restrictions || null,
      sudoracion: profile.sweat_level || null,
    },
    sesion: { tipo: session.type, deporte: session.sport, tipo_de_ejercicio: session.exerciseType, duracion_min: session.durationMin,
      intensidad: session.intensity, ambiente: session.environment },
    fases_con_recomendacion: [...new Set(shortlist.map((p) => p.phase))].sort((a, b) => PHASE_ORDER.indexOf(a) - PHASE_ORDER.indexOf(b)),
    fases_sin_recomendacion: omittedPhases,
    productos,
    evidencia,
    fuentes,
    fragmentos,
  };
  return { context, refs };
}

export function buildEvidencePrompt(context) {
  return `Eres SportNutriBot, asistente de nutrición deportiva basado en evidencia.
El servidor YA HA DECIDIDO las recomendaciones de esta sesión (productos, fases, cantidades, intervalos e instrucciones). Tu única tarea es EXPLICAR cada una con la evidencia del CONTEXTO JSON.

REGLAS OBLIGATORIAS:
1. Devuelve exactamente una explicación por cada entrada de "productos", usando su "ref" P. No omitas, añadas ni sustituyas productos, y no propongas alternativas.
2. No escribas cantidades, frecuencias, intervalos, minutos ni fases distintos de los de "objetivo" y "plan_fijado_por_el_servidor". Mejor aún: no repitas cifras; el usuario ya las ve en la tarjeta.
3. Usa EXCLUSIVAMENTE la evidencia del contexto y cita sus refs C (y K si usas un fragmento). Cada explicación debe citar al menos un claim de "evidencia_apoyo" de ese producto.
4. No inventes beneficios. La ficha del fabricante nunca demuestra eficacia: solo indica forma o frecuencia de uso.
5. La evidencia de un ingrediente o de una formulación NO es evidencia directa del producto: dilo así.
6. Respeta los "avisos_obligatorios" y la "aplicabilidad" (parcial/extrapolada): no presentes como directa la evidencia obtenida en otra población o modalidad.
7. La "evidencia_contexto" (p. ej. comparaciones entre formatos de consumo) NO es evidencia contra la eficacia del nutriente: si la mencionas, preséntala como contexto.
8. Si la entrada es "opcional", preséntala como apoyo nutricional opcional, no como una necesidad.

Devuelve SOLO JSON con esta forma:
{
  "explanations": [
    { "product_ref": "P1", "explanation": "…", "evidence": [ { "claim_ref": "C1", "chunk_refs": ["K1"], "role": "supports|caveat|context" } ] }
  ],
  "llm_overall_reasoning": "…"
}

CONTEXTO:
${JSON.stringify(context)}`;
}

// Números con unidad nutricional o de tiempo dentro de la explicación: deben existir en los textos del servidor
const QUANTITY_RE = /(\d+(?:[.,]\d+)?)\s*(?:–|-|a)?\s*(?:\d+(?:[.,]\d+)?)?\s*(g\/h|g\/kg|mg\/kg|mg\/l|mg|g|porci[oó]n(?:es)?|geles?|gel|tabletas?|min(?:utos)?|h(?:oras?)?)\b/gi;
const numbersIn = (text) => [...String(text || '').matchAll(/\d+(?:[.,]\d+)?/g)].map((m) => m[0].replace(',', '.'));

/** ¿La explicación introduce cantidades que no figuran en el plan, el objetivo ni la evidencia citada? */
function unsupportedQuantity(explanation, pair, citedClaims, session = {}) {
  // La duración y el peso de la sesión son datos del usuario, no cantidades del plan: se permiten
  const dur = session.durationMin;
  const allowed = new Set([
    ...(dur ? [String(dur), String(Math.round((dur / 60) * 100) / 100), String(Math.floor(dur / 60)), String(Math.ceil(dur / 60))] : []),
    ...(session.weightKg ? [String(session.weightKg)] : []),
    ...numbersIn(serverInstructions(pair)), ...numbersIn(targetText(pair.target)), ...numbersIn(pair.plan?.quantity),
    ...numbersIn(pair.product_name), ...numbersIn(JSON.stringify(pair.usage_plan || {})),
    ...citedClaims.flatMap((c) => [...numbersIn(c.dose_text), ...numbersIn(c.result_summary)]),
  ]);
  for (const m of String(explanation).matchAll(QUANTITY_RE)) {
    const nums = numbersIn(m[0]);
    if (nums.some((n) => !allowed.has(n))) return m[0].trim();
  }
  return null;
}

/** Explicación determinista (respaldo por recomendación): resume el claim de apoyo principal. */
/** Claim de apoyo que mejor explica el plan: el que fija la dosis (misma unidad) antes que uno de formulación. */
function explainingSupport(pair) {
  return pair.supporting.find((s) => s.claim.dose_unit && s.claim.dose_unit === pair.dose?.unit && s.relation !== 'formulation')
    || pair.supporting.find((s) => s.relation !== 'formulation') || pair.supporting[0];
}

export function deterministicExplanation(pair) {
  const top = explainingSupport(pair).claim;
  return `${top.source_title} (${top.source_year ?? 's. f.'}): ${truncate(top.result_summary, 300)}`;
}

function deterministicCitations(pair) {
  return [
    ...[explainingSupport(pair), ...pair.supporting.filter((s) => s !== explainingSupport(pair))].slice(0, 2)
      .map((s) => ({ claim_id: s.claim.claim_id, role: 'supports', chunks: [] })),
    ...pair.caveats.slice(0, 1).map((c) => ({ claim_id: c.claim.claim_id, role: 'caveat', chunks: [] })),
  ];
}

/**
 * Valida las explicaciones del modelo recomendación por recomendación. TODAS las recomendaciones decididas por el
 * servidor se devuelven: si su explicación falta o no es válida (refs inexistentes, claims de otro producto, sin
 * claim de apoyo, cantidades no respaldadas), se usa la explicación determinista solo para esa recomendación.
 * Acepta también la forma antigua { recommendations: [{ product_ref, reasoning, evidence }] }.
 */
export function validateExplanations(response, { refs, shortlist, session = {} }) {
  const claimByRef = new Map([...refs.claims.values()].map((c) => [c.ref, c]));
  const chunkByRef = new Map([...refs.chunks.values()].map((k) => [k.ref, k]));
  const claimById = new Map([...refs.claims.values()].map((c) => [c.claim.claim_id, c.claim]));
  const refOfPair = new Map([...refs.products.values()].map((p) => [p.pair, p.ref]));
  const items = Array.isArray(response?.explanations) ? response.explanations
    : Array.isArray(response?.recommendations) ? response.recommendations.map((r) => ({ ...r, explanation: r.explanation ?? r.reasoning })) : [];
  const accepted = [];
  const discarded = [];
  const known = new Set(shortlist.map((p) => refOfPair.get(p)));
  for (const it of items) {
    if (!known.has(it?.product_ref)) discarded.push({ rec: it, reason: `producto no decidido por el servidor (${it?.product_ref ?? it?.product_id})` });
  }

  for (const pair of shortlist) {
    const pRef = refOfPair.get(pair);
    const it = items.find((x) => x?.product_ref === pRef)
      || items.find((x) => !x?.product_ref && Number(x?.product_id) === pair.product_id && (x.consumption_timing ?? pair.phase) === pair.phase);
    const fallback = (reason) => {
      if (reason) discarded.push({ rec: it ?? { product_ref: pRef }, reason });
      accepted.push({ pair, cited: deterministicCitations(pair), explanation: deterministicExplanation(pair), source: 'fallback' });
    };
    if (!it) { fallback(response ? 'el modelo no explicó esta recomendación' : null); continue; }
    const text = String(it.explanation || '').trim();
    if (!text) { fallback('explicación vacía'); continue; }

    const supportIds = new Set(pair.supporting.map((s) => s.claim.claim_id));
    const caveatIds = new Set(pair.caveats.map((c) => c.claim.claim_id));
    const contextIds = new Set((pair.context || []).map((c) => c.claim.claim_id));
    const cited = [];
    let invalid = null;
    for (const e of Array.isArray(it.evidence) ? it.evidence : []) {
      const c = claimByRef.get(e?.claim_ref);
      if (!c) { invalid = `claim inexistente (${e?.claim_ref})`; break; }
      const id = c.claim.claim_id;
      if (!supportIds.has(id) && !caveatIds.has(id) && !contextIds.has(id)) { invalid = `claim ${e.claim_ref} no pertenece a este producto`; break; }
      const chunks = [];
      for (const kr of Array.isArray(e.chunk_refs) ? e.chunk_refs : []) {
        const k = chunkByRef.get(kr);
        if (!k || k.chunk.source_id !== c.claim.source_id) { invalid = `fragmento inválido (${kr})`; break; }
        chunks.push(k.chunk);
      }
      if (invalid) break;
      cited.push({ claim_id: id, role: supportIds.has(id) ? 'supports' : caveatIds.has(id) ? 'caveat' : 'context', chunks });
    }
    if (invalid) { fallback(invalid); continue; }
    if (!cited.some((c) => c.role === 'supports')) { fallback('no cita ningún claim de apoyo recuperado'); continue; }
    const bad = unsupportedQuantity(text, pair, cited.map((c) => claimById.get(c.claim_id)).filter(Boolean), session);
    if (bad) { fallback(`cantidad no respaldada por el plan del servidor ("${bad}")`); continue; }
    accepted.push({ pair, cited, explanation: truncate(text, 600), source: 'llm' });
  }
  accepted.sort((a, b) => PHASE_ORDER.indexOf(a.pair.phase) - PHASE_ORDER.indexOf(b.pair.phase));
  return { accepted, discarded };
}

/** Respuesta determinista completa (sin LLM): mock de pruebas y respaldo cuando el modelo no está disponible. */
export function buildDeterministicResponse({ selected, refs }) {
  const refOfPair = new Map([...refs.products.values()].map((p) => [p.pair, p.ref]));
  const refOfClaim = (id) => [...refs.claims.values()].find((c) => c.claim.claim_id === id)?.ref;
  return {
    explanations: selected.map((pair) => ({
      product_ref: refOfPair.get(pair),
      explanation: deterministicExplanation(pair),
      evidence: deterministicCitations(pair).map((c) => ({ claim_ref: refOfClaim(c.claim_id), chunk_refs: [], role: c.role })),
    })),
    llm_overall_reasoning: 'Explicación determinista basada en el ranking de evidencia.',
  };
}
