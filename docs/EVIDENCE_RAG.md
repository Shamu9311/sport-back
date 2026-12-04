# Evidence RAG — arquitectura, contrato de la API y configuración

Estado: versión congelada para la evaluación experimental de la tesis (política `p-2026-11-24`, contrato de manifiestos v1.3 ingerido el 2026-12-02, migraciones 001–018; 26 fuentes y 71 claims revisados). Base de datos: **PostgreSQL 17 en Supabase + pgvector** (el esquema MariaDB/MySQL solo se conserva como origen histórico del catálogo en `db/legacy-mariadb/` y en los scripts de importación).

## 1. Flujo final del recomendador

`services/trainingRecommendationService.js` → `services/evidenceRecommendationService.js` (con `USE_EVIDENCE_RAG=true`):

1. **Normalización** de perfil y sesión (`normalizeSession`): duración, intensidad, ambiente, tipo de ejercicio (fuerza / HIIT / resistencia aeróbica), modalidad, peso, tolerancia a la cafeína, sudoración, objetivo, sexo, nivel de actividad y restricciones dietéticas.
2. **Candidatos híbridos**: top-20 vectorial (pgvector, embeddings de producto) ∪ candidatos **estructurales** (tipo con rol funcional compatible y nutriente/formulación habilitados por un claim revisado). Los mismos filtros duros en todos los recuperadores (vectorial, estructural y SQL de respaldo): dieta (`services/dietRules.js`), cafeína (`passesHardFilters`) y feedback negativo.
3. **Elegibilidad** por producto × fase × nutriente (`computeEligibility`): claim revisado **aplicable** → rol funcional → filtros duros (de nuevo) → cantidad útil según el tipo de objetivo (`range`, `up_to`, `at_least`, `derived`) → ficha oficial del fabricante (cadencia y condiciones necesarias) → aplicabilidad (`direct`, `partial`, `extrapolated`) → matices de la misma pregunta científica → puntuación.
4. **Similitud semántica** (pgvector sobre chunks revisados de los sujetos implicados): solo afecta al último criterio de desempate.
5. **Selección por huecos** (`selectSlots`): fase + función; políticas P1–P4 (`services/recommendationPolicy.js`); cafeína acumulada de todas las porciones y fases; plan discreto coherente (sustituciones reales, límites diarios); hasta 2 alternativas reevaluadas en el plan completo; máximo 5 principales. **Aquí termina la decisión nutricional.**
6. **Contexto y prompt** (`services/evidencePromptService.js`): refs cortas (P/C/S/K), instrucciones y avisos ya fijados por el servidor.
7. **Gemini** (`gemini-3.5-flash-lite` desde el 2026-12-02; antes `gemini-2.5-flash-lite`, retirado para proyectos nuevos de Google AI Studio) redacta solo las explicaciones. Si no está disponible, todas las explicaciones son deterministas.
8. **Validación por recomendación**: refs válidas y del producto, al menos un claim de apoyo, sin cantidades ajenas al plan. Una explicación inválida se sustituye por la determinista solo en esa recomendación.
9. **Persistencia** en una transacción: `recommendations` (+ `recommendation_evidence`, `recommendation_alternatives`) y `training_sessions.recommendation_status`.

Con `USE_EVIDENCE_RAG=false` se ejecuta el **flujo anterior (legado)**: recuperación vectorial/SQL + `llmService.getRecommendationsFromLLM` con un número fijo de recomendaciones. Se conserva sin cambios para compatibilidad con las recomendaciones históricas y para comparación experimental; no usa la capa de evidencia.

## 2. Contrato de la API

`GET /api/training/:id/recommendations` → `{ data: Recommendation[], meta? }`

