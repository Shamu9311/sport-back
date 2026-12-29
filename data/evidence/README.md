# Base de evidencia científica — contrato y guía de curación

> Estado: **preparación**. La capa no participa en las recomendaciones (`USE_EVIDENCE_RAG=false`).
> Esquema: migraciones `008_ingredients.sql`, `009_evidence_model_v2.sql` y `010_evidence_views_and_rls.sql`.

## 1. Estructura de carpetas

```
data/evidence/
  ingredients.json                     catálogo versionado de ingredientes (incluye carbohydrate y protein)
  formulations.json                    formulaciones (p. ej. maltodextrin_fructose_1_0_8)
  schema/evidence-manifest.v1.schema.json   contrato JSON (JSON Schema 2020-12, validado con ajv)
  examples/                            un manifiesto válido por tipo (SOLO para pruebas; prefijo "example-")
  sources/                             manifiestos reales curados (uno por fuente)
```

## 2. Flujo de trabajo

```bash
node scripts/normalizeIngredients.js --dry-run
node scripts/normalizeIngredients.js --confirm
node scripts/ingestEvidence.js data/evidence/sources/ --dry-run
node scripts/ingestEvidence.js data/evidence/sources/ --confirm
node scripts/generateEvidenceEmbeddings.js --confirm
node scripts/verifyIntegrity.js
```

1. **Normalizar los ingredientes del catálogo.** El `--dry-run` muestra qué se mapea y qué queda para revisión; `--confirm` lo escribe. Requiere la migración 008.
2. **Curar un manifiesto por fuente** en `sources/<source_key>.json`, con `review_status: "draft"`.
3. **Validar y simular la ingesta** con `--dry-run`: se valida todo y la transacción termina en ROLLBACK.
4. **Revisar el manifiesto** y pasarlo a `review_status: "reviewed"`, con `reviewed_by` y `reviewed_at`.
5. **Ingerir** con `--confirm`. Es idempotente y además genera los embeddings.
6. **Reintentar embeddings pendientes** con `generateEvidenceEmbeddings.js`, si alguno falló.
7. **Verificar la integridad** con `verifyIntegrity.js`.

Para escribir en la BD principal, los scripts exigen `--confirm`. Los manifiestos `example-*` solo se aceptan en la BD de test o con `--allow-examples`.

## 3. Contrato del manifiesto (v1.1; ampliaciones v1.2 y v1.3 en §7.8)

| Bloque | Contenido |
|---|---|
| `schema_version` | `"1.0"` o `"1.1"` (v1.1 es compatible: los manifiestos 1.0 siguen siendo válidos) |
| `source` | Metadatos de la fuente. Obligatorios: `source_key`, `source_type`, `title` y al menos uno de `doi`, `pmid`, `url` |
| `chunks[]` | Fragmentos curados: `chunk_key`, `section`, `content`; opcionales `heading`, `page`, `paragraph`, `content_kind` |
| `claims[]` | Afirmaciones estructuradas: `claim_key`, `claim_type`, `effect_direction`, `result_summary`, más los campos que la fuente informe |
| `product_relations[]` | Producto ↔ evidencia con `relation_type` y `rationale` obligatoria |
| `product_ingredients[]` | Composición declarada; **solo** en `manufacturer_specification` del propio producto |

Reglas clave:
- **No inventar.** Un campo que la fuente no informa se **omite**.
- Todas las referencias usan **claves naturales**: código de ingrediente o formulación, `product_id` del catálogo, `chunk_key`, `claim_key`.
- La identidad de una fuente es `source_key`. DOI y PMID son únicos entre fuentes; una fuente sin DOI (consensos, AIS, páginas oficiales) es válida con URL.
- El manifiesto es la fuente de verdad **de su fuente**: los chunks, claims o relaciones que se quiten del archivo se eliminan al volver a ingerir.

### 3.1 Tipos y categorías de fuente

