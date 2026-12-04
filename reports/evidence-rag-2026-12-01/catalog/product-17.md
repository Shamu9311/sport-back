# Producto 17 — BETA FUEL 80 Dual Source Energy Drink: datos actuales y conflicto de composición

Exportado en solo lectura de la BD principal (`product-17.json` contiene los datos completos).

## Datos actuales en el catálogo

| Dato | Valor en la BD | Base |
|---|---|---|
| Tipo de producto | 17 — BETA Fuel 80 Drink Powder (rol `fueling`, nutriente `carbohydrate`) | — |
| Carbohidrato | 80 g | **per_100g** (`serving_description` "100g") |
| Energía | 378 kcal | por 100 g |
| Azúcares | 5,4 g | por 100 g |
| Sodio (`product_nutrition.sodium_mg`) | 0,8 | por 100 g (unidad dudosa: revisión pendiente nº 8) |
| Cafeína | sin dato (`null`) | — |
| Formulación | `maltodextrin_fructose_1_0_8` (maltodextrina 1 : fructosa 0,8, como proporción) | — |

## Ficha oficial revisada (`sis-beta-fuel-80-current`, reviewed)

- `beta80-carbs` (composición): **80 g de carbohidrato por porción de 82 g** de polvo.
- `beta80-during` (instrucción de uso, `during`): 1 sobre en 600 ml de agua, **como máximo 1 por hora** (o combinado con otros productos BETA); `servings_per_hour` 1–1 → cadencia verificada.
- Nota de la fuente: la ficha declara **0 g de sal**; el catálogo guarda 0,8 de sodio. No se sobrescribe automáticamente.

## Conflicto

1. **Base de la cantidad:** la composición del catálogo está por 100 g, pero el recomendador solo calcula con cantidad **por porción** (`per_serving` / `per_unit`). Por eso el producto 17 **nunca es elegible**, aunque tenga cadencia oficial verificada y una formulación de varios carbohidratos. La porción oficial (82 g → 80 g de carbohidrato) solo está en la ficha del fabricante; el catálogo no tiene una fila `per_serving`.
2. **Sodio:** 0,8 (probablemente gramos de sal o de sodio por 100 g) frente a 0 g de sal en la ficha oficial. Pendiente (revisión nº 8).
3. **Cafeína:** sin dato. Coherente con un producto sin cafeína, pero la ficha no lo declara expresamente en el catálogo.

## Opciones (no aplicadas; requieren tu decisión)

- **A.** Añadir una corrección de catálogo (`@catalog-correction`, como la 013 o la 015) con una fila `per_serving` de 80 g de carbohidrato y la porción "1 sobre (82 g) en 600 ml", tomada de la ficha revisada, y poner el sodio a 0 según la ficha. Efecto: el 17 pasaría a competir en "durante · combustible", con 1 sobre por hora como máximo, lo que equivale a 80 g/h y solo es posible con su formulación verificada.
- **B.** Mantenerlo fuera del recomendador hasta verificar de nuevo la ficha (por ejemplo, si la porción oficial cambia según el sabor o el formato).
