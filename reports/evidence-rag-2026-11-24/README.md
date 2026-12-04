# Informe técnico — Auditoría final y correcciones de Evidence RAG (2026-11-24)

Ramas: backend `feature/evidence-prep` (último commit `e5f8dc4`, cambios de esta fase **sin commit**), frontend `feature/evidence-rag-ui` (último commit `cc319ba`, cambios **sin commit**). `USE_EVIDENCE_RAG=true` en el entorno principal. Sin merge a `master`.

Anexos de esta carpeta:

| Fichero | Contenido |
|---|---|
| `simulations.md` / `simulations.json` | 15 escenarios × 2 corpus con el catálogo real, Gemini y respaldo (corrida 2) |
| `llm-vs-fallback.md` | Comparación Gemini vs respaldo determinista (corridas 1 y 2) |
| `prompt-example-S04.md` | Prompt final completo enviado a Gemini (MTB 3 h, corpus propuesto) |
| `manifest-diff.patch` | Diff de los 10 manifiestos modificados (contrato v1.3, **no ingeridos**) |
| `dry-run.txt` | Dry-run de los 25 manifiestos y de los 2 borradores contra la BD principal |
| `migrations-status.txt`, `verify-integrity-main.txt` | Estado de migraciones e integridad de la BD principal |

## 1. Cambios realizados

**Backend**

- `services/evidenceEligibilityService.js` (reescrito):
  - normalización de tipo de ejercicio, modalidad, objetivo, sexo, nivel y dieta;
  - `conditionsMatch` con `exercise_type`, `min_exclusive`, `requires` y `co_ingestion`;
  - `applicabilityOf` (`direct`, `partial`, `extrapolated`);
  - `resolveDose` con tipos de objetivo (`range`, `up_to`, `at_least`, `derived`) y herencia solo desde claims aplicables;
  - conversión de unidades y unidades no soportadas documentadas;
  - redondeo seguro;
  - cafeína desconocida o contradictoria → exclusión;
  - matices clasificados por `comparator` / `outcome_domain`;
  - selección por huecos con políticas P1–P4, cafeína acumulada en porciones enteras, plan discreto con sustituciones reales, límite diario entre fases y alternativas reevaluadas en el plan completo (`coverage_loss`).
- `services/recommendationPolicy.js` (nuevo): políticas P1–P4 versionadas (`p-2026-11-24`) y notas obligatorias.
- `services/dietRules.js` (nuevo): mapa único de restricciones dietéticas (incluida "sin lactosa") para los recuperadores vectorial, estructural y SQL y para la validación final.
- `services/evidencePromptService.js` (reescrito):
  - el servidor compone instrucciones y avisos;
  - Gemini devuelve solo `explanations`;
  - validación por recomendación (refs, claim de apoyo, cantidades ajenas al plan);
  - respaldo determinista por recomendación.
- `services/evidenceRecommendationService.js`:
  - flujo "el servidor decide, Gemini explica";
  - `mode` = `llm` / `llm_partial` / `fallback` / `none`;
  - `timing_minutes = null`;
  - filas de evidencia `context`;
  - registro del error de Gemini.
- `services/retrievalService.js`: `passesHardFilters` y la ruta SQL usan `dietRules`; las cláusulas `EXISTS` van por restricción; la cafeína marcada sin cantidad no se asume 0; P2 como política.
- `db/migrations/017_claim_comparator_context.sql` (nuevo, aditiva): añade `evidence_claims.comparator` y `outcome_domain`, y el rol `context` en `recommendation_evidence`.
- Contrato v1.3 (`schema/evidence-manifest.v1.schema.json`, `scripts/lib/evidenceManifest.js`, `scripts/lib/evidenceIngest.js`).
- `models/recommendationModel.js`: la API expone la evidencia con rol `context`.
- `scripts/simulateEvidenceRag.js` (nuevo): simulaciones reproducibles con corpus actual y corpus propuesto en memoria.
- Documentación:
  - `docs/EVIDENCE_RAG.md` (nuevo): arquitectura, contrato de la API, variables de entorno y flujo legado;
  - `data/evidence/README.md` §7 reescrito;
  - `db/README.md` (017);
  - `.env.example` (`USE_EVIDENCE_RAG=true`);
  - aviso de "documento histórico" en 4 documentos antiguos que hablaban de MariaDB o de 4 recomendaciones.