`source_category` se deriva de `source_type` y no se puede editar:

| `source_category` | `source_type` |
|---|---|
| `scientific_evidence` | `meta_analysis`, `systematic_review`, `randomized_controlled_trial`, `crossover_trial`, `non_randomized_trial`, `observational_study`, `narrative_review`, `other` |
| `official_guideline` | `consensus`, `position_stand`, `guideline`, `official_framework` |
| `manufacturer_specification` | `manufacturer_specification` |

Una **especificación del fabricante** es válida para composición, cantidades, ingredientes, información nutricional e instrucciones oficiales. **Nunca es evidencia independiente de eficacia.**
- Solo admite claims `composition` y `usage_instruction`; lo exigen el schema, un trigger y `verifyIntegrity`.
- Su `evidence_level` puede quedar **vacío**, incluso cuando está `reviewed`.

### 3.1.1 Sujeto del claim (v1.1)

Cada claim se refiere a un **sujeto**: `ingredient`, `formulation` o `product_id`. Excepciones:

| `claim_type` | ¿Puede no tener sujeto? |
|---|---|
| `dosage_guideline`, `timing_guideline` | Sí (guías generales) |
| `usage_instruction` | **Solo** si la fuente es `scientific_evidence` u `official_guideline`: orientaciones prácticas generales (p. ej. *food-first*, evaluación individual antes de suplementar) |
| `usage_instruction` en `manufacturer_specification` | **No**: exige `product_id` y/o `ingredient` (una formulación sola no basta) |
| `efficacy`, `safety`, `mechanism`, `composition` | No |

Lo aplican el JSON Schema, las reglas de `evidenceManifest.js`, el CHECK `evidence_claims_subject` + el trigger `evidence_claims_rules` (migración 011) y `verifyIntegrity`. Un `usage_instruction` general no evalúa efectos (`effect_direction: not_applicable`) y no justifica momentos de consumo.

### 3.2 `effect_direction`

| Valor | Uso |
|---|---|
| `positive` / `negative` | Efecto favorable / desfavorable reportado |
| `neutral` | Se evaluó y **no hubo diferencia**. La falta de significancia nunca se registra como `negative` (regla validada) |
| `mixed` | Resultados contradictorios |
| `insufficient` | Se evaluó o discutió una cuestión científica, pero la evidencia es insuficiente |
| `not_applicable` | **Obligatorio** en `composition` y `usage_instruction`, y **prohibido** en cualquier otro tipo de claim |

### 3.3 Timing (`timing_context[]`)

Valores posibles: `pre`, `during`, `post`, `daily_chronic`, `flexible`, `not_specified`. Un claim puede tener varios (`["pre","during"]`); `not_specified` no se combina con otros.

`timing_evidence_strength` mide cuánto respalda la fuente **el momento**:
- **`strong`:** la fuente compara directamente distintos momentos.
- **`moderate`:** el momento forma parte del protocolo eficaz, pero no se comparó con otros.
- **`limited`:** el momento se infiere o el respaldo es débil.
- **`not_assessed`:** el momento no se evaluó (valor por defecto).

**Regla para la fase siguiente** (documentada; la aplica la vista `v_claim_timing_support`, pero ningún servicio la usa todavía):
- **`strong` y `moderate` pueden justificar un momento de consumo.** Además deben cumplirse todas estas condiciones: claim y fuente `reviewed`, fuente que no sea del fabricante, claim de eficacia o guía, resultado `positive` o `mixed` y un momento concreto (`pre`, `during`, `post` o `daily_chronic`).
- **`limited` y `not_assessed` se conservan para trazabilidad, pero no hacen elegible ningún momento.**
- **`flexible` y `not_specified` no generan un momento.**
- **`daily_chronic` nunca se deriva de que un producto pertenezca a una categoría "diario".** Solo puede salir de un claim revisado con respaldo suficiente para consumo crónico; la vista no consulta `product_categories`.
- Las instrucciones del fabricante pueden informar la dosis o la forma de uso, pero no crean elegibilidad.

