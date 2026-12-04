# Revisión científica definitiva del contrato v1.3 — precisiones del 2026-12-01

Primer tramo del cierre:
1. Precisiones aplicadas a los claims.
2. Dry-run.
3. Manifiestos adicionales en borrador.
4. Cambios aprobados de coherencia del plan y del producto 17.

**No se ha ingerido nada ni se ha tocado la BD principal** (la migración 018 solo está aplicada en la BD de test). No hay commit ni merge.

## 1. Verificación de fuentes (acceso automatizado, 2026-12-01)

| Fuente | Estado | Uso |
|---|---|---|
| IOC 2018 (PMC5867441), Tabla 3 | **Leída** (texto completo) | Dosis bajas (< 3 mg/kg, ~200 mg) antes y durante, con fuente de carbohidrato; 100–300 mg durante resistencia; ≥ 9 mg/kg sin beneficio adicional |
| Guest 2021 (PMC7777221) | **Leída** (resumen, puntos 3, 4 y 9) | 3–6 mg/kg de forma consistente; dosis mínima "unclear", posiblemente ~2 mg/kg; 60 min antes como práctica más habitual |
| AIS Sports Gels / Sports Drinks | **Leídas** | Tabla 1: < 45 min no necesario; 45–75 min alta intensidad, cantidades pequeñas o enjuague; 1–2.5 h resistencia y "stop and start", 30–60 g/h; > 2.5–3 h, hasta 90 g/h. No menciona el entrenamiento de fuerza |
| **Vitale y Getzin 2019** (Nutrients 11:1289) | **Leída** (PDF de eScholarship; PMC con reCAPTCHA) | Revisión narrativa; sin financiación externa; sin conflictos. §3.1.2 "During Competition" y Tabla 1: 30–60 g/h (1–2.5 h), 60–70 g/h (> 2.5 h), hasta 90 g/h si se tolera. **Enmarcada en competición** |
| Jeukendrup 2014 (PMC4008807 / Springer) | **No legible** (reCAPTCHA; Springer exige inicio de sesión) | Sin manifiesto ni claims. La afiliación al Gatorade Sports Science Institute que indicas no se pudo comprobar aquí; queda anotada como dato aportado por el revisor |
| Thomas, Erdman y Burke 2016 (MSSE) | **No legible** (HTTP 402, de pago) | Sin manifiesto ni claims |
| SiS: "Which gel when", "BETA Fuel fuelling guide", BETA Fuel 80 (EN y ES) | **No legibles** (HTTP 405 en las 4) | La ventana de "la última hora" y los datos del producto 17 se toman de tu revisión de la documentación oficial y de la ficha ya revisada (`sis-beta-fuel-80-current`) |

## 2. Diff científico definitivo

`claims-diff-v1.3.md` (y `.json`) tiene 25 filas: 23 claims modificados más 2 claims nuevos de AIS en borrador. `manifest-diff.patch` es el diff textual. Precisiones respecto a la propuesta del 24-11:

- **IOC**: se elimina `comparator: placebo_or_none` de los dos claims de cafeína, porque el consenso resume la evidencia y no es una comparación verificada. En las dosis bajas se mantienen `exercise_type: endurance`, `co_ingestion: carbohydrate` y la banda contextual, y se añaden limitaciones verificadas en la Tabla 3.
- **Guest**: se elimina `comparator` de los 3 claims generales. Los ~2 mg/kg siguen como posibilidad incierta (nivel C, contextual), nunca como umbral.
- **AIS 1–2.5 h**: `exercise_type: [endurance, intermittent]` (incluye "stop and start"; no la fuerza). Ultra: `min_exclusive` y "hasta 90" como máximo orientativo.
- **AIS 45–75 min**: 2 claims nuevos en **borrador** (cantidades pequeñas o enjuague, sin cifra). **Decisión pendiente**: entre 60 y 75 min se solapa con la banda de 1–2.5 h; hoy rige la de 30–60 g/h.
- **Jäger, Kerksick, Hearris y O'Brien**: sin cambios respecto a la propuesta aprobada.
- **Nootropics**: `requires: late_phase_prolonged` más `final_window_minutes: 60` (última hora, según tu revisión). Los > 150 min siguen siendo la política P4.
- **Contrato v1.3**: añade `conditions.final_window_minutes`.

**Dry-run** (`dry-run.txt`): 25/25 manifiestos y 3/3 borradores, 0 errores. Se actualizarían 23 claims y se insertarían 2 claims en borrador con sus 2 fragmentos; nada se borraría.