- Propuestas no ingeridas: diffs v1.3 en 10 manifiestos y borradores en `data/evidence/proposals/`.

**Frontend**

- Tipos: `target.type` / `upper_orientative`, `usage_plan.discrete` / `orientative` / `policy_notes` / `optional` / `applicability`, `coverage_loss` y rol `context`.
- `recommendationSlots.ts`:
  - objetivo "hasta X (máximo orientativo)";
  - porciones por hora en promedio y porciones totales en la sesión;
  - aplicabilidad y pérdida de cobertura.
- `TrainingDetailModal.tsx`:
  - etiqueta "Apoyo opcional";
  - bloque "Aplicabilidad";
  - bloque "Criterios del sistema", separado de "Evidencia";
  - etiqueta "Contexto (no cambia la recomendación)";
  - aviso "No cubre: …" en las alternativas.

## 2. Resultados reales de las pruebas

| Suite | Resultado |
|---|---|
| Backend completo (`vitest run`, BD de test) | **216/216** (20 ficheros, 531 s) |
| Backend `test/evidence` + `test/unit` con el código final (tras corregir el validador) | **180/180** (15 ficheros) |
| Frontend completo (`jest --ci`) | **33/33** (8 suites) |
| `verifyIntegrity` (BD principal) | **37 comprobaciones correctas**, 0 fallos; migraciones 17/17 |
| Dry-run de los manifiestos v1.3 propuestos | 25/25 correctos, 0 errores; se actualizarían 23 claims (0 inserciones, 0 borrados) |
| Dry-run de los borradores | 2/2 correctos |

Pruebas nuevas o reescritas:
- `test/evidence/recommendationEligibility.test.js`: 24 pruebas (dosis, límites 59/60/150/151 min, herencia, máximo orientativo, > 60 g/h, redondeo, unidades, aplicabilidad, `requires`, sodio por fase, matices, dieta, cafeína).
- `test/evidence/recommendationSlots.test.js`: 28 pruebas (huecos, P1–P4, co-ingestión, cafeína acumulada, sustitución, cantidades enteras, límite diario, `coverage_loss`, validador de Gemini).
- `test/evidence/fixtures/corpus.js`: claims sintéticos alineados con el corpus real.
- Flujo de integración: Gemini parcialmente válido produce el mismo plan.
- `test/unit/retrievalSql.test.js`: dieta múltiple y cafeína sin cantidad.
- Frontend: hueco, plan discreto, máximo orientativo, criterios del sistema y pérdida de cobertura.

## 3. Simulaciones con el catálogo real (70 kg, perfil sintético)

Los perfiles son sintéticos y no son pruebas con deportistas reales. No se guardó nada en la BD. Las cantidades entre corchetes son porciones enteras del producto principal en la sesión.

**Corpus propuesto** (v1.3 aplicado en memoria, pendiente de tu revisión):