### 3.4 Relaciones producto ↔ evidencia (grado de indirección)

| `relation_type` | Significado | Requisito |
|---|---|---|
| `direct_product` | La fuente estudió **ese producto** | Claim `product_specific` del mismo producto; no puede ser del fabricante |
| `formulation` | La fuente estudió la formulación que el producto declara | El producto tiene esa formulación (`product_formulations`) |
| `ingredient` | La fuente estudió un ingrediente que el producto contiene | `product_ingredients` contiene el ingrediente |
| `category` | Guía general sobre una categoría de suplementos | El producto pertenece a la categoría |
| `manufacturer_specification` | Ficha oficial del producto | La fuente es del fabricante |

Evidencia sobre un ingrediente **no demuestra** la eficacia de un producto que lo contiene: la relación conserva su grado de indirección. La vista `v_product_evidence_derived` combina relaciones explícitas y derivadas con `indirection_rank` (1 = estudio del producto … 5 = fabricante).

## 4. Niveles de evidencia (escala operativa de esta investigación)

> Clasificación **operativa propia** de esta tesis. **No es GRADE** ni una escala clínica estandarizada.
> Se guardan tres dimensiones separadas: `evidence_level` (calidad de la fuente), `evidence_strength` (fuerza del claim) y `timing_evidence_strength` (respaldo del momento).

| Nivel | Criterio base | Código |
|---|---|---|
| **A** | Meta-análisis o revisión sistemática con búsqueda explícita y reproducible que incluye ≥ 2 ECA | A1 |
| | Consenso, posición o guía de un organismo reconocido (ISSN, IOC, ACSM, AIS, EFSA, autoridad sanitaria) con método de revisión declarado | A2 |
| **B** | ECA o cruzado aleatorizado y controlado (placebo o comparador), revisado por pares, con `n` reportado | B1 |
| | Revisión sistemática que solo incluye estudios no aleatorizados | B2 |
| **C** | Ensayos no aleatorizados, estudios observacionales o revisiones narrativas | C1 |
| | Fuente A o B degradada (ver abajo) | C2 |
| **D** | Opinión de expertos, documentos no revisados por pares, resúmenes de congreso, evidencia insuficiente | D2 |
| (vacío o D) | Especificación del fabricante: no se clasifica como evidencia de eficacia | D1 |

**Degradaciones:** un nivel cada una, acumulables y como mínimo hasta C para fuentes científicas. Se registran en `evidence_level_rationale`.
1. **Riesgo de sesgo alto:** sin aleatorización o cegamiento cuando aplica, pérdidas > 20 % o análisis inadecuado.
2. **Imprecisión:** `n < 10` en total en un ECA o cruzado, o intervalos muy amplios declarados.
3. **Indirección:** población no deportista, dosis o forma distinta, o un resultado sustituto lejano del rendimiento.

**No degradan:**
- La financiación de la industria o los conflictos de interés: se registran en `funding`, `industry_funded`, `conflict_of_interest` y `conflict_of_interest_notes`, pero no invalidan el estudio.
- La dirección del resultado: los estudios neutros y negativos se conservan con el mismo criterio de calidad.

`evidence_strength` (claim) puede ser **menor** que el nivel de la fuente, por ejemplo en un subanálisis o un resultado secundario.

## 5. Chunking y licencias

- Los fragmentos llegan **curados**, con sección, encabezado y página. El script no extrae PDFs.
- **Unidades de significado:**
  - abstract;
  - métodos relevantes (participantes, dosis, timing, protocolo);
  - resultados por apartado;
  - discusión o conclusión por idea;
  - cada enunciado de una guía;
  - tablas serializadas a texto;
  - en fichas del fabricante, composición e instrucciones por separado.
