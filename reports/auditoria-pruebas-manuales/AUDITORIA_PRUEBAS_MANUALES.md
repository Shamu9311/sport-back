# Auditoría de las pruebas manuales de Evidence RAG

- **Fecha:** 2026-12-29.
- **Alcance:** solo diagnóstico, en modo de solo lectura. No se modificó código, prompt, corpus, políticas, recomendaciones históricas ni base de datos. El único archivo creado en el repositorio es este informe.
- **Objeto:** sesiones 44 y 46–53 (`user_id` 19, `profile_id` 15), creadas en la app el 2026-12-29.

---

## 1. Conclusión

**Una sola causa raíz explica H1, H2, H3 y H4: la intensidad llega al motor con un valor que este no reconoce.**

1. La app envía `baja`, `media`, `alta` o `muy alta` (`Sport-Funcional/src/components/AddTrainingModal.tsx`, `intensityOptions`).
2. `TrainingSession.createSession` traduce ese valor **solo para el INSERT**. En la BD queda `alto`, que es correcto.
3. `controllers/trainingController.js:90-97` pasa al recomendador el valor **original** de `req.body`, no el guardado.
4. `normalizeSession` solo reconoce `bajo`, `medio`, `alto` y `muy alto`. Con `alta` obtiene `intensity = null`, sin error ni aviso.
5. Con `null` no se activan P6, Kerksick ni Vitale 60–70 g/h, y P1 y P3 tratan la sesión como ligera.

El clima tiene el mismo defecto: `soleado`, `caluroso`, `nublado`, `lluvia` y `húmedo` producen `environment = null`.

**Demostración:** se ejecutó el motor sin Gemini con las dos entradas.

| Entrada | Resultado en las 9 sesiones |
|---|---|
| Valores de la app (`alta`, `soleado`…) | Reproduce las 16 recomendaciones guardadas y sus 5 alternativas: `usage_plan`, `target`, instrucciones, notas y alternativas son idénticos. `recommended_quantity` coincide tras aplicar el recorte a 100 caracteres con el que se guarda |
| Valores de la BD (`alto`, `calido`…) | P6 se activa, REGO aparece en 7 sesiones, Nootropics en 3 y el MTB de 185 min recupera el rango de 30–60 g/h |

No hay un problema de corpus, de políticas, de recuperación ni de configuración detrás de H1–H4.

**Otros defectos y asuntos que no se resuelven con esa corrección:**

- **H6, confirmado:** las alternativas con máximo y sin mínimo pierden su plan discreto.
- **H5, limitación de diseño:** el sodio no tiene condición de duración, y una única porción se reparte en toda la sesión.
- **Cantidad cortada:** `recommended_quantity` se recorta a 100 caracteres (sesiones 44, 51 y 52).

---

## 2. Método y límites

- **Transacciones de solo lectura:** `default_transaction_read_only = on` o `BEGIN TRANSACTION READ ONLY`.
- **Sin Gemini:** claves vacías en el proceso de auditoría, LLM sustituido por un error controlado y `fetch` bloqueado. Tampoco se generaron embeddings.
- **Funciones reales del repositorio:** `getStructuralCandidates`, `loadEligibilityInputs`, `normalizeSession`, `computeEligibility`, `selectSlots`, `generateEvidenceRecommendations`, `fuelingDiscrete` y `buildTimingPlan`.
- **Perfil y sesiones:** leídos de la BD principal. No se usaron perfiles sintéticos, salvo en los contrafactuales señalados.

**Incertidumbres**

1. **El valor exacto que envió la app no está guardado.** Se deduce del formulario, que solo ofrece esas opciones, y de la coincidencia con lo persistido. El backend lo escribe en su consola (`Datos del perfil para el LLM`), pero no tuve acceso a esa terminal. Buscar ahí `"intensity": "alta"` lo confirmaría directamente.
2. **Los candidatos vectoriales no se reprodujeron**, porque requieren un embedding de Gemini, y tampoco se guardan. No cambia el diagnóstico: los 41 candidatos estructurales se añaden siempre, y al evaluar los 50 productos activos el plan resulta idéntico en las 18 ejecuciones.
3. **La similitud semántica no se usó.** Solo influye en el último criterio de desempate y el resultado coincide con el persistido.
4. **No se leyó el entorno interno del proceso del backend.** Las variables proceden de `.env` y de los efectos observados.
5. **No se ejecutó la batería de pruebas automáticas**, porque escribe en la BD de pruebas.

---

## 3. Entorno

| Comprobación | Resultado |
|---|---|
| Backend | `master` = `origin/master` = `133f74a`, sin cambios locales. El código funcional es el de `b556d74`, la versión evaluada; `133f74a` solo añade el informe de cierre |
| Proceso del backend | PID 19132 en el puerto 5000, iniciado el 2026-12-29 a las 15:07:38. El último cambio de `HEAD` es del 2026-12-11, por lo que ejecuta `133f74a` (deducido, el proceso no expone su commit) |
| Frontend | `master` = `aba3c1a`, sin cambios locales. Añade un commit a la versión evaluada (`0099cec`): el selector de fecha y hora, del 2026-12-29 a las 15:18. Las opciones de intensidad existen desde el 2025-10-22 |
| Supabase | `DATABASE_URL` → proyecto `sport`. `TEST_DATABASE_URL` → `sport_test` |
| `USE_EVIDENCE_RAG` | `true`. Confirmado: las sesiones tienen `evidence_mode = evidence_rag` |
| `USE_VECTOR_SEARCH` | `true` en `.env` |
| Modelo de Gemini | `gemini-3.5-flash-lite`, valor por defecto de `llmService.js`; `.env` no define `GEMINI_MODEL` |
| Embeddings | `gemini-embedding-001`, 768 dimensiones. Hay similitudes guardadas en las 9 sesiones, así que la búsqueda semántica de evidencia funcionó |
| `POLICY_VERSION` | `p-2026-12-11` en el código. **No se guarda** con cada recomendación |
| Migraciones | 19 de 19 en ambas BD, con los mismos checksums |

