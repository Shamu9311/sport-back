-- 018_beta_fuel_80_per_serving.sql — Corrección de catálogo: cantidad por porción de BETA FUEL 80 (producto 17)
-- @catalog-correction  (idempotente: importCatalog la vuelve a aplicar tras reimportar el catálogo del dump)
--
-- El catálogo solo tenía el carbohidrato por 100 g (80 g/100 g), así que el recomendador (que calcula por porción)
-- nunca podía evaluar el producto. La ficha oficial REVISADA de SiS (fuente sis-beta-fuel-80-current) declara
-- 80 g de carbohidrato por porción de 82 g de polvo, preparada en 600 ml de agua, 1 sobre por hora, formulación
-- maltodextrina:fructosa 1:0.8 (ya registrada en product_formulations). Se añade SOLO esa fila por porción.
--
-- No se modifica: el sodio (0,8 en el catálogo frente a 0 g de sal en la ficha; pendiente de verificación, revisión
-- nº 8 y no interviene en la función fueling del producto), la cafeína (la ficha no declara cafeína) ni los datos
-- nutricionales que alimentan los embeddings de producto (por eso no hay que regenerarlos).

INSERT INTO product_ingredients (product_id, ingredient_id, amount, unit, basis, serving_description, data_source, source_id, review_status, notes)
SELECT 17, i.ingredient_id, 80, 'g', 'per_serving', '1 sobre (82 g) en 600 ml', 'manufacturer_specification',
       s.source_id, 'reviewed', 'Ficha oficial revisada: 80 g de carbohidrato por porción de 82 g (migración 018).'
  FROM ingredients i
  JOIN evidence_sources s ON s.source_key = 'sis-beta-fuel-80-current' AND s.review_status = 'reviewed'
 WHERE i.code = 'carbohydrate'
   AND EXISTS (SELECT 1 FROM products p WHERE p.product_id = 17 AND p.name ILIKE 'BETA FUEL 80%')
ON CONFLICT (product_id, ingredient_id, basis) DO NOTHING;