- Un fragmento de más de unos 600 tokens se divide **por párrafos** dentro del mismo encabezado. Las claves resultantes son `chunk_key.1`, `.2`, y se conserva la procedencia.
- `content_hash` es el sha256 del contenido normalizado (NFC, espacios colapsados). Si cambia, el embedding se regenera.
- **`content_kind`:** `verbatim` (literal), `excerpt` (extracto breve) u `own_summary` (resumen propio).
- **Fuentes sin licencia abierta:** solo metadatos, abstract cuando pueda almacenarse legítimamente, extractos breves y resúmenes propios. **Nunca el texto completo.** La validación rechaza texto `verbatim` fuera del abstract cuando `open_access: false`.

## 6. Embeddings

- Se usa `gemini-embedding-001`, `outputDimensionality: 768`, `taskType: RETRIEVAL_DOCUMENT`.
- Solo se generan los chunks sin vector, con contenido cambiado o con un vector de otro modelo; se valida dimensión 768 y norma > 0.
- Las fuentes `retired` se omiten.
- La búsqueda usa `<=>` con índice HNSW y la vista `v_retrievable_evidence_chunks`, que solo incluye `reviewed`.

## 7. Evidence RAG en el recomendador (`USE_EVIDENCE_RAG=true`, flujo principal)

Evidence RAG es el flujo principal del proyecto (`USE_EVIDENCE_RAG=true` en el entorno principal). Con `false` se conserva el flujo **anterior** (legado: `services/llmService.js` + `retrievalService.js`, número fijo de recomendaciones), sin cambios, solo por compatibilidad y para comparar. Arquitectura completa, contrato de la API y variables de entorno: [`docs/EVIDENCE_RAG.md`](../../docs/EVIDENCE_RAG.md).

```
perfil + sesión → candidatos (top-K vectorial ∪ estructurales, mismos filtros duros)
  → elegibilidad: claim revisado APLICABLE → rol funcional → dieta/cafeína → cantidad útil → ficha oficial → ranking
  → huecos fase + función (políticas P1–P4, cafeína acumulada, plan discreto, alternativas)   ← el SERVIDOR decide
  → contexto con refs (P/C/S/K) → Gemini redacta SOLO las explicaciones                       ← Gemini explica
  → validación por recomendación (respaldo determinista solo para la explicación inválida) → recommendation_evidence
```

### 7.1 Orden de decisión (`services/evidenceEligibilityService.js`)

1. **Claim científico o de guía `reviewed`** (fuente `reviewed`, no fabricante) que habilite nutriente + momento (solo `strong`/`moderate`, vista `v_claim_timing_support`) **y que aplique a la sesión** (§7.3).
2. **Rol funcional compatible** (`product_type_functional_roles` + `functional_role_nutrients`, `v1.0`). Restringe; nunca habilita.
3. **Filtros duros**, repetidos aquí aunque los apliquen los recuperadores: restricciones dietéticas (mapa único `services/dietRules.js`, incluida "sin lactosa"), tolerancia a la cafeína y cafeína **desconocida o contradictoria** (no se asume 0: el producto se excluye).
4. **Cantidad útil** según el tipo de objetivo (§7.2), con conversión de unidades (g/mg/µg; dimensiones distintas no se comparan).
5. **Ficha oficial revisada del fabricante**: confirma o restringe forma, frecuencia y condiciones necesarias (`requires`). Nunca demuestra eficacia.
6. **Ranking**: nivel × relación × fuerza del timing × dirección × condiciones × aplicabilidad × similitud; resta solo la evidencia neutral/negativa que responde a la **misma pregunta** (§7.4); `cadence_unverified` pesa menos. Los pesos son **heurísticas del recomendador**, no probabilidades científicas.

### 7.2 Dosis: tipos de objetivo

