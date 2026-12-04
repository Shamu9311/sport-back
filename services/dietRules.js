// services/dietRules.js — Restricciones dietéticas como filtro DURO único para todos los recuperadores
// (vectorial, estructural y SQL) y para la validación final de elegibilidad.
//
// Cada restricción del perfil exige un atributo del producto (product_attributes.name). Un producto sin el atributo
// requerido se excluye (criterio conservador: la ausencia del atributo no se interpreta como cumplimiento).
// Opciones que ofrece el frontend: vegetariano, vegano, libre de gluten, libre de lactosa (y "no").
export const DIET_RULES = {
  vegetariano: ['vegetariano', 'vegano'], // vegano implica vegetariano
  vegano: ['vegano'],
  'libre de gluten': ['libre de gluten'],
  'libre de lactosa': ['libre de lactosa'],
  'libre de soya': ['libre de soya'],
  'libre de trigo': ['libre de trigo', 'libre de gluten'],
  'libre de frutos secos': ['libre de frutos secos'],
};

/** "vegano, libre de lactosa" | ["vegano"] | "no" → ['vegano', 'libre de lactosa'] */
export function parseDietaryRestrictions(value) {
  const list = Array.isArray(value) ? value : String(value ?? '').split(',');
  return [...new Set(list.map((r) => String(r).trim().toLowerCase()).filter((r) => r && r !== 'no' && r !== 'ninguna'))];
}

const toList = (attributes) => (Array.isArray(attributes) ? attributes : String(attributes ?? '').split(','))
  .map((a) => String(a).trim().toLowerCase()).filter(Boolean);

/**
 * ¿Cumple el producto TODAS las restricciones? Una restricción desconocida exige el atributo con su mismo nombre.
 * @returns {{ ok: boolean, missing: string[] }}
 */
export function checkDiet(attributes, restrictions) {
  const attrs = new Set(toList(attributes));
  const missing = parseDietaryRestrictions(restrictions).filter((r) => !(DIET_RULES[r] || [r]).some((a) => attrs.has(a)));
  return { ok: missing.length === 0, missing };
}

/** Condición SQL equivalente (una cláusula EXISTS por restricción) sobre el alias de producto `p`. */
export function dietSqlClauses(restrictions, pushParam) {
  return parseDietaryRestrictions(restrictions).map((r) => {
    const idx = pushParam(DIET_RULES[r] || [r]);
    return `EXISTS (SELECT 1 FROM product_attributes_mapping dm JOIN product_attributes da ON da.attribute_id = dm.attribute_id
                     WHERE dm.product_id = p.product_id AND lower(da.name) = ANY($${idx}::text[]))`;
  });
}
