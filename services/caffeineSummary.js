// services/caffeineSummary.js — Cafeína de la sesión SIN mezclar estrategias excluyentes.
//
//   base          → plan principal (sin productos opcionales)
//   with_optional → si el usuario elige los productos opcionales. El combustible aporta entonces las porciones de SU
//                   estrategia con opcional, que ya incluye la cafeína del producto opcional: no se suma dos veces.
const round = (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d;

/** Rango de cafeína de una recomendación en sus estrategias con o sin opcional; null si no declara esas estrategias. */
function strategyRange(rec, withOptional, optionalMg) {
  const all = (rec.usage_plan?.timing_plan?.strategies || []).filter((s) => !!s.includes_optional === withOptional);
  if (!all.length) return null;
  const max = Math.max(...all.map((s) => s.caffeine_mg ?? s.caffeine_mg_max ?? 0));
  // Máximo orientativo: no hay mínimo del combustible; solo es seguro lo que aporta el producto opcional
  const min = Math.min(...all.map((s) => s.caffeine_mg ?? (withOptional ? optionalMg(s) : 0)));
  return { min, max };
}

const ownRange = (rec) => ({ min: rec.usage_plan?.caffeine?.mg_min || 0, max: rec.usage_plan?.caffeine?.mg_max || 0 });

/** @param recommendations recomendaciones finales o guardadas (con usage_plan) */
export function caffeineTotal(recommendations = []) {
  const recs = recommendations.filter((r) => r.usage_plan);
  const optional = recs.filter((r) => r.usage_plan.optional && r.usage_plan.caffeine?.mg_max > 0);
  const main = recs.filter((r) => !r.usage_plan.optional);
  const optionalMin = () => optional.reduce((t, r) => t + ownRange(r).min, 0);

  const sum = (ranges) => ranges.reduce((t, r) => ({ min: t.min + r.min, max: t.max + r.max }), { min: 0, max: 0 });
  const base = sum(main.map((r) => strategyRange(r, false) || ownRange(r)));
  if (!optional.length && !base.max) return null;

  // mg/kg con el peso con el que se calculó el plan (no el peso actual del perfil)
  const ref = recs.map((r) => r.usage_plan.caffeine).find((c) => c?.mg_max && c.mg_per_kg_max);
  const perKg = (mg) => (ref ? round((mg * ref.mg_per_kg_max) / ref.mg_max, 2) : null);
  const out = ({ min, max }) => ({ mg_min: round(min), mg_max: round(max), mg_per_kg_min: perKg(min), mg_per_kg_max: perKg(max) });

  let withOptional = null;
  if (optional.length) {
    const joint = main.find((r) => strategyRange(r, true, optionalMin));
    withOptional = out(sum([
      ...main.map((r) => (r === joint ? strategyRange(r, true, optionalMin) : strategyRange(r, false) || ownRange(r))),
      ...(joint ? [] : optional.map(ownRange)),
    ]));
  }
  return { base: out(base), with_optional: withOptional, optional_products: optional.map((r) => r.product_name).filter(Boolean) };
}