| Tipo | Significado | Uso |
|---|---|---|
| `range` | Rango explícito del claim (p. ej. 30–60 g/h) | Objetivo del plan |
| `up_to` | Solo un máximo orientativo ("hasta 90 g/h") | Nunca es un objetivo obligatorio. En tasas por hora se muestra "hasta X porciones/h"; en dosis por toma, por kg o por concentración no justifica una cantidad útil (no es elegible) |
| `at_least` | Solo mínimo | Objetivo con límite superior en la cadencia oficial |
| `derived` | Dosis tomada de otro claim revisado que **también aplica a la sesión** (misma fuente; para dosis por toma, el mínimo eficaz puede venir de otro claim aplicable, banda contextual) | Objetivo del plan |

- **Nunca se heredan dosis de claims no aplicables** (otra banda de duración, otro tipo de ejercicio, otro momento). La dosis de sodio de 500–700 mg/L es solo "durante": no se traslada a antes ni después.
- **Carbohidrato por hora**: si hay un rango explícito aplicable, se usa; un "hasta X" aplicable se muestra aparte como máximo orientativo. Más de 60 g/h solo con una formulación de varios carbohidratos **declarada por el producto y habilitada por un claim revisado** para esa fase.
- **Límites de duración**: `min_exercise_minutes` y `max_exercise_minutes` son inclusivos; `min_exclusive: true` expresa "más de X" (AIS "> 2.5 h").
- **Redondeo seguro**: precisión completa interna; al mostrar, el mínimo se redondea hacia arriba y el máximo hacia abajo (nunca por encima de la dosis ni de la cadencia).
- **Unidades no soportadas** (documentadas, no generan recomendaciones): `g/kg/h` (p. ej. recuperación rápida de glucógeno de Kerksick: requiere saber si hay un intervalo corto entre sesiones, dato que la app no registra) y `g/kg/día` (ingesta diaria total, no una toma).

### 7.3 Aplicabilidad contextual

Datos usados (ya existentes en perfil y sesión): tipo de sesión (`fuerza`, `hiit`, `cardio`…), modalidad (`sport_type` agrupado: ciclismo, carrera, triatlón, natación, fuerza), duración, intensidad, ambiente, sudoración, objetivo, sexo y nivel de actividad. No se piden datos nuevos.

| Nivel | Cuándo | Efecto (heurística) |
|---|---|---|
| `direct` | Población y contexto dentro del alcance de la fuente. Una guía general sin deporte concreto es directa para los tipos de ejercicio de su alcance | peso 1.0 |
| `partial` | Diferencias relevantes que limitan la aplicación (estudio en ciclistas aplicado a carrera, solo hombres, solo entrenados) | peso 0.9 y nota visible |
| `extrapolated` | Hay que extrapolar fuera del contexto estudiado (otro tipo de ejercicio, o tipo de sesión no confirmable) | peso 0.7, banda contextual y nota |
| `not_applicable` | Una condición necesaria no se cumple (`exercise_type` distinto, `requires` no evaluable, duración, intensidad…) | no habilita |

Las características de la muestra (sexo, nivel) nunca son restricciones absolutas. Las notas libres (`conditions.notes`) son orientativas: las condiciones **necesarias** se declaran con `requires` y, si no se pueden evaluar, el claim no se aplica.

### 7.4 Matices: misma pregunta científica

Contrato v1.3: `comparator` (`placebo_or_none`, `other_form`, `other_dose`, `other_timing`, `other_formulation`) y `outcome_domain` (`performance`, `metabolic`, `gi_tolerance`, `recovery`, `hydration`, `body_composition`, `health`).

- **Penaliza** solo la evidencia neutral/negativa/insuficiente que compara con placebo o sin ingesta, en el **mismo dominio** que la evidencia de apoyo, con población, contexto y dosis compatibles.
- **El resto es contexto** (rol `context` en `recommendation_evidence`): se muestra sin penalizar. Ejemplo: Hearris et al. (2022) no encontró diferencias entre gel, bebida y chew; eso no es evidencia contra la eficacia del carbohidrato.
- Un claim sin `comparator` no penaliza (no se puede saber a qué pregunta responde).

