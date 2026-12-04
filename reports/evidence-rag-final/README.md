# Informe técnico definitivo — Evidence RAG (versión congelada para la tesis)

Fecha de cierre: 2026-12-02. Backend `feature/evidence-prep` y frontend `feature/evidence-rag-ui`, **sin commit de esta fase y sin merge**. `USE_EVIDENCE_RAG=true` es el flujo principal.

## 1. Conteos finales de la BD principal (PostgreSQL 17 + pgvector, Supabase)

| Elemento | Valor |
|---|---|
| Migraciones aplicadas | **18/18** (001–018) |
| Fuentes de evidencia | **26**, todas `reviewed`. 14 científicas o de guía y 12 fichas del fabricante |
| Claims | **71**, todos `reviewed`. 5 con `comparator` (Hearris ×3, O'Brien ×2) y 27 con `outcome_domain` |
| Fragmentos | **55**, todos con embedding vigente (`gemini-embedding-001`, 768 dimensiones). En la ingesta solo se generaron los 4 nuevos |
| Productos activos / embeddings de producto | 50 / 50 |
| Ingredientes / filas de composición | 38 / 205 |
| Revisiones de ingredientes pendientes | 13 (documentadas; ver §8) |
| Recomendaciones históricas | 85 intactas (81 `legacy`, 4 `evidence_rag` anteriores) |
| `verifyIntegrity` | **37/37** comprobaciones correctas (`verify-integrity.txt`) |

Detalle: `db-final.json`; esquema completo en `schema-postgresql.md` (32 tablas, 4 vistas).

## 2. Fuentes y claims realmente ingeridos

`sources-and-claims.md` lista las 26 fuentes y todos los claims científicos con su dosis, condiciones, comparador y dominio. Ingesta definitiva del 2026-12-02 (`ingest-confirm.txt`), tras el respaldo verificado `main-db-pre-v1.3-ingest-2026-12-02T02-31-31-323Z.json`:

- **Contrato v1.3:** 23 claims actualizados en 10 manifiestos, con las precisiones aprobadas:
  - IOC y Guest sin `comparator`;
  - AIS 1–2,5 h aplicable a resistencia e intermitentes;
  - `min_exclusive` en > 2,5 h;
  - Hearris y O'Brien con su comparador;
  - Kerksick con `requires`;
  - Nootropics con `requires` y la ventana de la última hora.
- **AIS 45–75 min:** 2 claims nuevos de contexto, sin dosis numérica. Nunca heredan una dosis ni generan recomendaciones.
- **Vitale y Getzin (2019):** fuente nueva de nivel C (revisión narrativa; texto completo verificado; sin financiación ni conflictos). Contiene 3 claims enmarcados en competición. El de 60–70 g/h solo aplica con intensidad alta y se muestra como **objetivo contextual, no obligatorio**.
- **No incorporadas** (originales no verificables): Jeukendrup (2014), por reCAPTCHA y Springer; Thomas, Erdman y Burke (2016), por HTTP 402. Schoenfeld (2013) y la ficha de ayuda de SiS (en-GB) quedan como borradores en `data/evidence/proposals/`.
- **Procedencia de Nootropics:** el centro de ayuda oficial "Beta Fuel vs Nootropics" (help.australia.scienceinsport.com), verificado el 2026-12-01, indica la última hora de la carrera, un máximo de 1 al día, 200 mg de cafeína y 40 g de carbohidrato.

Catálogo (migración 018): el producto 17 (BETA FUEL 80) tiene ahora su fila por porción, 80 g de carbohidrato por sobre de 82 g en 600 ml, tomada de la ficha revisada. Sodio y cafeína no se tocan. Solo aparece como alternativa cuando su plan discreto es compatible con el objetivo.

## 3. Arquitectura y flujo del recomendador

Detalle en `docs/EVIDENCE_RAG.md`:

1. Normalización de perfil y sesión.
2. Candidatos híbridos (vectoriales y estructurales) con filtros duros comunes: dieta, cafeína y feedback negativo.
3. Elegibilidad: claim revisado **aplicable** → rol funcional → filtros duros → cantidad útil según el tipo de objetivo (`range`, `up_to`, `at_least`, `derived`, más el objetivo contextual) → ficha oficial (cadencia, `requires`, ventana final) → aplicabilidad (`direct`, `partial`, `extrapolated`) → matices de la misma pregunta → puntuación.
4. Similitud vectorial solo como último desempate.
5. Huecos fase + función con las políticas P1–P4. Incluye:
   - cafeína acumulada en porciones enteras;
   - plan discreto (consumo real), con y sin producto opcional (no se suman);
   - límite diario entre fases;
   - alternativas reevaluadas en el plan completo.

   **Aquí termina la decisión nutricional.**
6. Contexto con referencias (P/C/S/K) y prompt.
7. Gemini (`gemini-3.5-flash-lite`) solo redacta las explicaciones.
8. Validación por recomendación (referencias, claim de apoyo, cantidades ajenas al plan). El respaldo determinista se aplica solo a la explicación inválida.
9. Persistencia trazable: `recommendation_evidence` con los roles `supports`, `caveat`, `context`, `dose_reference` y `usage_constraint`, más `recommendation_alternatives`.

## 4. Prompt definitivo

- `prompt-template.md`: plantilla (`buildEvidencePrompt`), sin cambios desde su aprobación.
- `prompt-definitivo-S04.md`: prompt completo para MTB 3 h con el corpus ingerido, incluido el contexto JSON. El objetivo contextual y la ventana viajan como datos y avisos fijados por el servidor; las reglas del prompt no cambian.

## 5. Políticas operativas (`recommendationPolicy.js`, versión `p-2026-11-24`)

Son decisiones del sistema, no conclusiones científicas. La UI las muestra como "Criterios del sistema".

| Política | Regla |
|---|---|
| **P1** | Máx. 1 toma de proteína por sesión, preferentemente después. No tras una sesión corta (< 60 min) o ligera de resistencia, salvo objetivo muscular o de recuperación. Apoyo opcional; se desconoce la ingesta diaria |
| **P2** | Tolerancia baja a la cafeína: máx. 50 mg por porción y por sesión. Nunca se recomienda un producto por su cafeína |
| **P3** | El hueco de cafeína solo se llena con objetivo de rendimiento o resistencia, intensidad media o alta y evidencia aplicable. Es opcional |
| **P4** | "Fases finales de ejercicio prolongado": > 150 min, tomando el límite AIS de ejercicio prolongado. El fabricante no fija una duración |

Además: proxy de intensidad alta para el objetivo de competición de Vitale, y pesos de aplicabilidad 1,0 / 0,9 / 0,7, todo documentado como heurística.

## 6. Pruebas (código final)

| Suite | Resultado |
|---|---|
| Backend completo (`vitest`, BD de test, con `gemini-3.5-flash-lite`) | **221/221** (20 ficheros, 516 s) — `backend-tests.log` |
| Frontend completo (`jest`) | **33/33** (8 suites) — `frontend-tests.log` |
| Dry-run definitivo | 26/26 manifiestos y 0 errores: 23 claims actualizados, 5 insertados y 4 fragmentos insertados; nada borrado (`dry-run-final.txt`) |

## 7. Simulaciones con el corpus realmente ingerido

### 7.1 Decisiones del servidor (deterministas)

Ficheros en `simulations-deterministic/`. Perfiles sintéticos de 70 kg; no se guardó nada en la BD.

| Esc. | Sesión | Recomendaciones (porciones enteras del combustible principal) | Cafeína |
|---|---|---|---|
| S01 | Ciclismo 30 min | — | — |
| S02 | Running 60 min | durante · fueling #25 [1]; después · proteína #11 | — |
| S03 | Ciclismo 90 min | durante · fueling #25 [2]; después · proteína #11 | — |
| S04 | MTB 3 h, intensidad alta | durante · fueling #25 [2–3 con Nootropics; 3–4 sin él]; durante · cafeína #5 (opcional, min 120–180); después · proteína #11. Objetivo 30–60 g/h, contextual 60–70 g/h y orientativo hasta 90 | 2,86 mg/kg (solo con el opcional) |
| S05 | Trail 4 h, intensidad media | durante · fueling #25 [hasta 8 + Nootropics, incluido en el total ≤ 360 g; sin él, hasta 9 = 360 g = 90 g/h]; #5 (min 180–240); después · proteína #11 | 2,86 mg/kg (solo con el opcional) |
| S06 | Resistencia 2 h, intensidad baja | durante · fueling #25 [2–3] | — |
| S07 | Fuerza 75 min | después · proteína #11 | — |
| S08 | Running 90 min, calor y sudoración alta | durante · fueling #25 [2]; hidratación #36 (690 mg/L); después · proteína #11 | — |
| S09 | MTB 3 h, no tolera cafeína | durante · fueling #25 [3–4]; después · proteína #11 | — |
| S10 | MTB 3 h, tolerancia baja | durante · fueling #25 [3–4]; después · proteína #11 | — |
| S11 | MTB 3 h, vegano + sin lactosa | durante · fueling #25 [3–4] | — |
| S12–S14 | MTB 3 h (Gemini no disponible, omite una explicación, referencias inválidas) | igual que S04 | 2,86 mg/kg |
| S15 | Natación 20 min, intensidad baja | — | — |

### 7.2 Evaluación de Gemini (definitiva)

Ficheros: `gemini-evaluation.md`, `gemini-evaluation.json` y `simulations-gemini/`.

- **Modelo:** `gemini-3.5-flash-lite`, con clave de un proyecto dedicado a la evaluación de la tesis.
- **Ejecución:** los 15 escenarios con el corpus ingerido, en secuencia, con 6 s entre llamadas y **sin reintentos**.

| Tipo de ejecución | Escenarios |
|---|---|
| Gemini exitoso (todas las explicaciones del modelo) | **10** |
| Gemini parcialmente válido (S13 omite una explicación; S14 trae una referencia inventada, rechazada) | **2** |
| Respaldo determinista por error del servicio (S04: HTTP 503, sin reintento) | **1** |
| Errores de cuota (HTTP 429) | **0** |
| Sin recomendaciones: no se llama a Gemini (S01, S15) | 2 |
| Sin Gemini por diseño (S12) | 1 |

- **Llamadas reales a Gemini:** 12. Con respuesta útil: 11. Explicaciones del modelo aceptadas: **21/23**; las 2 rechazadas son las forzadas en S13 y S14.
- **Equivalencia del plan:** idéntico al respaldo determinista en **12/12** escenarios con llamada. Se comparan productos, fases, cantidades, instrucciones, objetivos, plan discreto y alternativas.
- **Latencia real** de la llamada al modelo (respuestas útiles, n = 11):

  | Media | Mediana | p90 | Mínimo | Máximo |
  |---|---|---|---|---|
  | 1.880 ms | 1.777 ms | 2.609 ms | 1.168 ms | 2.791 ms |

Los casos sin llamada (S01, S12, S15) **no** cuentan como ejecuciones exitosas del modelo.

**Corridas anteriores, no definitivas.** Se hicieron con `gemini-2.5-flash-lite` y el corpus anterior o propuesto:
- 24-11: 19 respuestas útiles de 28.
- 01-12: 22 de 28.
- 01-12 (precisiones): 5 de 25, por la cuota.

**Cambio de modelo (2026-12-02).** Google retiró `gemini-2.5-flash-lite` para proyectos nuevos de AI Studio (error 404), así que la aplicación pasa a usar `gemini-3.5-flash-lite`, configurable con `GEMINI_MODEL` en `services/llmService.js`. No cambian ni el prompt ni las decisiones del servidor. Los embeddings siguen en `gemini-embedding-001` (768 dimensiones, compatibles), así que no se regeneraron.

## 8. Limitaciones

1. **Competición frente a entrenamiento.** La app no distingue entre ambos: el objetivo de competición de Vitale (60–70 g/h) usa la intensidad alta como proxy y se muestra como contextual.
2. **Resistencia larga de intensidad media** (S05). La evidencia ingerida solo da un máximo orientativo ("hasta 90 g/h"): el plan es "hasta N porciones", sin mínimo. Jeukendrup (2014) y Thomas (2016) no se pudieron verificar.
3. **AIS 45–75 min.** Solo aporta contexto, sin dosis. Entre 60 y 75 min coincide con la banda de 1–2,5 h, sin un límite inventado.
4. **Unidades no soportadas.** `g/kg/h` (recuperación rápida de glucógeno, que exige saber si hay poco tiempo entre sesiones) y `g/kg/día`.
5. **Catálogo:**
   - 13 revisiones de ingredientes pendientes (9 de sodio con la unidad dudosa);
   - sodio del producto 17 (0,8 frente a 0 g de sal en la ficha) sin corregir;
   - cafeína de las variantes Nootropics #27 y #28 desconocida (excluidas);
   - formulación del #26 no declarada.
6. **Fichas de SiS.** No son legibles por acceso automatizado (HTTP 405). La ventana de Nootropics se verificó en el centro de ayuda oficial y por el revisor humano.
7. **Disponibilidad de Gemini.** La cuota diaria y los errores puntuales del servicio (p. ej. el HTTP 503 de S04) solo afectan al texto de la explicación, nunca a las decisiones nutricionales. Además, el modelo cambió de `gemini-2.5-flash-lite` a `gemini-3.5-flash-lite` en esta fase.
8. **Umbrales y pesos.** Los de las políticas y del ranking son heurísticas documentadas.
9. **Datos que la app no registra.** Ingesta diaria, sudor salado, tiempo de recuperación entre sesiones y competición.

## 9. Estado de los repositorios

- **Backend** (`feature/evidence-prep`, último commit `e5f8dc4`): cambios de las fases de auditoría y cierre **sin commit**. Incluyen:
  - código;
  - migraciones 017 y 018;
  - manifiestos v1.3 y `batch3/`;
  - borradores;
  - documentación;
  - informes en `reports/`.

  `.env` intacto con `USE_EVIDENCE_RAG=true`.
- **Frontend** (`feature/evidence-rag-ui`, último commit `cc319ba`): 4 archivos modificados sin commit.
- **Sin merge** a `master`.