## 3. Manifiestos nuevos en borrador (`data/evidence/proposals/`)

- `vitale_2019_endurance_nutrition.draft.json`: 3 claims (30–60 g/h en 1–2.5 h; 60–70 g/h en > 2.5 h; hasta 90 g/h si se tolera).
  - **Propuesta a revisar**: como la fuente lo enmarca en competición y la app no registra si una sesión es competición, el claim de 60–70 g/h solo se aplicaría con intensidad **alta** (proxy de intensidad de competición) y nunca a entrenamientos suaves o moderados.
  - Si lo apruebas, el trail de 4 h a intensidad **media** seguiría sin mínimo; uno a intensidad alta tendría 60–70 g/h.
- `schoenfeld_2013_protein_timing.draft.json` y `sis-beta-fuel-recommended-use.draft.json`, del 24-11, sin cambios.

## 4. Cambios aprobados de código y catálogo

- **Plan mostrado = consumo real.** Las porciones por hora, el intervalo, la cantidad y las instrucciones salen ahora de las porciones enteras de la sesión. Ejemplo, MTB de 3 h: "2–3 porción(es) en la sesión (≈40–53 g/h)", una cada ~60–90 min.
- **Producto opcional con cafeína: dos planes que no se suman.**
  - Con Nootropics: 2–3 geles más 1 Nootropics.
  - Sin él: 3–4 geles.
  - Los 200 mg de cafeína se contabilizan solo en el plan con Nootropics, que es opcional.
- **Ventana de Nootropics**: la última hora de la sesión (min 120–180 en 3 h), tomada de la ficha y sin fijar un minuto exacto.
- **Objetivo "hasta"** (trail de 4 h, intensidad media):
  - se muestra "hasta 8 porciones en la sesión (≈ hasta 80–90 g/h)", sin mínimo ni intervalo obligatorio;
  - ya no aparece "1–8";
  - el máximo por hora (2,2 geles = 88 g/h) y el promedio total ya no se contradicen.
- **Producto 17, migración 018** (`@catalog-correction`, aplicada solo en la BD de test): añade una fila por porción de 80 g de carbohidrato ("1 sobre (82 g) en 600 ml"), tomada de la ficha revisada.
  - No toca el sodio (0,8 frente a 0 g de sal: pendiente) ni la cafeína (no declarada).
  - No hay que regenerar embeddings: los de producto usan `product_nutrition`, que no cambia.
  - En las simulaciones el 17 aparece como **alternativa** del gel (hasta 1 sobre por hora).
- **Frontend**: tipos, plan sin el producto opcional ("Son dos opciones: no se suman"), ventana orientativa y "hasta N porciones" sin intervalo.

## 5. Pruebas

| Suite | Resultado |
|---|---|
| Backend `test/unit` + `recommendationEligibility` + `recommendationSlots` | **105/105**, con 2 pruebas nuevas: plan con y sin el producto opcional más la ventana; objetivo "hasta" sin mínimo ni contradicción |
| Backend completo (BD de test, con la 018) | **218/218** (20 ficheros, 525 s; `../backend-tests-2026-12-01-precisiones.log`) |
| Frontend | **33/33** (plan sin el producto opcional, ventana y "hasta N" sin intervalo) |

## 6. Simulaciones (corpus propuesto con precisiones más la 018 en memoria; sin persistir)

`simulations.md`, `simulations.json`, `simulations-focus.md` y `gemini-vs-fallback.md`: **plan idéntico en 28/28**. En esta corrida Gemini respondió en 5 escenarios y devolvió **HTTP 429 (cuota diaria agotada)** en 20; hubo 2 sin Gemini por diseño y 3 sin recomendaciones. La corrida definitiva con Gemini se hará tras la ingesta, con la cuota renovada.

## 7. Siguiente tramo (tras tu aprobación)

1. Respaldo verificado de la BD principal.
2. Migración 018 en la principal.
3. Ingesta confirmada de los manifiestos v1.3. Los 2 claims de 45–75 min quedan en borrador salvo que decidas lo contrario.
4. Embeddings solo de los 2 fragmentos nuevos.
5. `verifyIntegrity`.
6. Regresión completa.
7. 15 simulaciones con el corpus realmente ingerido.
8. Informe final.

Los borradores (Vitale, Schoenfeld, ficha de ayuda de SiS) solo se ingieren si los marcas como revisados.