### 7.5 Huecos, políticas y plan completo

Huecos = fase + función neutra (`fueling`, `protein_support`, `hydration`, `caffeine`, `supplementation`): 1 principal por hueco, hasta 2 alternativas (no cuentan), máximo 5 principales; un producto que cubre varias funciones con el **mismo plan** ocupa todos esos huecos como una recomendación (`also_covers`). Un producto no aparece dos veces en la misma fase.

**Políticas operativas** (`services/recommendationPolicy.js`, versión `p-2026-12-29`, guardada en `usage_plan.policy_version`; las recomendaciones sin ese campo son anteriores). Son decisiones del sistema, no conclusiones de las fuentes; se guardan en `usage_plan.policy_notes` y la UI las muestra aparte ("Criterios del sistema"):

| Política | Regla | Justificación del umbral |
|---|---|---|
| **P1 proteína** | Máx. 1 toma por sesión, preferentemente después; nunca tras una sesión corta (< 60 min) o ligera de resistencia aeróbica salvo objetivo muscular/recuperación; "antes" solo en fuerza/HIIT o con objetivo muscular y si no hay opción después. Se presenta como apoyo **opcional** | 60 min = duración mínima que el corpus usa para la nutrición intra-sesión (AIS/Kerksick). Jäger/ISSN cubre también a deportistas de resistencia y prioriza la ingesta diaria total |
| **P2 tolerancia baja a cafeína** | Máx. 50 mg por porción **y** por sesión; nunca se recomienda un producto por su cafeína | Política conservadora del sistema, no umbral científico |
| **P3 hueco de cafeína** | Solo con objetivo de rendimiento/resistencia, intensidad media o alta y evidencia aplicable; es opcional y nunca se llena solo porque haya un producto elegible | El claim IOC de dosis bajas antes/durante conserva su contexto (resistencia, junto con carbohidrato: `co_ingestion`) |
| **P4 "fases finales de ejercicio prolongado"** | Las fichas que lo exigen (`requires: late_phase_prolonged`) solo se habilitan con > 150 min | El fabricante no fija una duración; se adopta el límite del corpus para ejercicio prolongado (AIS "> 2.5 h") |
| **P8 hidratación contextual** | Un producto de hidratación con respaldo contextual y cadencia no verificada es **opcional**: máx. 1 porción, consumo flexible durante el ejercicio (P5 no lo reparte), sin plazo ni recordatorios | Decisión operativa conservadora, no un claim. No cambia elegibilidad, sodio ni concentración. `usage_plan.preparation` separa el volumen de preparación de las necesidades totales. No se aplica a bebidas de carbohidrato con cadencia verificada |

P5–P7 (tiempos) están documentadas en el propio archivo de políticas.

**Normalización de entradas** (`services/inputNormalization.js`): única fuente de equivalencias app → BD → motor para la sesión y el perfil. Un valor desconocido devuelve 400; un dato no informado queda como desconocido en el motor, nunca como "bajo".

**Cafeína acumulada**: porciones enteras de todos los principales y fases, frente al máximo de los claims aplicables a esos momentos (sin frontera fija). Si las porciones necesarias para el objetivo la superan, el producto se descarta (y no se ofrece como alternativa); si solo la supera el extremo alto, se limita el número de porciones. Nota obligatoria: las dosis ergogénicas no son límites universales de seguridad.

**Plan discreto y coherente**: porciones/h = objetivo ÷ g por porción (promedio) y, además, porciones **enteras** en la sesión dentro del objetivo total, descontando el carbohidrato de los productos complementarios de la misma fase (p. ej. un gel con cafeína que sustituye a un gel). Si no existe una cantidad entera viable, el producto no se recomienda. El límite diario de la ficha se suma entre fases. Las alternativas se reevalúan dentro del plan completo (cafeína, cadencia, coherencia) y avisan si pierden una función (`coverage_loss`).

