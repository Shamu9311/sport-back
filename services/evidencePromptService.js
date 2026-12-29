// services/evidencePromptService.js — Contexto para Gemini, validación de sus explicaciones y respaldo determinista.
//
// El SERVIDOR decide: productos principales, alternativas, fases, cantidades, intervalos, objetivos, restricciones,
// instrucciones de consumo y avisos obligatorios. Gemini solo REDACTA la explicación de cada recomendación ya
// decidida y cita la evidencia que el servidor le entregó (referencias cortas P1, C1, S1, K1). No puede eliminar,
// añadir ni sustituir productos, ni modificar cantidades, fases o instrucciones. Si la explicación de una
// recomendación falta o no es válida, se usa la explicación determinista SOLO para esa recomendación: el conjunto
// de recomendaciones y sus planes es idéntico con o sin Gemini.
import { PHASE_ORDER, NUTRIENT_LABEL } from './evidenceEligibilityService.js';
import { timingPlanText } from './timingPlanService.js';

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
    // Plan por defecto: SIN productos opcionales. El plan con opcional es otra estrategia (no se suman).
    const d = p.discrete_without_optional || p.discrete;
    const comp = (d.complements || []).map((c) => `${c.product_name} (${c.carbohydrate_g} g)`).join(' + ');
    if (d.servings_min == null) {
      // Máximo orientativo: sin mínimo ni intervalo obligatorio
      parts.push(`hasta ${d.servings_max} porciones de este producto en la sesión según tu tolerancia${comp ? `, más ${comp}, incluido(s) en el total` : ''} (total ≤ ${d.total_g_max} g, ${avg(d)}; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión)`);
    } else {
      parts.push(`${servings(d)} porción(es) de este producto en la sesión${comp ? `, más ${comp}, incluido(s) en el total` : ''} (total ${d.total_g_min === d.total_g_max ? d.total_g_max : `${d.total_g_min}–${d.total_g_max}`} g, ${avg(d)})`);
    }
    if (p.discrete_without_optional) {
      const w = p.discrete;
      const opt = (w.complements || []).filter((c) => c.optional);
      parts.push(`opción distinta, si eliges ${opt.map((c) => c.product_name).join(' y ')}: ${servings(w)} porción(es) de este producto más ${opt.map((c) => `${c.product_name} (${c.carbohydrate_g} g)`).join(' + ')} (total ${w.total_g_min == null ? '≤ ' : ''}${w.total_g_min == null || w.total_g_min === w.total_g_max ? w.total_g_max : `${w.total_g_min}–${w.total_g_max}`} g, ${avg(w)}); son dos opciones, no se suman`);
    }
  } else if (p.type === 'rate') {
    parts.push(p.servings_per_hour_min != null
      ? `${fmt(p.servings_per_hour_min)}–${fmt(p.servings_per_hour_max)} porciones por hora (promedio)`
      : `hasta ${fmt(p.servings_per_hour_max)} porciones por hora (máximo orientativo)`);
  } else if (p.servings != null) {
    parts.push(`${p.servings} porción${p.servings > 1 ? 'es' : ''}${p.optional ? ' (opcional)' : ''}`);
  }
  if (p.replaces) parts.push(`si lo tomas, sustituye ${fmt(p.replaces.servings)} porción(es) de ${p.replaces.product_name} (sus ${p.replaces.carbohydrate_g} g de carbohidrato cuentan en ese objetivo)`);
  if (p.preparation) parts.push(`se prepara en ${p.preparation.volume_ml} ml (volumen de preparación de una porción, no tus necesidades totales de hidratación)`);
  const when = timingPlanText(p.timing_plan);
  if (when) parts.push(`cuándo: ${when}`);
  else if (p.window) parts.push(`ventana orientativa: la última ${p.window.minutes === 60 ? 'hora' : `parte (${p.window.minutes} min)`} de la sesión, aprox. min ${p.window.from_minute}–${p.window.to_minute} (ficha oficial)`);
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