| Campo | Tipo | Notas |
|---|---|---|
| `recommendation_id`, `product_id`, `product_name`, `image_url` | — | Producto principal |
| `consumption_timing` | `antes \| durante \| despues \| diario` | Fase |
| `role` (= `functional_role`) | `fueling \| hydration \| protein_support \| caffeine \| supplementation` | Función del hueco. `null` en recomendaciones del flujo legado |
| `also_covers` | `string[]` | Otras funciones de la fase cubiertas con el mismo plan |
| `target` | `{ nutrient, type, min, max, unit, tier, upper_orientative }` | Objetivo del claim. `type`: `range`, `up_to`, `at_least`, `derived` |
| `usage_plan` | objeto | Plan del servidor: `type` (`rate`/`servings`), `servings_per_hour_min/max` (promedio), `interval_minutes_min/max`, `discrete` (porciones enteras, totales y complementos), `includes` / `replaces` (sustituciones), `caffeine` (de todas las porciones), `orientative`, `applicability`, `policy_notes`, `optional`, `text` |
| `recommended_quantity`, `consumption_instructions` | texto | Compuestos por el servidor (nunca por el LLM) |
| `timing_minutes` | `null` | El servidor no inventa minutos que la evidencia o la ficha no estructuran |
| `cadence_status` | `cadence_verified \| cadence_unverified` | |
| `evidence_note` | texto | Avisos obligatorios del servidor |
| `feedback_notes` | texto | Explicación (LLM validada o determinista) |
| `evidence[]` | `{ source_id, title, year, source_type, source_category, summary, doi, url, role }` | `role`: `supports`, `caveat`, `context`, `usage_constraint`. Sin similitud ni datos técnicos |
| `alternatives[]` | `{ product_id, product_name, image_url, cadence_status, usage_plan, reason, coverage_loss? }` | En lugar de, no además. No cuentan en el máximo |
| `evidence_mode` | `legacy \| evidence_rag` | |

`meta` (solo Evidence RAG): `{ recommendation_status: pending|ready|none|failed, recommendation_note, caffeine_total: { mg_min, mg_max, mg_per_kg_min, mg_per_kg_max } }`.

`POST /api/recommendations` (Evidence RAG): `{ data: { recommendations, omitted_phases, caffeine_total } }`.

## 3. Variables de entorno

| Variable | Valor principal | Uso |
|---|---|---|
| `USE_EVIDENCE_RAG` | `true` | Flujo principal. `false` = flujo legado |
| `DATABASE_URL` / `TEST_DATABASE_URL` | Supabase | BD principal / BD de test (`NODE_ENV=test` usa siempre la de test) |
| `DATABASE_SSL`, `DATABASE_SSL_CA`, `DB_POOL_MAX` | — | Conexión |
| `GEMINI_API_KEY`, `LLM_PROVIDER=gemini` | — | Explicaciones (Evidence RAG) y flujo legado. Clave de un proyecto dedicado a la evaluación de la tesis |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` (por defecto) | Modelo de las explicaciones; no cambia el prompt ni las decisiones del servidor |
| `EMBEDDING_MODEL` | `gemini-embedding-001` | Embeddings de 768 dimensiones |
| `USE_VECTOR_SEARCH` | `true` | Recuperación vectorial de productos |
| `MOCK_LLM`, `MOCK_EMBEDDINGS`, `MOCK_LLM_DELAY_MS` | `false` | Solo pruebas |
| `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN`, `NODE_ENV` | — | Aplicación |

## 4. Reproducibilidad

- Con los mismos datos y los mismos resultados de recuperación, las recomendaciones, cantidades y fases son idénticas con Gemini disponible, parcialmente válido o no disponible (`scripts/simulateEvidenceRag.js` lo comprueba escenario por escenario).
- Las explicaciones pueden variar; las decisiones nutricionales no.
- La similitud vectorial depende del servicio de embeddings: si no está disponible, el ranking se calcula sin similitud (solo afecta al último desempate).

## 5. Limitaciones conocidas

Ver el informe técnico más reciente en `reports/` y `data/evidence/README.md` §7.9 (cambios v1.3 pendientes de revisión e ingesta, fuentes candidatas, unidades no soportadas).
