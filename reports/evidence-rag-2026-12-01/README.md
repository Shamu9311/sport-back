# Revisión final de manifiestos y resultados — actualización 2026-12-01

Complementa el informe del 2026-11-24 (`../evidence-rag-2026-11-24/`). **No se ha modificado código, no se han ingerido manifiestos ni fuentes y no hay commit ni merge.** Los 23 claims del contrato v1.3 siguen pendientes de tu aprobación.

## 1. Archivos que cambiaron en disco: verificación

| Archivo | Última modificación | Contenido de la última modificación | Conclusión |
|---|---|---|---|
| `services/evidencePromptService.js` | 2026-11-24 18:16 | El validador de cantidades acepta la duración y el peso de la sesión; `validateExplanations` recibe la sesión; la explicación determinista cita el claim que fija la dosis; `mandatoryNotes` separa las políticas de los avisos | Son mis propios ajustes del 24-11, aplicados con scripts (por eso el editor avisó de cambios en disco). No hay modificaciones posteriores |
| `src/utils/recommendationSlots.ts` (frontend) | 2026-11-24 18:05 | `applicabilityText` simplificado, `coverageLossText`, objetivo "hasta…", plan discreto | Ídem |
| `scripts/simulateEvidenceRag.js` | 2026-11-24 18:16 | Registro de `llmError` en JSON y Markdown | Ídem |

Diffs completos en `code-review/`: `evidencePromptService.diff` y `recommendationSlots.ts.diff` (frente al último commit). `simulateEvidenceRag.js.new` es un archivo nuevo, sin versión anterior.

## 2. Pruebas con la versión actual de ambos repositorios

| Suite | Resultado | Detalle |
|---|---|---|
| Frontend (`jest --ci`) | **33/33** (8 suites) | `../frontend-tests-2026-12-01.log` |
| Backend completo (`vitest run`) | **216/216** (20 ficheros, 529 s) | `../backend-tests-2026-12-01-full.log` |

Historial del 2026-12-01: una primera ejecución falló en las pruebas que usan la BD de test porque el proyecto de Supabase `sport_test` estaba **pausado** (126 correctas, 35 fallidas y 55 omitidas sin ejecutarse; registro `backend-tests-2026-12-01.log`). Con tu autorización se reactivó el proyecto. Su esquema seguía al día (17/17) y la suite completa pasó **216/216** con el código actual.

## 3. Simulaciones actualizadas (Gemini real frente a respaldo)

| Tipo de ejecución | Escenarios |
|---|---|
| **Gemini real** (19 `llm` + 3 `llm_partial`) | **22** |
| Respaldo determinista por **HTTP 429** (cuota) | 3 (propuesto S07, S11 y S13) |
| Sin Gemini por diseño (S12) | 2 |
| Sin recomendaciones (no se llama a Gemini) | 3 (actual S15; propuesto S01 y S15) |
| **Plan idéntico Gemini vs respaldo** | **28/28** |

- `gemini-vs-fallback.md`: tabla escenario por escenario, separando Gemini real del respaldo por 429.
- `simulations-focus.md`: resultado completo de ciclismo 30 min, ciclismo 90 min, MTB 3 h, trail 4 h, fuerza, tolerancias a la cafeína ("no" y "bajo") y restricciones dietéticas, en los dos corpus.
- `simulations.md` y `simulations.json`: los 15 escenarios × 2 corpus completos.
- `prompt-example-S04.md`: prompt real enviado a Gemini (MTB 3 h, corpus propuesto). `prompt-template.md` contiene la plantilla.

En `proposed S13` (Gemini omite una explicación), Gemini devolvió 429 y no se pudo observar la omisión. En el corpus actual sí: S13 sale `llm_partial` y el respaldo cubre solo la explicación omitida.

## 4. Diff científico (23 claims)

`claims-diff-v1.3.md` (y `.json`) incluye, por claim: fuente, clave, valor anterior (commit = BD), valor propuesto, justificación, referencia dentro de la fuente e impacto esperado. `manifest-diff.patch` (en la carpeta del 24-11) es el diff textual. Puntos que conviene revisar con especial cuidado:

- **IOC, dosis bajas antes/durante** (`co_ingestion: carbohydrate`, `exercise_type: endurance`): verificado solo de forma parcial, a partir de un resumen del texto. Conviene confirmarlo en la tabla de cafeína del consenso.
- **Nootropics `requires: late_phase_prolonged`**: el fabricante dice "fases finales" sin duración. El umbral de > 150 min es la política P4, no un dato de SiS. La página "Which gel when" (HTTP 405) no se pudo leer.
- **Jäger `exercise_type: any`**: según tu indicación y los puntos 8 y 13 de la posición ISSN.

## 5. Catálogo

- `catalog/ingredient-reviews-pending.md` y `.json`: las 13 revisiones pendientes.
  - 9 son sodio con unidad dudosa (valores que parecen gramos guardados en una columna de mg).
  - 1 es la contradicción del sodio del IMMUNE (#16).
  - 1 es el detalle de BCAA de REGO+.
  - 1 es la formulación no declarada del #26.
  - 2 son la cafeína de las variantes Nootropics #27 y #28.
- `catalog/product-17.md` y `.json`: BETA FUEL 80. La composición está por 100 g, mientras la ficha oficial revisada declara 80 g por porción de 82 g y 1 sobre por hora. Además, el sodio del catálogo es 0,8 frente a 0 g de sal en la ficha. Por eso el producto no es elegible hoy; el documento propone opciones, sin aplicarlas.

## 6. Contenido del ZIP

`evidence-rag-final-review.zip` (en `D:\Tesis app sis\`) contiene:

- `reports/evidence-rag-2026-11-24/` completo y `reports/evidence-rag-2026-12-01/`;
- `docs/EVIDENCE_RAG.md`;
- los 10 manifiestos v1.3 afectados;
- `services/recommendationPolicy.js`;
- el borrador de Schoenfeld (2013) y el de la ficha de ayuda de SiS;
- los registros de pruebas (ejecución parcial con la BD de test pausada y ejecución completa tras reactivarla).

Excluye `.env`, credenciales, claves, respaldos de la BD y datos de usuarios: los perfiles de las simulaciones son sintéticos, y en los registros los identificadores del proyecto de la BD aparecen redactados.