/**
 * Subconjunto del timing_plan que recibe Gemini: momentos RELATIVOS a la sesión y su origen. Nunca fechas, horas
 * reales ni notas libres del usuario. Sirve para que el modelo no contradiga el plan; no debe repetirlo.
 */
export function planTemporal(tp) {
  if (!tp) return undefined;
  return {
    fase: tp.phase,
    referencia: tp.reference,
    modo: tp.mode,
    formato: tp.format,
    tomas: tp.servings ?? undefined,
    momentos_min: tp.intakes?.length ? tp.intakes.map((x) => x.minute ?? `${x.window.from_minute}–${x.window.to_minute}`) : undefined,
    momentos_por_estrategia: !tp.operational_intake && tp.operational_intakes_by_strategy?.length > 1
      ? tp.operational_intakes_by_strategy.map((x) => ({ estrategia: x.strategy_id, min: x.minute })) : undefined,
    ventana: tp.window ? { desde_min: tp.window.from_minute, hasta_min: tp.window.to_minute, origen: tp.window.basis || tp.basis } : undefined,
    intervalo_min: tp.interval_minutes ?? undefined,
    origen: tp.basis,
    estrategias: tp.strategies?.length > 1 ? tp.strategies.map((x) => ({ id: x.id, opcional: x.includes_optional || undefined, recordatorios: x.reminders })) : undefined,
    opcional: tp.optional || undefined,
    nota: tp.basis_note || undefined,
  };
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
      clasificacion: pair.optional ? 'complemento opcional' : 'estrategia principal del recomendador (no demuestra una necesidad nutricional individual)',
      objetivo: targetText(pair.target) || undefined,
      plan_fijado_por_el_servidor: serverInstructions(pair),
      plan_temporal: planTemporal(pair.usage_plan?.timing_plan),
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

REGLAS DE TIEMPO (el servidor fija el momento de consumo en "plan_temporal"; tú no):
9. Explica solo la finalidad nutricional, la justificación científica, la aplicabilidad de las fuentes, sus limitaciones y, si corresponde, el carácter opcional. No escribas instrucciones de consumo propias.
10. Distingue la duración de la sesión, el intervalo entre tomas y el momento de consumo: la duración no es el minuto de ninguna toma y un intervalo no es una hora de consumo.
11. No escribas minutos, horas, intervalos ni momentos de toma ("cada X min", "a los X min", "al minuto X", "al final", "al terminar", "dentro de X min"). Puedes citar la duración de los estudios solo para describir a qué ejercicio se aplica la evidencia.
12. Nunca indiques consumir durante el ejercicio algo que deba tomarse después de terminar, ni al revés; no cambies la "fase" ni el "plan_temporal".
13. Si el plan solo tiene una ventana orientativa, no la conviertas en un momento exacto. Si su "origen" es "operational_policy", no lo presentes como evidencia científica.
14. Un máximo orientativo no es una pauta obligatoria, y una cantidad de un estudio no es una instrucción para este producto.
15. No repitas cantidades ni tiempos: el usuario ya los ve en la tarjeta.
16. No afirmes que existe una ventana obligatoria de recuperación (p. ej. "ventana anabólica de 30 min").

REGLAS DE COHERENCIA CON EL SERVIDOR:
17. Respeta la "clasificacion" y el campo "opcional": no presentes como opcional una estrategia principal ni como principal un complemento opcional. Que un producto forme parte de la estrategia principal no significa que sea obligatorio o imprescindible para el usuario.
18. El volumen de preparación de una bebida no es la necesidad total de hidratación. No afirmes que una porción de electrolitos cubre la hidratación de toda la sesión.
19. No generes instrucciones de consumo nuevas.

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

// ------------------------------------------------------------------ Validación de explicaciones
// Dos comprobaciones separadas. No sustituyen una comprobación semántica completa: son salvaguardas conservadoras
// (ante la duda, la explicación se rechaza y se usa el respaldo determinista solo para esa recomendación).
const sentencesOf = (text) => String(text || '').split(/(?<=[.!?;])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
const numbersIn = (text) => [...String(text || '').matchAll(/\d+(?:[.,]\d+)?/g)].map((m) => m[0].replace(',', '.'));
const IMPERATIVE_RE = /\b(t[oó]ma(lo|la|r)?|toma|consume|cons[uú]me(lo|la)|consumir|ingiere|ingerir|bebe|beber|debes|necesitas|tienes que|hay que|es necesario|obligatori[oa]|deber[ií]as)\b/i;

// 1) Instrucciones temporales: el momento de consumo procede SOLO del servidor
const TIME_UNIT_RE = /(\d+(?:[.,]\d+)?)\s*(?:[–-]\s*\d+(?:[.,]\d+)?\s*)?(min(?:utos?)?|h(?:oras?)?)\b/gi;
const TEMPORAL_CUES = [
  [/\bcada\s+\d+/i, 'frecuencia propia ("cada …")'],
  [/\b(a|en)\s+los?\s+\d+\s*(min|minutos?|h|horas?)\b/i, 'momento de toma ("a los …")'],
  [/\b(en\s+el\s+|al\s+)?minuto\s+\d+/i, 'minuto de toma'],
  [/\bdentro\s+de\s+(los\s+)?(primeros\s+)?\d+\s*(min|minutos?|h|horas?)\b/i, 'ventana temporal propia ("dentro de …")'],
  [/\b\d+\s*(min|minutos?|h|horas?)\s+(antes|despu[eé]s|tras)\b/i, 'momento relativo propio ("X min antes/después")'],
  [/\bventana\s+anab[oó]lica\b/i, 'ventana anabólica obligatoria'],
];
const PHASE_CONTRADICTION = {
  durante: /\b(al\s+(terminar|acabar|finalizar)|tras\s+(terminar|acabar|finalizar|el\s+ejercicio|la\s+sesi[oó]n|el\s+entrenamiento)|despu[eé]s\s+de(l)?\s+(terminar|acabar|finalizar|ejercicio|entrenamiento|la\s+sesi[oó]n|entrenar)|al\s+final\s+de(l)?\s+(la\s+sesi[oó]n|entrenamiento|ejercicio)|antes\s+de\s+(empezar|entrenar|la\s+sesi[oó]n|el\s+entrenamiento))/i,
  antes: /\b(durante\s+(el\s+)?(ejercicio|entrenamiento|la\s+sesi[oó]n)|despu[eé]s\s+de(l)?\s+(ejercicio|entrenamiento|entrenar|terminar)|al\s+terminar)/i,
  despues: /\b(durante\s+(el\s+)?(ejercicio|entrenamiento|la\s+sesi[oó]n)|antes\s+de\s+(empezar|entrenar|la\s+sesi[oó]n|el\s+entrenamiento))/i,
};

/** Textos de evidencia de un claim citado (para permitir describir a qué ejercicio se aplica). */
const evidenceText = (c) => [c?.dose_text, c?.result_summary, c?.conditions?.notes, c?.population, c?.exercise_context].filter(Boolean).join(' ');

/**
 * ¿La explicación introduce instrucciones temporales o contradice la fase/el plan? Devuelve el motivo o null.
 * Una cifra de tiempo solo se admite si figura en la evidencia citada y la frase describe la evidencia (no ordena).
 */
export function temporalViolation(explanation, pair, citedClaims = [], session = {}) {
  const evidence = citedClaims.map(evidenceText).join(' ');
  // La duración de la sesión solo puede DESCRIBIR la sesión (nunca en una frase que ordena un momento de consumo)
  const dur = session?.durationMin;
  const evidenceNums = new Set([...numbersIn(evidence),
    ...(dur ? [String(dur), String(Math.round((dur / 60) * 100) / 100)] : [])]);
  for (const sentence of sentencesOf(explanation)) {
    for (const [re, why] of TEMPORAL_CUES) if (re.test(sentence)) return `instrucción temporal no fijada por el servidor: ${why}`;
    const phaseRe = PHASE_CONTRADICTION[pair.phase];
    if (phaseRe && IMPERATIVE_RE.test(sentence) && phaseRe.test(sentence)) return `contradice la fase del servidor (${pair.phase})`;
    for (const m of sentence.matchAll(TIME_UNIT_RE)) {
      const nums = numbersIn(m[0]);
      if (IMPERATIVE_RE.test(sentence)) return `cifra de tiempo en una instrucción ("${m[0].trim()}")`;
      if (nums.some((n) => !evidenceNums.has(n))) return `cifra de tiempo ajena a la evidencia citada ("${m[0].trim()}")`;
    }
  }
  return null;
}

// Obligación negada ("no es obligatorio", "sin constituir una necesidad ni una pauta obligatoria"): es un matiz correcto
const NEGATED_RE = /\b(no|sin|ni|tampoco)\b(?:(?!\b(?:pero|sino)\b)[^.;:,]){0,40}?\b(debes|necesitas|tienes que|hay que|necesari[oa]|obligatori[oa]s?|imprescindibles?|indispensables?)(?![\p{L}])/giu;

// 2) Cantidades nutricionales: por UNIDAD, y las de los estudios nunca como instrucción para el producto
const QUANTITY_RE = /(\d+(?:[.,]\d+)?)\s*(?:(?:–|-|a)\s*(\d+(?:[.,]\d+)?)\s*)?(g\/h|g\/kg|mg\/kg|mg\/l|mg|g|porci[oó]n(?:es)?|geles?|gel|tabletas?)(?=[\s.,;:)]|$)/gi;
const unitKey = (u) => {
  const x = u.toLowerCase();
  if (/^porci|^gel|^tablet/.test(x)) return 'serving';
  return x;
};
function quantitiesByUnit(text) {
  const map = new Map();
  for (const m of String(text || '').matchAll(QUANTITY_RE)) {
    const k = unitKey(m[3]);
    if (!map.has(k)) map.set(k, new Set());
    [m[1], m[2]].filter(Boolean).forEach((n) => map.get(k).add(n.replace(',', '.')));
  }
  return map;
}
const has = (map, unit, n) => map.get(unit)?.has(n) ?? false;

/**
 * ¿La explicación introduce cantidades que no figuran, CON SU UNIDAD, en el plan/objetivo del servidor (o, solo para
 * describir la evidencia, en el claim citado)? Un máximo orientativo no puede presentarse como obligación.
 */
export function unsupportedQuantity(explanation, pair, citedClaims = []) {
  const server = quantitiesByUnit([serverInstructions(pair), targetText(pair.target), pair.plan?.quantity, pair.product_name].join(' '));
  const evidence = quantitiesByUnit(citedClaims.flatMap((c) => [c?.dose_text, c?.result_summary]).join(' '));
  const upTo = pair.target?.type === 'up_to' || pair.usage_plan?.discrete?.servings_min === null || pair.usage_plan?.timing_plan?.mode === 'max_only';
  for (const sentence of sentencesOf(explanation)) {
    const imperative = IMPERATIVE_RE.test(sentence);
    if ((upTo || pair.optional) && imperative && /\b(debes|necesitas|tienes que|hay que|es necesario|obligatori)/i.test(sentence.replace(NEGATED_RE, ' '))) {
      return pair.optional ? 'presenta un apoyo opcional como obligatorio' : 'convierte un máximo orientativo en una obligación';
    }
    for (const m of sentence.matchAll(QUANTITY_RE)) {
      const unit = unitKey(m[3]);
      const nums = [m[1], m[2]].filter(Boolean).map((n) => n.replace(',', '.'));
      const inServer = nums.every((n) => has(server, unit, n));
      const inEvidence = nums.every((n) => has(evidence, unit, n));
      if (inServer) continue;
      // Una cantidad de un estudio solo puede describir la evidencia, nunca ordenarse como dosis de este producto
      if (inEvidence && !imperative) continue;
      return m[0].trim();
    }
  }
  return null;
}

// 3) Coherencia con la clasificación del servidor (opcional / estrategia principal) y con el volumen de preparación
const OBLIGATION_RE = /\b(debes|necesitas|tienes que|hay que|es necesari[oa]|obligatori[oa]s?|imprescindibles?|indispensables?)(?![\p{L}])/iu;
const FULL_HYDRATION_RE = /\b(cubr|satisfac|garanti[zc]|asegur|complet)\p{L}*[^.;]{0,60}\b(hidrataci[oó]n|l[ií]quidos?|h[ií]drica?s?)|\bhidrataci[oó]n\s+(completa|total|suficiente)/iu;
const FULL_HYDRATION_NEGATED_RE = /\b(no|sin|ni|tampoco)\b[^.;]{0,50}\b(cubr|satisfac|garanti[zc]|asegur|complet|hidrataci[oó]n|representa|equivale)/iu;
const VOLUME_RE = /(\d+(?:[.,]\d+)?)\s*(ml|mililitros|l|litros?)(\s*\/\s*h|\s+por\s+hora)?(?![\p{L}/])/giu;

/** ¿La explicación contradice la opcionalidad del servidor, crea una obligación o confunde preparación e hidratación? */
export function coherenceViolation(explanation, pair, citedClaims = []) {
  const optionalNames = (pair.usage_plan?.discrete?.complements || []).filter((c) => c.optional).map((c) => c.product_name.toLowerCase());
  const volume = pair.usage_plan?.preparation?.volume_ml;
  const evidence = citedClaims.map(evidenceText).join(' ');
  for (const sentence of sentencesOf(explanation)) {
    if (OBLIGATION_RE.test(sentence.replace(NEGATED_RE, ' '))) {
      return pair.optional ? 'presenta un apoyo opcional como obligatorio' : 'convierte la estrategia principal en una obligación nutricional';
    }
    if (pair.optional) {
      if (/\b(estrategia|recomendaci[oó]n|producto)\s+principal\b/i.test(sentence) && !/\bno\b/i.test(sentence)) return 'presenta un complemento opcional como estrategia principal';
    } else if (/\bopcional(es|mente)?\b/i.test(sentence) && !/\bno\s+(es|son)\s+opcional/i.test(sentence)
        && !optionalNames.some((n) => sentence.toLowerCase().includes(n))) {
      return 'presenta la estrategia principal como opcional';
    }
    if (pair.role === 'hydration') {
      if (FULL_HYDRATION_RE.test(sentence) && !FULL_HYDRATION_NEGATED_RE.test(sentence)) return 'presenta una porción como hidratación completa';
      for (const m of sentence.matchAll(VOLUME_RE)) {
        const isPreparation = !m[3] && /^m/i.test(m[2]) && Number(m[1].replace(',', '.')) === volume;
        if (!isPreparation && !evidence.includes(m[0].trim())) return `volumen de líquido ajeno al plan ("${m[0].trim()}")`;
      }
    }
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
  // El respaldo tampoco puede reproducir instrucciones de un claim fuera de contexto: se omiten las frases con
  // instrucciones temporales o cantidades que no correspondan al plan de esta recomendación.
  const safe = sentencesOf(top.result_summary).filter((x) => !temporalViolation(x, pair, [top]) && !unsupportedQuantity(x, pair, [top])
    && !coherenceViolation(x, pair, [top]));
  const body = safe.length ? safe.join(' ') : `evidencia revisada de apoyo para ${FUNCTION_TEXT[pair.role] || 'este uso'}.`;
  return `${top.source_title} (${top.source_year ?? 's. f.'}): ${truncate(body, 300)}${pair.optional ? ' Es un apoyo opcional.' : ''}`;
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
    const citedClaims = cited.map((c) => claimById.get(c.claim_id)).filter(Boolean);
    const timing = temporalViolation(text, pair, citedClaims, session);
    if (timing) { fallback(`timing: ${timing}`); continue; }
    const bad = unsupportedQuantity(text, pair, citedClaims);
    if (bad) { fallback(`cantidad no respaldada por el plan del servidor ("${bad}")`); continue; }
    const incoherent = coherenceViolation(text, pair, citedClaims);
    if (incoherent) { fallback(`coherencia: ${incoherent}`); continue; }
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