| Esc. | Sesión | Recomendaciones (servidor) | Cafeína | Plan Gemini = respaldo |
|---|---|---|---|---|
| S01 | Ciclismo 30 min | — (ninguna suplementación) | — | sí |
| S02 | Running 60 min | durante · fueling #25 [1]; después · proteína #11 | — | sí |
| S03 | Ciclismo 90 min | durante · fueling #25 [2]; después · proteína #11 | — | sí |
| S04 | MTB 3 h | durante · fueling #25 [2–3] + Nootropics #5 (sustituye 1 gel; fases finales); después · proteína #11 | 2,86 mg/kg | sí |
| S05 | Trail 4 h (intensidad media) | durante · fueling #25 **[1–8]** (solo "hasta 90 g/h": sin rango explícito aplicable); #5; después · proteína #11 | 2,86 mg/kg | sí |
| S06 | Resistencia 2 h, baja intensidad | durante · fueling #25 [2–3] (sin proteína ni cafeína) | — | sí |
| S07 | Fuerza 75 min, objetivo muscular | después · proteína #11 (sin geles: las guías de carbohidrato son de resistencia aeróbica) | — | sí |
| S08 | Running 90 min, calor y sudoración alta | durante · fueling #25 [2] + hidratación #36 (690 mg/L); después · proteína #11 | — | sí |
| S09 | MTB 3 h, no tolera cafeína | durante · fueling #25 [3–4]; después · proteína #11 | — | sí |
| S10 | MTB 3 h, tolerancia baja | durante · fueling #25 [3–4]; después · proteína #11 (P2) | — | sí |
| S11 | MTB 3 h, vegano + sin lactosa | durante · fueling #25 [3–4] (REGO excluido por dieta) | — | sí |
| S12 | MTB 3 h, Gemini no disponible | igual que S04 | 2,86 mg/kg | n/a (sin Gemini por diseño) |
| S13 | MTB 3 h, Gemini omite una | igual que S04; explicación determinista solo en la omitida (`llm_partial`) | 2,86 mg/kg | sí |
| S14 | MTB 3 h, referencias inválidas | igual que S04; explicación rechazada, recomendación conservada | 2,86 mg/kg | sí |
| S15 | Natación 20 min, baja intensidad | — (cero recomendaciones) | — | sí |

**Corpus actual** (claims de la BD sin v1.3): idéntico salvo en tres escenarios, que muestran exactamente lo que corrige la revisión pendiente:

| Esc. | Diferencia con el corpus propuesto |
|---|---|
| S01 (30 min) | Recibe Nootropics #5: sin `requires`, la ficha no exige ejercicio prolongado |
| S03 y S08 (90 min) | Reciben #5, y el gel #25 baja a 1 porción por la sustitución |
| S07 (fuerza) | Recibe un gel #25: los claims de carbohidrato no declaran `exercise_type` |

## 4. Prompt y comparación Gemini vs respaldo

- **Prompt completo:** `prompt-example-S04.md`. Gemini recibe los productos ya decididos, con su plan, avisos obligatorios, aplicabilidad y evidencia de apoyo, matiz y contexto. Solo puede devolver explicaciones.
- **Comparación** (`llm-vs-fallback.md`): **plan idéntico en 28/28 escenarios comparables en las dos corridas.**
  - En la corrida 2, Gemini devolvió **HTTP 429 (cuota agotada)** en 20 de 28 llamadas. Esos escenarios usaron las explicaciones deterministas sin cambiar ninguna decisión.
  - El validador detectó un falso positivo, la duración de la sesión ("180 minutos"), que ya está corregido.
  - Rechazó correctamente "3-4 horas" (reparto de tomas proteicas que no está en el plan) y una referencia inventada (`C999`).

## 5. Estado de fuentes, claims y embeddings (BD principal)

| Elemento | Estado |
|---|---|
| Fuentes | 25, todas `reviewed` (12 del fabricante) |
| Claims | 66, todos `reviewed`. Ninguno tiene todavía `comparator` / `outcome_domain`: los cambios v1.3 están solo en los manifiestos |
| Chunks | 51, todos con embedding vigente (hash coincidente) |
| Revisiones de ingredientes pendientes | 13 |
| Recomendaciones históricas | 85 intactas (81 `legacy`, 4 `evidence_rag` anteriores sin hueco); 0 alternativas |
| Borradores propuestos | Schoenfeld et al. (2013), verificado en PMC. Ficha de ayuda de SiS "Beta Fuel – Recommended use", leída. **Sin ingerir** |
| Fuentes candidatas no verificables hoy | Jeukendrup (2014): reCAPTCHA de PMC. Thomas, Erdman y Burke (2016): bloqueo de cookies de PubMed. No se crearon claims |