### Corpus: BD principal frente a la versión evaluada

| Elemento | Evaluada | Actual |
|---|---|---|
| Fuentes (todas `reviewed`) | 26 | 26 |
| Claims (todos `reviewed`) | 71 | 71 |
| Fragmentos | 55 | 55 |
| Filas de composición de productos | 205 | 205 |
| Productos activos con embedding | 50 | 50 |

- La última modificación de un claim es la ingesta de Kerksick del 2026-12-11.
- Los 71 claims coinciden con los manifiestos del repositorio en condiciones, dosis, momento, comparador, dominio, efecto y fuerza de la evidencia.

### BD principal frente a la de pruebas

| Elemento | Principal | Pruebas |
|---|---|---|
| Fuentes / claims / fragmentos | 26 / 71 / 55 | 3 / 6 / 7 (ejemplos) |
| `product_ingredients` | 205 | 197 |
| Usuarios, sesiones y recomendaciones | 19 / 29 / 103 | 0 / 0 / 0 |
| Catálogo, roles funcionales y formulaciones | Igual | Igual |

- En la BD de pruebas faltan 8 filas de composición: el carbohidrato por porción de BETA Fuel 80 (#17) y 7 vitaminas del producto #47. No determiné por qué.
- La BD de pruebas **no interviene** en estos resultados. Sí implica que no sirve para validar el corpus real.

### Por qué no se detectó antes

- `simulateEvidenceRag.js` y `recommendationFlow.test.js` llaman al motor directamente con `alto`, `medio` o `bajo`.
- `training.test.js` sí envía `media`, pero sustituye el servicio de recomendaciones por un mock y no comprueba qué recibe.
- **Editar** una sesión funciona bien: `updateSession` pasa los valores ya guardados. La misma sesión da resultados distintos al crearla y al regenerarla.

---

## 4. Hallazgos

### H1. Política P6 — error real, causa confirmada

`shortHighIntensityContext()` funciona. No encuentra claim porque los dos de AIS exigen `intensity: ["high"]` y la sesión llega con `null`.

| Claim | Id | Estado | Condiciones en la BD principal | Vínculo |
|---|---|---|---|---|
| `ais-gel-carb-45-75-small` | 953 | `reviewed` | 45–75 min, `high`, resistencia o intermitente; sin dosis | Ingrediente `carbohydrate` |
| `ais-drink-carb-45-75-small` | 957 | `reviewed` | 45–75 min, `high`, resistencia o intermitente; sin dosis | Ingrediente `carbohydrate` |
| `carbohydrate-30-60-during` (Kerksick) | 136 | `reviewed` | `min_exercise_minutes: 60`, **`min_exclusive: true`**, `high`, resistencia; 30–60 g/h | Ingrediente `carbohydrate` |

Los tres justifican el momento `during` y tienen las condiciones correctas. Ninguno figura en la evidencia guardada de las nueve sesiones.

| Duración (MTB) | Con `alta` (actual) | Con `alto` |
|---|---|---|
| 60 min | Gel no opcional, 1 aviso | P6: **sin gel** |
| 61, 65 y 75 min | Gel no opcional, 1 aviso | P6: gel **opcional, sin avisos**, respaldado por Kerksick |
| 76 min | Gel no opcional, 1 aviso | Gel no opcional, 1 aviso (fuera de P6) |

Lo esperado se cumple exactamente cuando la intensidad llega normalizada.

### H2. Ausencia de recuperación — error real en 7 sesiones, correcta en 2

- **Los productos proteicos sí son elegibles** en las nueve sesiones: REGO, REGO+ y barras (#11–13 y #39–44), con 20–24 g por porción frente al objetivo de 20–40 g. No hay restricciones ni feedback que los excluyan.
- **Los descarta P1** porque interpreta `null` como intensidad baja.
- Con la intensidad correcta aparece REGO Rapid Recovery (#11), opcional y sin avisos, en las sesiones 44, 47, 48, 49, 51, 52 y 53.
- En las sesiones 46 (30 min, baja) y 50 (120 min, baja) la ausencia es **correcta** según P1.
- El motivo registrado es engañoso: en una maratón de 360 min indica «sesión corta (< 60 min) o ligera».

### H3. Ausencia de cafeína — error real en 3 sesiones

El motivo registrado es «P3: la cafeína no se ofrece en sesiones de intensidad baja», aunque las sesiones eran de intensidad media o alta.

| Criterio | Valor | ¿Excluye? |
|---|---|---|
| Peso | 200 mg / 78 kg = 2,56 mg/kg, dentro de la banda de 2–3 mg/kg | No |
| Tolerancia | Media | No |
| Objetivo | Mejor rendimiento, admitido por P3 | No |
| Duración | 185, 240 y 360 min, por encima de 150 min (P4) | No |
| Intensidad | Alta, media y media, admitidas por P3 | No, si se normaliza |

- Con la intensidad correcta, Nootropics (#5) aparece como **opcional y sin avisos** en las sesiones 44, 51 y 52.
- En las sesiones de 150 min o menos su ausencia es correcta: la ficha oficial lo limita a las fases finales de ejercicio prolongado (P4).
- Los sabores #27 y #28 quedan excluidos porque no declaran cantidad de cafeína.

### H4. MTB de 185 minutos — error real

La diferencia con el caso de 180 min no se debe a los 5 minutos adicionales, ni al peso, al objetivo o al clima. Se debe a la intensidad.

| Caso | Plan de BETA Fuel 40 g |
|---|---|
| 185 min con `alta` (guardado) | Hasta 6 geles, sin mínimo ni calendario |
| 180 min con `alta` | Hasta 6 geles, sin mínimo ni calendario |
| 180 min con `alto` | 3–4 geles, 40–53 g/h de promedio, 3 avisos |
| **185 min con `alto`** | **3–4 geles, 39–52 g/h de promedio; tomas en los min 30, 95 y 155** |
| 185 min con `alta` y el perfil de la referencia S04 | Hasta 6 geles, sin mínimo ni calendario |
| 185 min con `medio` | Hasta 6 geles, sin mínimo ni calendario |

| Evidencia | ¿Aplica a 185 min con intensidad alta? | Efecto |
|---|---|---|
| Kerksick (136), 30–60 g/h | Sí; se perdió por la intensidad nula | Fija el rango principal |
| Vitale > 2,5 h (1004), 60–70 g/h | Sí; se perdió por la intensidad nula | Objetivo contextual, no obligatorio |
| AIS ultra (142 y 146) y Vitale (1005), hasta 90 g/h | Sí, no exigen intensidad | Máximo orientativo |
| AIS y Vitale 1–2,5 h (141, 145 y 1003) | No: aplican hasta 150 min | Ninguno |

**En intensidad media (sesiones 44 y 52) el máximo sin mínimo es correcto con el corpus actual:** ningún claim revisado fija un mínimo por encima de 150 min sin exigir intensidad alta. No debe corregirse forzando un mínimo.

### H5. Hidratación — comportamiento conforme al código, con limitaciones de diseño

**Por qué aparece siempre:** `ais-sodium-contextual-timing` (147) se activa con ambiente caluroso **o** sudoración alta. El perfil declara sudoración alta, así que basta con eso. No exige duración ni intensidad, y HYDRO aparece igual con cualquiera de las dos entradas.

**Por qué HYDRO Tablet Berry (#36):** es el único producto que cumple 500–700 mg/L (345 mg en 500 ml = 690 mg/L). Los demás superan el rango o no declaran volumen.

**Ventana:** P5 empieza en el min 5 y termina 10 min antes del final. Reparte una sola porción de 500 ml, sea cual sea la duración.

| Sesión | Duración | Ventana | Ritmo equivalente del producto |
|---|---|---|---|
| 46 | 30 min | 5–20 (15 min) | ≈ 2.000 ml/h |
| 47 y 53 | 60 min | 5–50 (45 min) | ≈ 667 ml/h |
| 48 | 65 min | 5–55 (50 min) | ≈ 600 ml/h |
| 49 | 90 min | 5–80 (75 min) | ≈ 400 ml/h |
| 50 | 120 min | 5–110 (105 min) | ≈ 286 ml/h |
| 51 | 185 min | 5–175 (170 min) | ≈ 176 ml/h |
| 52 | 240 min | 5–230 (225 min) | ≈ 133 ml/h |
| 44 | 360 min | 5–350 (345 min) | ≈ 87 ml/h |

El ritmo es un cálculo de esta auditoría, no una pauta del sistema.

- **Sesión de 30 min:** 500 ml en 15 min es una pauta poco práctica, con aviso incluido y respaldo «menor e incierto».
- **Sesiones largas:** 500 ml es el **volumen de preparación de una tableta**, no la necesidad de líquido de la sesión. Nada en el plan lo aclara, y puede entenderse como la hidratación completa de una maratón de 6 h. El corpus no contiene ningún claim revisado sobre volumen total de líquido, así que el sistema no puede calcularlo.
- **Cadencia no verificada:** es correcta. No hay instrucción oficial revisada para #36, por eso se limita a 1 porción.
- **`optional: false`:** el código solo marca como opcionales la proteína, la cafeína y los geles de P6. Sin embargo, **al menos 5 de las 9 explicaciones de Gemini** (los textos se guardan recortados) llaman a HYDRO «apoyo nutricional opcional» (recomendaciones 153, 157, 161, 163 y 167). El validador rechaza lo contrario (presentar algo opcional como obligatorio), pero no este caso. La tarjeta muestra un producto no opcional, con aviso, junto a un texto que dice que es opcional.

### H6. Alternativas — error real confirmado

En `services/evidenceEligibilityService.js:1305`, la condición `d.servings_min != null` descarta los planes `up_to`. El plan discreto **sí es viable**, pero no se guarda, y `buildTimingPlan` devuelve `undetermined` con el texto erróneo «Sin un plan discreto viable para esta duración».

Con el plan asignado en memoria, BETA Fuel 80 (#17) quedaría así:

| Sesión | Hoy | Con la corrección |
|---|---|---|
| 51 (185 min) | `undetermined` | `max_only`, hasta 3 porciones (240 g) |
| 52 (240 min) | `undetermined` | `max_only`, hasta 4 porciones (320 g) |
| 44 (360 min) | `undetermined` | `max_only`, hasta 6 porciones (480 g) |

- **Es independiente de la causa raíz.** Tras normalizar la intensidad, la 51 se resuelve sola (2 porciones), pero la 44 y la 52 seguirían fallando.
- **Defecto relacionado:** el texto de la alternativa no se recalcula. Muestra «hasta 1 porciones/h» en vez del total de la sesión. El principal sí se recalcula.

### Hallazgos adicionales

| Id | Hallazgo | Detalle |
|---|---|---|
| A1 | El clima se pierde igual que la intensidad | No afectó a estas sesiones porque la sudoración alta ya activaba el sodio. Con sudoración media, `soleado` da 0 productos de hidratación y `calido` da HYDRO |
| A2 | Cantidad cortada a 100 caracteres | En las sesiones 44, 51 y 52 termina en «…sin mínimo fijado por la eviden» o similar, y la tarjeta muestra ese campo |
| A3 | `POLICY_VERSION` no se guarda | No se puede saber con qué versión de políticas se generó una recomendación |
| A4 | Otra vía con el mismo riesgo | `recommendationController.getRecommendations` pasa `req.body.trainingData` sin normalizar. No encontré ninguna llamada desde el frontend actual |
| A5 | Alcance anterior a estas pruebas | La sesión 43 (60 min, alta, 2026-12-08) también contiene un gel y carece de los claims de intensidad. Es coherente con el mismo error, aunque es anterior a P6 |

---

## 5. Resumen de las nueve sesiones

Persistido = resultado con los valores de la app. Esperado = resultado con los valores de la BD y el código actual.

| Sesión | Datos | Persistido | Esperado | P6 |
|---|---|---|---|---|
| 44 | marathon, resistencia, 360 min, medio, humedo | BETA Fuel 40g Gel Orange (#25): hasta 13 porciones<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25): hasta 13 porciones<br>HYDRO Tablet Berry (#36)<br>BETA Fuel + Nootropics Gel (#5), opcional<br>REGO Rapid Recovery (#11), opcional | No |
| 46 | ciclismo de montaña, cardio, 30 min, bajo, calido | HYDRO Tablet Berry (#36) | HYDRO Tablet Berry (#36) | No |
| 47 | ciclismo de montaña, cardio, 60 min, alto, calido | BETA Fuel 40g Gel Orange (#25): 1 porción(es)<br>HYDRO Tablet Berry (#36) | HYDRO Tablet Berry (#36)<br>REGO Rapid Recovery (#11), opcional | Sí |
| 48 | ciclismo de montaña, cardio, 65 min, alto, calido | BETA Fuel 40g Gel Orange (#25): 1 porción(es)<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25), opcional: 1 porción(es)<br>HYDRO Tablet Berry (#36)<br>REGO Rapid Recovery (#11), opcional | Sí |
| 49 | ciclismo de montaña, cardio, 90 min, alto, calido | BETA Fuel 40g Gel Orange (#25): 2 porción(es)<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25): 2 porción(es)<br>HYDRO Tablet Berry (#36)<br>REGO Rapid Recovery (#11), opcional | No |
| 50 | ciclismo de ruta, cardio, 120 min, bajo, calido | BETA Fuel 40g Gel Orange (#25): 2–3 porción(es)<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25): 2–3 porción(es)<br>HYDRO Tablet Berry (#36) | No |
| 51 | ciclismo de montaña, cardio, 185 min, alto, calido | BETA Fuel 40g Gel Orange (#25): hasta 6 porciones<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25): 3–4 porción(es)<br>HYDRO Tablet Berry (#36)<br>BETA Fuel + Nootropics Gel (#5), opcional<br>REGO Rapid Recovery (#11), opcional | No |
| 52 | trail, cardio, 240 min, medio, calido | BETA Fuel 40g Gel Orange (#25): hasta 9 porciones<br>HYDRO Tablet Berry (#36) | BETA Fuel 40g Gel Orange (#25): hasta 9 porciones<br>HYDRO Tablet Berry (#36)<br>BETA Fuel + Nootropics Gel (#5), opcional<br>REGO Rapid Recovery (#11), opcional | No |
| 53 | 10K, fuerza, 60 min, alto, calido | HYDRO Tablet Berry (#36) | HYDRO Tablet Berry (#36)<br>REGO Rapid Recovery (#11), opcional | No |

---

## 6. Reproducción detallada

### Datos comunes

- **Perfil normalizado (las 9 sesiones):** 78 kg, hombre, tolerancia a la cafeína media, sudoración `high`, objetivo «mejor rendimiento», sin restricciones, `trainingStatus = null`.
- **Candidatos vectoriales:** no reproducidos (ver sección 2).
- **Candidatos estructurales (41, los mismos en todas):** #1–13, 17–44. Quedan fuera los productos de rol `no_fueling` (BCAA, multivitamínicos e IMMUNE).
- **Claims cargados (33, los mismos en todas):** `127 ioc-caffeine-pre`, `128 ioc-caffeine-before-during-low-dose`, `130 caffeine-3-6mgkg-pre`, `132 caffeine-gels-chews`, `441 caffeine-minimal-effective-dose`, `131 caffeine-endurance-efficacy`, `133 protein-daily-1_4-2_0`, `134 protein-serving-20-40`, `135 protein-pre-post`, `136 carbohydrate-30-60-during`, `137 carbohydrate-rapid-post`, `138 protein-20-40-spaced`, `141 ais-gel-carb-1-2_5h`, `143 ais-gel-pre`, `142 ais-gel-carb-ultra`, `953 ais-gel-carb-45-75-small`, `144 ais-drink-timing`, `145 ais-drink-carb-1-2_5h`, `146 ais-drink-carb-ultra`, `957 ais-drink-carb-45-75-small`, `148 ais-sodium-500-700mgl`, `147 ais-sodium-contextual-timing`, `149 ais-bcaa-insufficient`, `150 bcaa-performance-bodycomp`, `151 bcaa-muscle-soreness`, `152 ratio-0_8-oxidation`, `153 ratio-0_8-gut-comfort`, `156 120g-form-performance-neutral`, `154 120g-forms-oxidation-neutral`, `155 120g-gi-tolerance`, `1003 vitale-cho-events-1-2_5h`, `1004 vitale-cho-events-gt-2_5h`, `1005 vitale-cho-up-to-90-if-tolerated`.
- «Aplicables» significa que se cumplen las condiciones del claim. No implica que habilite un momento de consumo ni un producto.
- En los rechazos, el prefijo indica momento y nutriente. Los números son `product_id`.

### Sesión 44: marathon, 360 min, intensidad medio

- **Registro en la BD:** fecha 2027-04-03, inicio 04:00:00, tipo resistencia, clima humedo, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `running` |
| BD | `moderate` | `humid` | `endurance` | `running` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 138, 143, 142, 144, 146, 148, 147, 149, 150, 151, 152, 153, 156, 154, 155, 1005.
- **Claims perdidos con la entrada de la app:** ninguno.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; durante · caffeine: #5; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). hasta 13 porciones en la sesión (≈ hasta 87 g/h; máximo orientativo, sin mínimo fijado por la evidencia). Objetivo: sin mínimo–90 g/h. Tiempo: `max_only`; avisos: 0. Alternativas: #17:undetermined.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-350; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `durante|caffeine`: P3: la cafeína no se ofrece en sesiones de intensidad baja
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). hasta 13 porciones en la sesión (≈ hasta 87 g/h; máximo orientativo, sin mínimo fijado por la evidencia). Objetivo: sin mínimo–90 g/h. Tiempo: `max_only`; avisos: 0. Alternativas: #17:undetermined.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-350; avisos: 1.
  - **durante · cafeína:** BETA Fuel + Nootropics Gel (#5), opcional. 1 porción (200 mg ≈ 2.56 mg/kg). Objetivo: 2–3 mg/kg. Tiempo: `window`, min 330; avisos: 0. Políticas: P4.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica salvo el recorte de la cantidad a 100 caracteres; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: cambia usage_plan, cantidad, instrucciones; #36 durante: idéntica; nueva #5 durante; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere intensidad high → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: aplica hasta 150 min → #1–8, 17–34
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: aplica hasta 75 min; requiere intensidad high → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 46: ciclismo de montaña, 30 min, intensidad bajo

- **Registro en la BD:** fecha 2026-12-29, inicio 15:55:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `low` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 138, 143, 144, 148, 147, 149, 150, 151, 153, 156, 155.
- **Claims perdidos con la entrada de la app:** ninguno.
- **Pares elegibles (BD):** despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-20; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Plan con la entrada de la BD (esperado):**
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-20; avisos: 1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #36 durante: idéntica.
- **BD frente a persistido:** #36 durante: idéntica.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere >60 min; requiere intensidad high → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere ≥60 min → #1–8, 17–34
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min → #1–8, 17–34
- durante · carbohydrate: condiciones del claim: requiere ≥45 min; requiere intensidad high → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: condiciones del claim: requiere >150 min; requiere intensidad high → #1–8, 17–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- durante · caffeine: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 47: ciclismo de montaña, 60 min, intensidad alto

- **Registro en la BD:** fecha 2026-12-29, inicio 15:55:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `high` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 138, 141, 143, 953, 144, 145, 957, 148, 147, 149, 150, 151, 153, 156, 155, 1003.
- **Claims perdidos con la entrada de la app:** `953 ais-gel-carb-45-75-small`, `957 ais-drink-carb-45-75-small`.
- **Pares elegibles (BD):** despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Pares elegibles (app):** durante · carbohydrate: #17, 25; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 1 porción(es) en la sesión (≈40 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `single`, min 30; avisos: 1.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-50; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Plan con la entrada de la BD (esperado):**
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-50; avisos: 1.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica; #36 durante: idéntica.
- **BD frente a persistido:** falta #25 durante; #36 durante: idéntica; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere >60 min → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: P6: rango general sin condición de intensidad; en el contexto AIS de 45–75 min de alta intensidad no fija una porción comercial → #1–4, 6–8, 17–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- durante · caffeine: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 48: ciclismo de montaña, 65 min, intensidad alto

- **Registro en la BD:** fecha 2026-12-29, inicio 15:55:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `high` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 136, 138, 141, 143, 953, 144, 145, 957, 148, 147, 149, 150, 151, 153, 156, 155, 1003.
- **Claims perdidos con la entrada de la app:** `136 carbohydrate-30-60-during`, `953 ais-gel-carb-45-75-small`, `957 ais-drink-carb-45-75-small`.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 1 porción(es) en la sesión (≈37 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `single`, min 35; avisos: 1.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-55; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25), opcional. 1 porción(es) en la sesión (≈37 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `single`, min 35; avisos: 0. Políticas: P6.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-55; avisos: 1.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: cambia usage_plan; #36 durante: idéntica; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: P6: rango general sin condición de intensidad; en el contexto AIS de 45–75 min de alta intensidad no fija una porción comercial → #1–4, 6–8, 17–34
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–4, 6–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- durante · caffeine: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 49: ciclismo de montaña, 90 min, intensidad alto

- **Registro en la BD:** fecha 2026-12-29, inicio 15:55:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `high` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 136, 138, 141, 143, 144, 145, 148, 147, 149, 150, 151, 153, 156, 155, 1003.
- **Claims perdidos con la entrada de la app:** `136 carbohydrate-30-60-during`.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 2 porción(es) en la sesión (≈53 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `distributed`, min 25, 70; avisos: 2. Alternativas: #17:progressive+discreto.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-80; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 2 porción(es) en la sesión (≈53 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `distributed`, min 25, 70; avisos: 2. Alternativas: #17:progressive+discreto.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-80; avisos: 1.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: idéntica; #36 durante: idéntica; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min → #1–8, 17–34
- durante · carbohydrate: condiciones del claim: aplica hasta 75 min → #1–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–4, 6–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- durante · caffeine: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 50: ciclismo de ruta, 120 min, intensidad bajo

- **Registro en la BD:** fecha 2026-12-29, inicio 15:55:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `low` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 138, 141, 143, 144, 145, 148, 147, 149, 150, 151, 153, 156, 155, 1003.
- **Claims perdidos con la entrada de la app:** ninguno.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 2–3 porción(es) en la sesión (≈40–60 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `distributed`, min 30, 90; avisos: 2. Alternativas: #17:progressive+discreto.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-110; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 2–3 porción(es) en la sesión (≈40–60 g/h en promedio). Objetivo: 30–60 g/h. Tiempo: `distributed`, min 30, 90; avisos: 2. Alternativas: #17:progressive+discreto.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-110; avisos: 1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: idéntica; #36 durante: idéntica.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere intensidad high → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min → #1–8, 17–34
- durante · carbohydrate: condiciones del claim: aplica hasta 75 min; requiere intensidad high → #1–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: condiciones del claim: requiere >150 min; requiere intensidad high → #1–8, 17–34
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–4, 6–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- durante · caffeine: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 51: ciclismo de montaña, 185 min, intensidad alto

- **Registro en la BD:** fecha 2026-12-29, inicio 16:00:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `cycling` |
| BD | `high` | `heat` | `endurance` | `cycling` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 136, 138, 143, 142, 144, 146, 148, 147, 149, 150, 151, 152, 153, 156, 154, 155, 1004, 1005.
- **Claims perdidos con la entrada de la app:** `136 carbohydrate-30-60-during`, `1004 vitale-cho-events-gt-2_5h`.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; durante · caffeine: #5; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). hasta 6 porciones en la sesión (≈ hasta 78 g/h; máximo orientativo, sin mínimo fijado por la evidencia). Objetivo: sin mínimo–90 g/h. Tiempo: `max_only`; avisos: 0. Alternativas: #17:undetermined.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-175; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `durante|caffeine`: P3: la cafeína no se ofrece en sesiones de intensidad baja
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). 3–4 porción(es) en la sesión (≈39–52 g/h en promedio). Objetivo: 30–60 g/h, máximo orientativo 90, contextual 60–70. Tiempo: `distributed`, min 30, 95, 155; avisos: 3. Alternativas: #17:progressive+discreto.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-175; avisos: 1.
  - **durante · cafeína:** BETA Fuel + Nootropics Gel (#5), opcional. 1 porción (200 mg ≈ 2.56 mg/kg). Objetivo: 2–3 mg/kg. Tiempo: `window`; avisos: 0. Políticas: P4.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica salvo el recorte de la cantidad a 100 caracteres; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: cambia usage_plan, target, cantidad, instrucciones, evidence_note, alternativas; #36 durante: idéntica; nueva #5 durante; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: aplica hasta 150 min → #1–8, 17–34
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: aplica hasta 75 min → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 52: trail, 240 min, intensidad medio

- **Registro en la BD:** fecha 2026-12-30, inicio 16:00:00, tipo cardio, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `endurance` | `running` |
| BD | `moderate` | `heat` | `endurance` | `running` |

- **Claims aplicables (BD):** 127, 128, 130, 132, 441, 131, 133, 134, 135, 138, 143, 142, 144, 146, 148, 147, 149, 150, 151, 152, 153, 156, 154, 155, 1005.
- **Claims perdidos con la entrada de la app:** ninguno.
- **Pares elegibles (BD):** durante · carbohydrate: #17, 25; durante · caffeine: #5; despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). hasta 9 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia). Objetivo: sin mínimo–90 g/h. Tiempo: `max_only`; avisos: 0. Alternativas: #17:undetermined.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-230; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `despues|protein_support`: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína
  - `durante|caffeine`: P3: la cafeína no se ofrece en sesiones de intensidad baja
- **Plan con la entrada de la BD (esperado):**
  - **durante · combustible:** BETA Fuel 40g Gel Orange (#25). hasta 9 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia). Objetivo: sin mínimo–90 g/h. Tiempo: `max_only`; avisos: 0. Alternativas: #17:undetermined.
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-230; avisos: 1.
  - **durante · cafeína:** BETA Fuel + Nootropics Gel (#5), opcional. 1 porción (200 mg ≈ 2.56 mg/kg). Objetivo: 2–3 mg/kg. Tiempo: `window`, min 210; avisos: 0. Políticas: P4.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: proteína no ofrecida en la fase "antes" para esta sesión
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #25 durante: idéntica salvo el recorte de la cantidad a 100 caracteres; #36 durante: idéntica.
- **BD frente a persistido:** #25 durante: cambia usage_plan, cantidad, instrucciones; #36 durante: idéntica; nueva #5 durante; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere intensidad high → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: aplica hasta 150 min → #1–8, 17–34
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: aplica hasta 75 min; requiere intensidad high → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: tasa por hora sin cadencia oficial verificada (cadence_unverified) → #1–8, 18–24, 26–34
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- durante · caffeine: una porción aporta 0.96 mg/kg (< 2); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- durante · caffeine: una porción aporta 1.28 mg/kg (< 2); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

### Sesión 53: 10K, 60 min, intensidad alto

- **Registro en la BD:** fecha 2026-12-29, inicio 16:00:00, tipo fuerza, clima calido, sin notas.
- **Sesión normalizada:**

| Entrada | Intensidad | Ambiente | Tipo | Familia |
|---|---|---|---|---|
| App | `null` | `null` | `strength` | `running` |
| BD | `high` | `heat` | `strength` | `running` |

- **Claims aplicables (BD):** 127, 130, 132, 441, 133, 134, 135, 138, 143, 144, 148, 147, 149, 150, 151.
- **Claims perdidos con la entrada de la app:** ninguno.
- **Pares elegibles (BD):** despues · protein: #11–13, 39–44; antes · protein: #13, 39–44; durante · sodium: #36.
- **Plan con la entrada de la app (el guardado):**
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-50; avisos: 1.
- **Decisiones por hueco (app):**
  - `antes|protein_support`: P1: sesión de intensidad baja sin objetivo muscular o de recuperación
  - `despues|protein_support`: P1: sesión de intensidad baja sin objetivo muscular o de recuperación
- **Plan con la entrada de la BD (esperado):**
  - **durante · hidratación:** HYDRO Tablet Berry (#36). 1 porción (500 ml, ≈690 mg/L de sodio; rango respaldado 500–700 mg/L). Objetivo: 500–700 mg/L. Tiempo: `progressive`, min 5-50; avisos: 1.
  - **despues · proteína:** REGO Rapid Recovery (#11), opcional. 1 porción (20 g). Objetivo: 20–40 g. Tiempo: `after`; avisos: 0. Alternativas: #12:after, #13:after. Políticas: P1.
- **Decisiones por hueco (BD):**
  - `antes|protein_support`: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)
- **Fases omitidas (BD):** antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
- **App frente a persistido:** #36 durante: idéntica.
- **BD frente a persistido:** #36 durante: idéntica; nueva #11 despues.

<details><summary>Productos rechazados y motivos (entrada de la BD)</summary>

- antes · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- durante · caffeine: rol funcional no compatible → #1, 3, 4, 6–9, 11–13, 17–20, 23–26, 29–36, 39–44
- diario · protein: daily_chronic no se deriva de guías de ingesta total de macronutrientes → #1–13, 17–44
- después · protein: rol funcional no compatible → #1–10, 17–38
- antes · protein: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: requiere >60 min; la fuente se refiere a resistencia aeróbica, no a fuerza → #1–8, 17–34
- después · carbohydrate: rol funcional no compatible → #1–10, 17–38
- durante · carbohydrate: condiciones del claim: la fuente se refiere a resistencia aeróbica/intermitente/HIIT, no a fuerza → #1–8, 17–34
- antes · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 19–24, 26–34
- durante · carbohydrate: condiciones del claim: requiere >150 min; la fuente se refiere a resistencia aeróbica, no a fuerza → #1–8, 17–34
- durante · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #1–4, 6–8, 17–34
- durante · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- después · sodium: rol funcional no compatible → #1–7, 11–13, 17–32, 39–44
- antes · sodium: rol funcional no compatible → #1, 2, 4–7, 11–13, 17–22, 25–32, 39–44
- durante · carbohydrate: condiciones del claim: la fuente se refiere a resistencia aeróbica, no a fuerza → #1–8, 17–34
- durante · caffeine: condiciones del claim: la fuente se refiere a resistencia aeróbica, no a fuerza → #2, 5, 10, 21, 22, 27, 28, 37, 38
- antes · caffeine: condiciones del claim: la fuente se refiere a resistencia aeróbica, no a fuerza → #2, 5, 10, 21, 22, 27, 28, 37, 38
- antes · caffeine: una porción aporta 0.96 mg/kg (< 3); requiere cadencia oficial verificada → #2, 10, 22, 37, 38
- antes · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #3, 8–10, 23, 24, 33–38
- durante · sodium: la porción no declara volumen de bebida → #3, 9, 10, 23, 24
- durante · carbohydrate: condiciones del claim: requiere ≥150 min; la fuente se refiere a resistencia aeróbica, no a fuerza → #4, 17, 25
- antes · caffeine: la ficha oficial revisada no contempla este uso → #5
- antes · carbohydrate: la ficha oficial revisada no contempla este uso → #5, 17, 18, 25
- durante · carbohydrate: la ficha oficial revisada restringe este uso: P4: solo en las fases finales de ejercicio prolongado (> 150 min) → #5
- después · sodium: la ficha oficial revisada no contempla este uso → #8
- durante · sodium: 1000 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #8, 33, 34
- durante · carbohydrate: rol funcional no compatible → #9–13, 35–44
- antes · carbohydrate: rol funcional no compatible → #9–13, 35–44
- después · sodium: el claim no permite derivar una dosis aplicable a esta sesión → #9, 10, 33–38
- antes · protein: la ficha oficial revisada no contempla este uso → #11, 12
- después · carbohydrate: condiciones del claim: requiere un intervalo de recuperación corto entre sesiones (< 4 h), dato que la app no registra → #11–13, 39–44
- después · carbohydrate: el claim no permite derivar una dosis aplicable a esta sesión → #11–13, 39–44
- antes · caffeine: una porción aporta 1.28 mg/kg (< 3); requiere cadencia oficial verificada → #21
- antes · caffeine: cantidad por porción no declarada → #27, 28
- durante · sodium: 1740 mg/L supera el rango respaldado (500–700 mg/L); requiere otro claim revisado o una preparación oficial que lo diluya → #35, 37, 38

</details>

---

## 7. Origen de las inconsistencias

| Posible origen | Resultado |
|---|---|
| Configuración del entorno | Descartado |
| Diferencias entre bases de datos | Descartado: la app usa la principal, con el corpus completo |
| Corpus científico | Descartado para H1–H4. Límites reales: sin mínimo para más de 150 min a intensidad media y sin claims de volumen de líquido |
| Recuperación de candidatos | Descartado: el plan es idéntico con los 50 productos |
| **Normalización de variables** | **Causa raíz de H1, H2, H3, H4 y A1** |
| Elegibilidad científica | Correcta con la entrada normalizada |
| Políticas operativas | P1, P3 y P6 funcionan, pero interpretan un dato desconocido como intensidad baja |
| **Selección de productos** | **Causa de H6** |
| Generación de explicaciones | Contradicción sobre la opcionalidad de HYDRO (H5) |

---

## 8. Propuesta de solución (no implementada)

| Prioridad | Hallazgo | Causa raíz | Evidencia técnica | Archivo | Solución propuesta | Pruebas necesarias |
|---|---|---|---|---|---|---|
| **P0** | H1, H2, H3, H4 y A1 | Se pasa al motor `req.body` en vez de la sesión guardada | Reproducción idéntica con `alta`; resultado esperado con `alto` | `controllers/trainingController.js:90-97` | Construir `trainingData` con los campos de `session`, igual que hace `updateSession` | Crear una sesión por API con `alta` y `soleado` y comprobar que el servicio recibe `alto` y `calido`. Crear y regenerar deben dar el mismo plan. Repetir las 9 sesiones |
| **P1** | Fallo silencioso ante valores desconocidos | `normalizeSession` devuelve `null` sin avisar | `intensity = null` en las 9 sesiones | `services/evidenceEligibilityService.js`, `normalizeSession` | Aceptar también los valores de la app y registrar un aviso si llega un valor no vacío que no se reconoce. Un único mapa compartido con el modelo | Todas las opciones del formulario, en ambos vocabularios. Un valor inventado genera aviso |
| **P1** | H6 | Se descartan los planes sin mínimo | `fuelingDiscrete` es viable: 3, 4 y 6 porciones | `services/evidenceEligibilityService.js:1305` | Cambiar la condición a `d.viable && d.servings_max != null` y recalcular el texto de la alternativa con `discreteQuantity` | Alternativas de 185, 240 y 360 min en `max_only`, con y sin Nootropics, sin avisos. Revisar cómo las muestra el frontend |
| **P1** | A4 | Entrada sin normalizar | Lectura del código | `controllers/recommendationController.js:23` | Aplicar la misma normalización | Petición con `alta` y con `alto`: mismo plan |
| **P2** | H5: 500 ml confundidos con la hidratación total | El plan no distingue ambos conceptos | Ventana de 345 min para 500 ml | `services/evidencePromptService.js` y frontend | Añadir una nota del servidor: «500 ml es el volumen de preparación de esta porción, no tu necesidad total de líquido» | La nota aparece en toda bebida con volumen |
| **P2** | H5: sesiones cortas | El claim de sodio no tiene condición de duración | Sesión 46 | **Requiere decisión** | Opciones: (a) mantenerlo; (b) marcarlo como opcional y sin aviso; (c) nueva política operativa con duración mínima. Recomiendo (b) para los respaldos contextuales con cadencia no verificada | 30, 60 y 360 min, con sudoración media y alta |
| **P2** | H5: explicación contradictoria | El validador solo comprueba un sentido | Al menos 5 de 9 textos | `services/evidencePromptService.js`, validador | Rechazar «opcional» cuando `optional = false`. Si se elige la opción (b) anterior, este caso desaparece para HYDRO | Explicación con «opcional» en un producto no opcional: se usa el respaldo |
| **P2** | A2 | Columna `varchar(100)` y recorte | Longitud 100 en 3 recomendaciones | `models/recommendationModel.js:73-74` | Mostrar `usage_plan.text`, que está completo, o acortar el texto. Ampliar la columna exigiría una migración | Ningún texto mostrado termina cortado |
| **P3** | Motivo de P1 engañoso | Un solo mensaje para varios casos | «Sesión corta» en 360 min | `services/recommendationPolicy.js` | Separar los mensajes de duración, intensidad e intensidad desconocida, sin cambiar la regla | Un mensaje por cada caso |
| **P3** | A3 | La versión no se incluye al guardar | `toRecommendationInput` no la contiene | `services/evidenceRecommendationService.js` | Guardarla en `usage_plan`, sin migración | La recomendación guardada incluye la versión |

**Orden sugerido:** P0 con su prueba de API, repetir las nueve sesiones y, después, H6. Las decisiones sobre H5 pueden esperar a ver esos resultados.

### Errores reales frente a variaciones justificadas

| Error real | Comportamiento justificado |
|---|---|
| Gel no opcional a los 60 y 65 min de intensidad alta | HYDRO presente por la sudoración alta declarada |
| Sin REGO en 7 sesiones | Sin REGO en las sesiones 46 y 50 |
| Sin Nootropics en 44, 51 y 52 | Sin Nootropics en las sesiones de 150 min o menos |
| Máximo sin mínimo en la sesión 51 | Máximo sin mínimo en las sesiones 44 y 52 |
| Alternativas `undetermined` | 2–3 geles en 120 min a intensidad baja: AIS no exige intensidad para 1–2,5 h |
| Texto de cantidad cortado | Sin gel en la sesión de fuerza: los claims son de resistencia o intermitente |

### Recomendaciones históricas

No se propone modificarlas. Las nueve sesiones se generaron con la entrada defectuosa y **no deben usarse como resultado de validación** del recomendador. Conviene repetirlas como sesiones nuevas tras la corrección: editar las actuales borraría y regeneraría sus recomendaciones.

---

## 9. Consultas realizadas

Todas de solo lectura:

- `user_profiles` y `user_product_feedback` del usuario 19 (sin feedback).
- `training_sessions`, `recommendations`, `recommendation_alternatives` y `recommendation_evidence` de las sesiones 44 y 46–53, y la evidencia de la 43.
- En ambas BD: conteos de todas las tablas, `schema_migrations`, `evidence_sources`, `evidence_claims`, `v_claim_timing_support`, `product_type_functional_roles`, `functional_role_nutrients`, `product_ingredients` y `product_formulations`.
- Modelos de `product_embeddings` y `evidence_chunks`.
- Las consultas propias de `getStructuralCandidates` y `loadEligibilityInputs`.

Núcleo de la reproducción:

```javascript
const session = normalizeSession(trainingData, profile); // con valores de la app y con valores de la BD
const inputs = await loadEligibilityInputs(structuralIds);
const { eligible, rejected, caffeineBands, p6Context } = computeEligibility(inputs, session, {});
const { selected, decisions } = selectSlots(eligible, { session, caffeineBands });
```