### 7.6 El servidor decide; Gemini explica

`services/evidencePromptService.js`. El servidor fija productos, alternativas, fases, cantidades, intervalos, objetivos, **instrucciones** (plan + ficha oficial) y **avisos obligatorios**; `timing_minutes` es `null` salvo dato estructurado. Gemini recibe esas decisiones y devuelve solo `{ explanations: [{ product_ref, explanation, evidence }] }`. Cada explicación se valida por separado (refs existentes y del producto, al menos un claim de apoyo, sin cantidades que no figuren en el plan o la evidencia citada); si falta o es inválida, se usa la explicación determinista **solo para esa recomendación**. El conjunto de recomendaciones, cantidades y fases es idéntico con Gemini válido, parcialmente válido o no disponible (`mode`: `llm`, `llm_partial`, `fallback`).

### 7.7 Trazabilidad

- `recommendation_evidence`: `role` ∈ `supports`, `caveat`, `context`, `dose_reference`, `usage_constraint` (017). El fabricante solo como `usage_constraint` (trigger).
- `recommendations`: `evidence_mode`, `cadence_status`, `evidence_note` (014); `functional_role`, `also_covers`, `target` (con `type` y `upper_orientative`) y `usage_plan` (con `discrete`, `orientative`, `policy_notes`, `optional`, `applicability`) (016); `recommendation_alternatives` (016).
- `evidence_claims.comparator` / `outcome_domain` (017).
- `training_sessions.recommendation_status` (`pending`, `ready`, `none`, `failed`).

### 7.8 Contrato v1.3

Añade `conditions.exercise_type`, `conditions.min_exclusive`, `conditions.requires` (`short_recovery_window`, `late_phase_prolonged`), `conditions.co_ingestion` (`carbohydrate`), `conditions.final_window_minutes` (ventana orientativa al final de la sesión declarada por la fuente) y los campos de claim `comparator` y `outcome_domain`. Exigen `schema_version: "1.3"`. v1.2 (`sweat_loss`, `any_of`) sigue vigente.

- Un claim de consenso o de posición general no lleva `comparator`: solo se declara cuando el claim es una comparación específica verificada (p. ej. formatos en Hearris, formulaciones en O'Brien).
- Una guía de dosis sin cifra (`dosage_guideline` sin dosis, p. ej. AIS 45–75 min "cantidades pequeñas o enjuague") nunca hereda una dosis de otro claim: queda como contexto y no genera recomendaciones.
- Los objetivos de una fuente de nivel C enmarcados en competición (Vitale y Getzin 2019, 60–70 g/h > 2.5 h) se muestran como **objetivo contextual** aparte del rango principal, no obligatorio; solo con intensidad alta (proxy operativo documentado: la app no distingue entrenamiento de competición).

### 7.9 Estado del corpus (ingesta definitiva del 2026-12-02)

- Contrato v1.3 **ingerido**: 23 claims actualizados en 10 manifiestos, 2 claims nuevos de AIS (45–75 min, contexto) y la fuente nueva **Vitale y Getzin (2019)** (nivel C, 3 claims; `batch3/`).
- Total: 26 fuentes y 71 claims revisados; 55 fragmentos con embedding vigente (solo se generaron los 4 fragmentos nuevos).
- Fuentes candidatas **no incorporadas** (no se pudieron verificar los originales): Jeukendrup (2014), Thomas, Erdman y Burke (2016). Schoenfeld et al. (2013) y la ficha de ayuda de SiS (en-GB) quedan como borradores en `proposals/`.
- Instrucciones del fabricante verificadas: ventana de la última hora de BETA Fuel + Nootropics confirmada el 2026-12-01 en el centro de ayuda oficial ("Beta Fuel vs Nootropics").