Lecturas de las fuentes que indicaste:
- **ISSN/Jäger:** cubre también a deportistas de resistencia (punto 13). El momento de la toma depende de la tolerancia individual (punto 8). La dosis es de 0,25 g/kg o 20–40 g por toma.
- **IOC:** las dosis bajas de cafeína (< 3 mg/kg) antes y durante el ejercicio aparecen asociadas a resistencia y a la toma con carbohidrato. Esta parte se obtuvo de un resumen y conviene verificarla en la tabla original.
- **SiS (página de ayuda):** "fases finales del ejercicio", máximo 1 porción al día, sin duración mínima. La página "Which gel when" devolvió HTTP 405, así que **no está verificada la mención a "la última hora de la carrera"**.

## 6. Migraciones y repositorios

- **Migraciones:** 17/17 en la BD principal y en la de test. La 017 se aplicó a la principal tras un respaldo verificado (`D:\Tesis app sis\backups\main-db-pre-017-2026-11-24T22-50-11-383Z.json`, sha256 comprobado, restauración probada en la BD de test y revertida).
- **Backend:** 29 ficheros modificados y 8 entradas nuevas, sin commit (incluye `reports/`, `docs/` y `data/evidence/proposals/`). `.env` intacto, con `USE_EVIDENCE_RAG=true`.
- **Frontend:** 4 ficheros modificados, sin commit.

## 7. Flujo final del recomendador

Detallado en `docs/EVIDENCE_RAG.md` §1:

1. Normalización de perfil y sesión.
2. Candidatos híbridos con filtros duros comunes.
3. Elegibilidad: claim revisado aplicable → rol → filtros → cantidad útil según el tipo de objetivo → ficha oficial → aplicabilidad → matices de la misma pregunta → puntuación.
4. Similitud solo como último desempate.
5. Huecos con P1–P4, cafeína acumulada, plan discreto y alternativas. Aquí el servidor ha decidido todo.
6. Contexto y prompt.
7. Gemini explica.
8. Validación por recomendación.
9. Persistencia trazable.

## 8. Limitaciones restantes

1. **Cambios v1.3 sin ingerir.** Mientras no los apruebes, la BD funciona con los claims anteriores (ver las diferencias del corpus actual en §3). Para activarlos: aprobar el diff → `ingestEvidence --confirm` (no hace falta regenerar embeddings: los chunks no cambian).
2. **Ejercicio prolongado de intensidad media (S05).** El corpus revisado solo tiene el máximo orientativo de AIS ("hasta 90 g/h") para más de 2,5 h. Por eso el plan va de 1 a 8 geles, sin un mínimo de la evidencia. Jeukendrup (2014) o Thomas (2016) podrían aportar bandas por duración, pero no se pudieron verificar.
3. **Umbrales de las políticas.** Son heurísticas documentadas, no conclusiones científicas: P1 (60 min, intensidad), P2 (50 mg), P4 (> 150 min, porque el fabricante no fija duración). También son heurísticas los pesos de aplicabilidad (1,0 / 0,9 / 0,7) y de ranking.
4. **Unidades no soportadas.** `g/kg/h` (recuperación rápida de glucógeno, que exige saber si hay poco tiempo entre sesiones) y `g/kg/día` no generan recomendaciones.
5. **IOC, dosis bajas durante el ejercicio.** El contexto (resistencia y toma con carbohidrato) está verificado solo de forma parcial.
6. **Producto 17 (BETA Fuel 80).** Sigue sin cantidad por porción (base `per_100g`). Quedan 13 revisiones de ingredientes pendientes, y el sodio de los productos 35 y 16 sin revisar.
7. **Cuota de Gemini.** Limita cuántas explicaciones del modelo se pueden evaluar en una sesión. No afecta a las decisiones.
8. **Similitud vectorial.** Depende del servicio de embeddings. Si falla, el ranking pierde solo el último desempate; con los mismos resultados de recuperación, el plan es reproducible.
9. **Datos de la app.** No registra ingesta diaria, sudor salado ni el tiempo de recuperación entre sesiones: la proteína y la cafeína se presentan como apoyo opcional.
