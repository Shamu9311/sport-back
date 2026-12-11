# Informe de corrección del timing nutricional (Evidence RAG)

- **Fecha:** 2026-12-11.
- **Repositorios:** `sport-back` (`SportBack-funcionalBack`, base `f22090f`) y `sport-front` (`Sport-Funcional`, base `34a0f85`).
- **Rama de trabajo en ambos:** `fix/timing-nutricional`. **Sin commits y sin merge**: el merge queda pendiente de que revises este informe.
- **Configuración que no cambia:** `USE_EVIDENCE_RAG=true`, Gemini `gemini-3.5-flash-lite`, recuperación híbrida, selección determinista, P1–P4, trazabilidad.
- **Política nueva:** `POLICY_VERSION = 'p-2026-12-11'`.
- **Artefactos:** todo lo citado está en `reports/timing-nutricional-final/` (backend).

---

## 1. Resumen

**Qué cambia**

1. **Plan temporal estructurado.** Cada recomendación lleva `usage_plan.timing_plan`, calculado por el servidor y persistido en el JSONB existente (sin migración). El plan incluye:
   - fase y referencia (inicio o final de la sesión);
   - formato de consumo (gel o porción discreta frente a bebida progresiva);
   - tomas, con minuto orientativo y ventana;
   - intervalo, que solo aparece si es exacto;
   - estrategias excluyentes, cada una con sus porciones, CHO, cafeína y tomas;
   - origen (`basis`);
   - recordatorios.
2. **P5 (distribución).** Fórmula `t_k = D·(2k−1)/(2N)`:
   - redondeo a 5 min solo si la distribución sigue siendo válida; si no, redondeo al minuto; si tampoco, no hay plan;
   - margen operativo de 10 min antes del final;
   - ventana de ±15 min por toma;
   - se respeta la cadencia oficial por hora.
   - Una toma única nunca muestra un intervalo de repetición.
3. **P6 (45–75 min, alta intensidad).**
   - En ese contexto se aplica la orientación AIS: pequeñas cantidades o enjuague bucal.
   - Los rangos generales sin condición de intensidad no fijan una porción comercial.
   - A los 60 min exactos con alta intensidad no hay gel.
   - Entre 61 y 75 min, Kerksick (> 60 min, alta intensidad) respalda un gel **opcional y sin recordatorios**.
4. **P7 (antes y después).** "Antes" se refiere al inicio y "después" al final de la sesión.
   - Los avisos de 30 min son un criterio del sistema.
   - Si existe una instrucción oficial verificada del momento (REGO, REGO+), se muestra como "ficha oficial".
5. **Kerksick.** El claim `carbohydrate-30-60-during` pasa a exigir > 60 min (`min_exclusive: true`) e incluye una nota sobre el proxy de intensidad y la solución al 6–8 %. Se hizo respaldo, dry-run, ingesta versionada (run 78) y verificación de integridad 37/37.
6. **Gemini.**
   - Recibe `plan_temporal` en el contexto.
   - El prompt tiene 8 reglas nuevas (9–16): solo explica, nunca da instrucciones temporales.
   - Dos validadores nuevos: uno temporal y otro de cantidades por unidad; ninguno se basa solo en una lista de números.
   - Si una explicación no pasa la validación, se usa un respaldo determinista individual, saneado.
7. **Frontend.**
   - Muestra el plan del servidor sin reconstruirlo.
   - Los recordatorios salen solo de `timing_plan.reminders`.
   - Ya no se generan avisos vencidos ni avisos "durante" en recomendaciones históricas.
   - "Después" se calcula desde la hora de fin.
   - Al editar o regenerar se cancelan los avisos anteriores.
8. **Seguridad.** `TRUST_PROXY` usa ahora `/^\d+$/`, con su prueba propia.

**Resultados**

| Prueba | Resultado |
|---|---|
| Backend | 23 archivos, 280 pruebas, todas correctas (vitest, ejecución final con el código definitivo) |
| Frontend (Jest) | 10 suites, 68 pruebas, todas correctas |
| TypeScript del frontend | 34 errores, los mismos que la línea base (ninguno nuevo; ninguno en los archivos modificados) |
| 15 escenarios técnicos | Ejecutados antes y después; cambios clasificados en la sección 9 |
| Ejecución con Gemini real | Plan idéntico con y sin Gemini en los 15 escenarios; ninguna explicación aceptada contiene instrucciones temporales |

---

## 2. Archivos modificados

### Backend (`SportBack-funcionalBack`)

| Archivo | Cambio |
|---|---|
| `app.js` | `TRUST_PROXY`: `/^d+$/` → `/^\d+$/` |
| `data/evidence/sources/batch1/04_kerksick_2017_timing.json` | Claim `carbohydrate-30-60-during`: `min_exclusive: true` y `notes` (diff en la sección 4) |
| `services/recommendationPolicy.js` | `POLICY_VERSION`; constantes y documentación de P5, P6 y P7; nota de "opcional sin recordatorios" |
| `services/timingPlanService.js` (**nuevo**) | `distributeIntakes` (P5), `consumptionFormat`, `minimumFeasible`, `buildTimingPlan`, `timingPlanText` |
| `services/evidenceEligibilityService.js` | Ver lista debajo |
| `services/evidencePromptService.js` | `plan_temporal` en el contexto; reglas 9–16; `temporalViolation`; `unsupportedQuantity` reescrito; respaldo determinista saneado; el texto del plan pone primero la estrategia sin opcional |
| `services/evidenceRecommendationService.js` | Motivo P6 en las fases omitidas; `interval_minutes` persistido solo si hay más de un recordatorio con intervalo exacto |
| `test/evidence/fixtures/corpus.js` | Kerksick exclusivo; claim AIS 45–75 "small"; bebida de combustible (tipo BETA Fuel 80) |
| `test/evidence/recommendationTiming.test.js` (**nuevo**) | 44 pruebas (sección 10) |
| `test/security/trustProxy.test.js` (**nuevo**) | 3 pruebas |
| `test/evidence/recommendationEligibility.test.js`, `test/evidence/recommendationSlots.test.js` | Expectativas actualizadas por cambios esperados (sección 10) |

Cambios en `services/evidenceEligibilityService.js`:
- P6 (`shortHighIntensityContext`, rechazo de rangos generales, marca `p6`);
- `fuelingDiscrete` sin intervalo cuando hay una sola porción;
- comprobación de viabilidad P5;
- plan por defecto sin opcional;
- `timing_plan` en las recomendaciones y en las alternativas;
- `timing_details` de la ficha oficial.

### Frontend (`Sport-Funcional`)

| Archivo | Cambio |
|---|---|
| `src/types/UserTypes.ts` | Tipos `TimingPlan`, `TimingStrategy`, `TimingIntake`, `TimingReminder`, `TimingWindow`, `TimingBasis` |
| `src/utils/format.ts` | `formatTimingPlanWhen`, `timingBasisText` (incluye la ficha oficial); `formatConsumptionWhen` usa el plan y, sin él, no muestra "cada X" si la porción es única |
| `src/utils/recommendationSlots.ts` | Una línea por estrategia (`strategyLine`); sin el intervalo mezclado "1 cada ~X–Y" |
| `src/components/TrainingDetailModal.tsx` | "Cuándo" desde el plan, origen del momento y nota de recordatorios |
| `src/services/notificationService.ts` | `buildConsumptionReminders` (pura, probada); `scheduleRecommendationReminders`; eliminado el aviso inmediato de 5 s para avisos vencidos |
| `app/(tabs)/training.tsx` | Cancelación antes de reprogramar; reprogramación al editar sin regenerar; cancelación antes de regenerar |
| `__tests__/timingPlan.test.ts`, `__tests__/notificationSchedule.test.ts` (**nuevos**) | 13 y 14 pruebas |

---

## 3. P5 y P6 finales

### P5: distribución temporal (criterio operativo, no científico)

- **Fórmula:** `t_k = D·(2k−1)/(2N)`. Las N tomas caen en el centro de N tramos iguales de la sesión de duración D.
- **Redondeo:**
  - primero a 5 min;
  - si el resultado no es válido, al minuto (`rounding: "minute"`);
  - si tampoco es válido, no hay distribución viable: se busca otra estrategia o producto, o se omite la recomendación;
  - nunca se reducen las porciones por debajo del mínimo necesario.
- **Validaciones tras el redondeo:**
  - primera toma > inicio;
  - última toma < final y ≤ D − 10 (margen operativo de 10 min);
  - sin minutos duplicados y en orden estrictamente creciente;
  - cadencia oficial respetada en cualquier ventana deslizante de 60 min;
  - ventanas de ±min(15, tramo/2), recortadas, sin solapes y conteniendo su minuto;
  - total de porciones, objetivo nutricional (g/h), cafeína acumulada y complementos validados en el plan.
- **Intervalo:** `interval_minutes` solo si todos los huecos son iguales. Si no, `interval_approx_minutes`, y la interfaz dice "aprox. una cada X" junto a las tomas individuales.
- **D/(2N) ≥ 10 no siempre se cumple.** Por eso el margen final se valida explícitamente y no se asume.
- **Bebidas:** se reparten en tramos de consumo progresivo (`minute: null`, ventana "a sorbos"). Nunca se indica "toma la porción entera en el minuto X". El recordatorio marca el inicio del tramo.
- **Texto en código:** «P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto.»

### P6: solapamiento de las guías AIS en 45–75 min (resolución operativa, no prohibición)

- **Contexto P6:** existe un claim de carbohidrato "durante" sin dosis, con efecto positivo o mixto, con intensidad explícita y `max_exercise_minutes`, cuyas condiciones cumple la sesión. En el corpus real son AIS `ais-gel-carb-45-75-small` y `ais-drink-carb-45-75-small`.
- **Efectos dentro de ese contexto:**
  - Los claims de dosis "durante" sin condición explícita de alta intensidad (AIS 1–2,5 h) se rechazan para fijar la porción, con el motivo «P6: rango general sin condición de intensidad…».
  - Solo un claim cuantitativo independiente que exija alta intensidad y aplique a la sesión puede respaldar una opción comercial. Hoy ese claim es Kerksick, que exige > 60 min.
  - Esa opción se marca **opcional**, sin recordatorios, con la nota P6 y el claim AIS como contexto.
  - 40 g no se equiparan a "pequeñas cantidades".
- **Resultados:**
  - 45–60 min: no hay producto "durante"; el motivo de omisión es P6, no "rol funcional no compatible".
  - 61–75 min: gel opcional, una toma, sin intervalo ni recordatorios.
  - Desde 76 min: lógica normal.
- **La recuperación es independiente.** Nunca se mueve un gel a "después".

### P7: antes y después

- **Antes:** ventana orientativa en la hora previa (−60 a −15) y aviso 30 min antes del inicio.
- **Después:** referencia `session_end`, ventana de 0 a 120 min tras terminar y aviso 30 min después de terminar.
- Son un criterio del sistema: no hay ventana anabólica obligatoria ni el plan afirma que todo suplemento deba tomarse 30 min antes.
- **Productos opcionales:** no tienen recordatorio automático.
- **Ficha oficial:** si la ficha revisada describe el momento, se expone en `official_instruction` (origen `manufacturer`) y la interfaz la muestra como "Ficha oficial del producto: …". Es el caso de REGO («Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.») y REGO+.

---

## 4. Diff de claims

Solo se modificó un claim. Ningún claim AIS se tocó y no se añadieron fuentes.

```diff
--- a/data/evidence/sources/batch1/04_kerksick_2017_timing.json
+++ b/data/evidence/sources/batch1/04_kerksick_2017_timing.json
@@ -65,12 +65,14 @@
       "conditions": {
         "min_exercise_minutes": 60,
+        "min_exclusive": true,
         "intensity": [
           "high"
         ],
         "exercise_type": [
           "endurance"
-        ]
+        ],
+        "notes": "La fuente (punto 4) se refiere a ejercicio prolongado de más de 60 min a más del 70 % del VO2max, con consumo distribuido durante el ejercicio, especialmente por encima de 70 min. La app no mide el VO2max: usa la intensidad declarada 'alto' o 'muy alto' como proxy operativo. La frecuencia de 10–15 min que cita la fuente se refiere a una solución de carbohidratos y electrolitos al 6–8 %, no a geles enteros, y no se usa para programar tomas."
       },
```

- "alto" y "muy alto" se normalizan a `high`. Lo comprueban la prueba «muy alta intensidad se normaliza como alta» y la ejecución real de 61 min con "muy alto" (sección 8).
- La frecuencia de 10–15 min **no se usa** para programar tomas.
- El punto 9 de Kerksick (proteína desde justo después hasta 2 h) no se convirtió en obligación: P7 usa 30 min como aviso operativo.

---

## 5. `timing_plan` final (esquema)

```jsonc
"usage_plan": { …campos existentes…,
  "timing_plan": {
    "version": 1,
    "phase": "antes|durante|despues|diario",
    "reference": "session_start|session_end|daily",
    "session_minutes": 180,
    "format": "discrete|progressive_drink",
    "optional": false,
    "mode": "before|after|single|distributed|progressive|window|max_only|daily|undetermined",
    "servings": 3,
    "first_intake_minute": 30, "last_intake_minute": 150,
    "interval_minutes": 60,             // solo si todos los huecos son iguales
    "interval_approx_minutes": null,    // si el redondeo deja huecos desiguales
    "intakes": [ { "minute": 30, "reminder_minute": 30, "window": { "from_minute": 15, "to_minute": 45 }, "mode": "intake|progressive", "product_id": 25 } ],
    "window": { "from_minute": 15, "to_minute": 165, "basis": "operational_policy" },
    "operational_intake": { … },        // solo en mode "window": minuto del sistema dentro de la ventana del fabricante
    "official_instruction": { "text": "…", "claim_key": "…", "basis": "manufacturer" },   // antes/después, si la ficha lo describe
    "basis": "scientific_evidence|manufacturer|operational_policy|undetermined",
    "basis_note": "…",
    "policies": ["P5", "P6"],
    "strategies": [ { "id": "minimum|maximum|with_optional_minimum|with_optional_maximum|orientative_max|with_optional_orientative_max",
                      "label": "…", "includes_optional": false, "servings": 3, "servings_max": null, "products": [ … ],
                      "total_carbohydrate_g": 120, "caffeine_mg": 0, "caffeine_mg_per_kg": 0, "intakes": [ … ],
                      "interval_minutes": 60, "interval_approx_minutes": null, "rounding": "5min|minute",
                      "constraints": [ … ], "reminders": true } ],
    "default_strategy": "minimum",
    "discarded_strategies": [ { "id": "…", "reason": "…" } ],
    "reminders": [ { "reference": "session_start|session_end|daily", "minute": 30, "kind": "intake|progressive_start|before|after|daily", "label": "Toma 1 de 3" } ],
    "reminder_note": "…"
  } }
```

**Reglas de los recordatorios:**
- Solo los genera la estrategia por defecto de una recomendación **no opcional**.
- Nunca se generan para alternativas, estrategias con opcional, máximos orientativos ni ventanas del fabricante (Nootropics).

**Compatibilidad:**
- `interval_minutes` y el prefijo `[interval_minutes=N]` se mantienen para clientes antiguos.
- Solo llevan valor si hay más de un recordatorio con intervalo exacto. Una toma única guarda `null`.

---

## 6. Prompt de Gemini actualizado

**Cambios en el contexto:**
- Cada producto incluye `plan_temporal` (fase, referencia, modo, formato, tomas, minutos, ventana con su origen, intervalo, origen, estrategias con o sin recordatorios, opcional y nota).
- No se envían fechas, horas reales ni notas del usuario.
- `plan_fijado_por_el_servidor` pone primero la estrategia sin opcional y presenta la estrategia con opcional como «opción distinta… son dos opciones, no se suman».

Ejemplo real (S04, MTB 180 min) del contexto enviado:

```json
[
 {
  "fase": "durante",
  "referencia": "session_start",
  "modo": "distributed",
  "formato": "discrete",
  "tomas": 3,
  "momentos_min": [
   30,
   90,
   150
  ],
  "ventana": {
   "desde_min": 15,
   "hasta_min": 165,
   "origen": "operational_policy"
  },
  "intervalo_min": 60,
  "origen": "operational_policy",
  "estrategias": [
   {
    "id": "minimum",
    "recordatorios": true
   },
   {
    "id": "maximum",
    "recordatorios": false
   },
   {
    "id": "with_optional_minimum",
    "opcional": true,
    "recordatorios": false
   },
   {
    "id": "with_optional_maximum",
    "opcional": true,
    "recordatorios": false
   }
  ],
  "nota": "P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto."
 },
 {
  "fase": "durante",
  "referencia": "session_start",
  "modo": "window",
  "formato": "discrete",
  "tomas": 1,
  "momentos_min": [
   150
  ],
  "ventana": {
   "desde_min": 120,
   "hasta_min": 180,
   "origen": "manufacturer"
  },
  "origen": "manufacturer",
  "opcional": true,
  "nota": "La ventana (última parte de la sesión) procede de la ficha oficial; el minuto orientativo dentro de ella y el margen de 10 min antes del final son criterios del sistema (P5), no del fabricante."
 },
 {
  "fase": "despues",
  "referencia": "session_end",
  "modo": "after",
  "formato": "discrete",
  "tomas": 1,
  "ventana": {
   "desde_min": 0,
   "hasta_min": 120,
   "origen": "operational_policy"
  },
  "origen": "operational_policy",
  "opcional": true,
  "nota": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria."
 }
]
```

Se conservan las 8 reglas anteriores y se añade la sección nueva:

```text
REGLAS DE TIEMPO (el servidor fija el momento de consumo en "plan_temporal"; tú no):
9. Explica solo la finalidad nutricional, la justificación científica, la aplicabilidad de las fuentes, sus limitaciones y, si corresponde, el carácter opcional. No escribas instrucciones de consumo propias.
10. Distingue la duración de la sesión, el intervalo entre tomas y el momento de consumo: la duración no es el minuto de ninguna toma y un intervalo no es una hora de consumo.
11. No escribas minutos, horas, intervalos ni momentos de toma ("cada X min", "a los X min", "al minuto X", "al final", "al terminar", "dentro de X min"). Puedes citar la duración de los estudios solo para describir a qué ejercicio se aplica la evidencia.
12. Nunca indiques consumir durante el ejercicio algo que deba tomarse después de terminar, ni al revés; no cambies la "fase" ni el "plan_temporal".
13. Si el plan solo tiene una ventana orientativa, no la conviertas en un momento exacto. Si su "origen" es "operational_policy", no lo presentes como evidencia científica.
14. Un máximo orientativo no es una pauta obligatoria, y una cantidad de un estudio no es una instrucción para este producto.
15. No repitas cantidades ni tiempos: el usuario ya los ve en la tarjeta.
16. No afirmes que existe una ventana obligatoria de recuperación (p. ej. "ventana anabólica de 30 min").
```

**Validación** (`validateExplanations`): primero la temporal y después la de cantidades.

- **`temporalViolation`**:
  - Detecta indicaciones de tiempo: "cada N", "a los N min", "minuto N", "dentro de N min", "N min antes/después/tras" y la ventana anabólica.
  - Detecta contradicciones de fase en frases imperativas (por ejemplo, "al terminar" para un producto "durante").
  - Los números de tiempo solo se admiten si salen del texto de la evidencia citada o de la duración de la sesión, y además en frases **no imperativas**.
- **`unsupportedQuantity`**:
  - Agrupa las cantidades por unidad.
  - Admite las cifras del plan del servidor.
  - Las cifras de la evidencia solo se admiten en frases no imperativas.
  - En planes "hasta", de máximo orientativo u opcionales, rechaza frases de obligación.
- **Si una explicación falla**, solo esa recomendación usa `deterministicExplanation`, que filtra las frases del claim que fallen cualquiera de los dos validadores. Ejemplo: «Consume una solución al 6–8 % cada 10–15 min» se elimina.
- El plan temporal **no** depende de la respuesta del modelo.

---

## 7. Simulaciones antes y después (60 min, alta intensidad, ciclismo, 70 kg)

**Antes** (código `f22090f`, tomado de la propuesta, reproducido con la BD real):

- **Contexto enviado a Gemini:** `"plan_fijado_por_el_servidor": "1 porción(es) de este producto en la sesión (aprox. una cada 60–60 min) …"`. No había estructura temporal.
- **API:** `interval_minutes: 60`, `consumption_instructions: "[interval_minutes=60] 1 porción(es)… (aprox. una cada 60–60 min)…"`. Kerksick se aplicaba con 60 min exactos.
- **Tarjeta:** «Durante el entrenamiento · cada 60 min».
- **Aviso:** se disparaba en el **minuto 0**.
- **Otros casos:** "después" se calculaba como inicio + 30; los avisos vencidos saltaban a los 5 s.

**Después** (código actual, BD real, Gemini interceptado):

- No hay gel. «durante» se omite con el motivo: *P6: para sesiones de 45–75 min de alta intensidad sostenida, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; no hay respaldo cuantitativo independiente para recomendar una porción completa de un producto.*
- REGO aparece después, opcional, con referencia `session_end`, ventana 0–120, la instrucción oficial expuesta y **sin recordatorios**.
- JSON completo en la sección 8.1.

Casos límite con la BD real (perfil de resistencia, 70 kg, cafeína media; archivo `ejemplos/limites.txt`):

| Sesión | "Durante" | Timing y recordatorios | Motivo |
|---|---|---|---|
| 44 min alta | — | — | «rol funcional no compatible» (AIS: < 45 min no se necesita) |
| 45 min alta | — | — | P6 |
| 59 min alta | — | — | P6 |
| 60 min alta | — | — | P6 (Kerksick exige > 60) |
| 61 min alta | Gel **opcional** | toma única aprox. min 30 (ventana 15–45), sin intervalo, **0 avisos** | Kerksick + P6 |
| 61 min muy alta | Igual que 61 min alta | Igual | Normalización |
| 75 min alta | Gel **opcional** | toma única aprox. min 40, 0 avisos | Kerksick + P6 |
| 76 min alta | Gel (no opcional) | toma única aprox. min 40, **1 aviso** (+40), sin intervalo | Fuera de P6 |
| 60 min fuerza | — | REGO opcional después, sin aviso | Sin geles por duración |
| 120 min baja | 2–3 geles | mínimo: 2 tomas a los min 30 y 90 (una cada 60), con avisos; máximo: 3 tomas a los min 20, 60 y 100 (una cada 40), sin avisos | AIS 1–2,5 h |

---

## 8. Ejemplos completos (BD real, Gemini interceptado)

Los recordatorios del cliente salen de `timing_plan.reminders`, con `buildConsumptionReminders`. Las horas de la tabla parten de un **inicio de ejemplo a las 08:00** y aplican la regla probada:
- `session_start` + minuto;
- `session_end` = inicio + duración + minuto;
- los avisos vencidos se omiten.

| Ejemplo | Plan por defecto | Avisos (inicio 08:00) | Estrategias sin avisos |
|---|---|---|---|
| 60 min alta, ciclismo | Sin "durante" (P6); REGO opcional después | Ninguno (REGO es opcional) | — |
| 90 min alta, ciclismo | 2 geles en los min 25 y 70, una cada 45 min | 08:25 «Toma 1 de 2», 09:10 «Toma 2 de 2» | — |
| 180 min alta, MTB | 3 geles en los min 30, 90 y 150, una cada 60 min (120 g, 0 mg de cafeína) | 08:30, 09:30, 10:30 | Ver nota 180 min |
| 240 min alta, trail | 3 geles en los min 40, 120 y 200, una cada 80 min (120 g) | 08:40, 10:00, 11:20 | Ver nota 240 min alta |
| 240 min media, trail | Máximo orientativo ≤ 9 geles, sin calendario | Ninguno | Ver nota 240 min media |

**Notas de la tabla:**

- **180 min alta, MTB.** Estrategias sin avisos:
  - máximo: 4 geles en los min 25, 70, 115 y 160, una cada 45 min (160 g);
  - con Nootropics (mínimo): 2 geles + Nootropics en los min 30, 90 y 150 (120 g, 200 mg ≈ 2,86 mg/kg);
  - con Nootropics (máximo): 3 geles + Nootropics en los min 25, 70, 115 y 160.
  - El Nootropics tiene ventana oficial 120–180 y minuto del sistema 150.
- **240 min alta, trail.** Estrategias sin avisos:
  - máximo: 6 geles, uno cada 40 min (240 g);
  - con Nootropics: 2 geles + Nootropics en los min 40, 120 y 200, o 5 geles + Nootropics, uno cada 40 min.
  - El Nootropics tiene ventana 180–240 y minuto 200.
- **240 min media, trail.**
  - Con Nootropics: ≤ 8 geles + Nootropics (200 mg).
  - El Nootropics tiene ventana 180–240 y minuto orientativo 210.

### 8.1 · 60 min, alta intensidad, ciclismo

```json
[
 {
  "product": "REGO Rapid Recovery",
  "phase": "despues",
  "quantity": "1 porción (20 g)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "despues",
   "session_minutes": 60,
   "format": "discrete",
   "optional": true,
   "official_instruction": {
    "text": "Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.",
    "claim_key": "current-rego-post",
    "basis": "manufacturer"
   },
   "reference": "session_end",
   "mode": "after",
   "servings": 1,
   "window": {
    "from_minute": 0,
    "to_minute": 120,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P7"
   ],
   "basis_note": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 }
]
```

### 8.2 · 90 min, alta intensidad, ciclismo

```json
[
 {
  "product": "BETA Fuel 40g Gel Orange",
  "phase": "durante",
  "quantity": "2 porción(es) en la sesión (≈53 g/h en promedio)",
  "interval_minutes": 45,
  "instructions": "2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora",
  "optional": false,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 90,
   "format": "discrete",
   "optional": false,
   "reference": "session_start",
   "mode": "distributed",
   "servings": 2,
   "first_intake_minute": 25,
   "last_intake_minute": 70,
   "interval_minutes": 45,
   "interval_approx_minutes": null,
   "intakes": [
    {
     "minute": 25,
     "reminder_minute": 25,
     "window": {
      "from_minute": 10,
      "to_minute": 40
     },
     "mode": "intake",
     "product_id": 25
    },
    {
     "minute": 70,
     "reminder_minute": 70,
     "window": {
      "from_minute": 55,
      "to_minute": 80
     },
     "mode": "intake",
     "product_id": 25
    }
   ],
   "window": {
    "from_minute": 10,
    "to_minute": 80,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P5"
   ],
   "basis_note": "P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto.",
   "strategies": [
    {
     "id": "minimum",
     "label": "Plan mínimo para el objetivo",
     "kind": "minimum",
     "includes_optional": false,
     "servings": 2,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 2,
       "carbohydrate_g": 80,
       "caffeine_mg": 0
      }
     ],
     "total_carbohydrate_g": 80,
     "caffeine_mg": 0,
     "caffeine_mg_per_kg": 0,
     "intakes": [
      {
       "minute": 25,
       "reminder_minute": 25,
       "window": {
        "from_minute": 10,
        "to_minute": 40
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 70,
       "reminder_minute": 70,
       "window": {
        "from_minute": 55,
        "to_minute": 80
       },
       "mode": "intake",
       "product_id": 25
      }
     ],
     "first_intake_minute": 25,
     "last_intake_minute": 70,
     "interval_minutes": 45,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 10,
      "to_minute": 80
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [],
     "reminders": true
    }
   ],
   "default_strategy": "minimum",
   "reminders": [
    {
     "reference": "session_start",
     "minute": 25,
     "kind": "intake",
     "label": "Toma 1 de 2"
    },
    {
     "reference": "session_start",
     "minute": 70,
     "kind": "intake",
     "label": "Toma 2 de 2"
    }
   ],
   "reminder_note": null
  }
 },
 {
  "product": "REGO Rapid Recovery",
  "phase": "despues",
  "quantity": "1 porción (20 g)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "despues",
   "session_minutes": 90,
   "format": "discrete",
   "optional": true,
   "official_instruction": {
    "text": "Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.",
    "claim_key": "current-rego-post",
    "basis": "manufacturer"
   },
   "reference": "session_end",
   "mode": "after",
   "servings": 1,
   "window": {
    "from_minute": 0,
    "to_minute": 120,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P7"
   ],
   "basis_note": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 }
]
```

### 8.3 · 180 min, alta intensidad, MTB

```json
[
 {
  "product": "BETA Fuel 40g Gel Orange",
  "phase": "durante",
  "quantity": "3–4 porción(es) en la sesión (≈40–53 g/h en promedio)",
  "interval_minutes": 60,
  "instructions": "3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora",
  "optional": false,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 180,
   "format": "discrete",
   "optional": false,
   "reference": "session_start",
   "mode": "distributed",
   "servings": 3,
   "first_intake_minute": 30,
   "last_intake_minute": 150,
   "interval_minutes": 60,
   "interval_approx_minutes": null,
   "intakes": [
    {
     "minute": 30,
     "reminder_minute": 30,
     "window": {
      "from_minute": 15,
      "to_minute": 45
     },
     "mode": "intake",
     "product_id": 25
    },
    {
     "minute": 90,
     "reminder_minute": 90,
     "window": {
      "from_minute": 75,
      "to_minute": 105
     },
     "mode": "intake",
     "product_id": 25
    },
    {
     "minute": 150,
     "reminder_minute": 150,
     "window": {
      "from_minute": 135,
      "to_minute": 165
     },
     "mode": "intake",
     "product_id": 25
    }
   ],
   "window": {
    "from_minute": 15,
    "to_minute": 165,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P5"
   ],
   "basis_note": "P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto.",
   "strategies": [
    {
     "id": "minimum",
     "label": "Plan mínimo para el objetivo",
     "kind": "minimum",
     "includes_optional": false,
     "servings": 3,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 3,
       "carbohydrate_g": 120,
       "caffeine_mg": 0
      }
     ],
     "total_carbohydrate_g": 120,
     "caffeine_mg": 0,
     "caffeine_mg_per_kg": 0,
     "intakes": [
      {
       "minute": 30,
       "reminder_minute": 30,
       "window": {
        "from_minute": 15,
        "to_minute": 45
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 90,
       "reminder_minute": 90,
       "window": {
        "from_minute": 75,
        "to_minute": 105
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 150,
       "reminder_minute": 150,
       "window": {
        "from_minute": 135,
        "to_minute": 165
       },
       "mode": "intake",
       "product_id": 25
      }
     ],
     "first_intake_minute": 30,
     "last_intake_minute": 150,
     "interval_minutes": 60,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 15,
      "to_minute": 165
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [],
     "reminders": true
    },
    {
     "id": "maximum",
     "label": "Plan de mayor ingesta (dentro del objetivo)",
     "kind": "maximum",
     "includes_optional": false,
     "servings": 4,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 4,
       "carbohydrate_g": 160,
       "caffeine_mg": 0
      }
     ],
     "total_carbohydrate_g": 160,
     "caffeine_mg": 0,
     "caffeine_mg_per_kg": 0,
     "intakes": [
      {
       "minute": 25,
       "reminder_minute": 25,
       "window": {
        "from_minute": 10,
        "to_minute": 40
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 70,
       "reminder_minute": 70,
       "window": {
        "from_minute": 55,
        "to_minute": 85
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 115,
       "reminder_minute": 115,
       "window": {
        "from_minute": 100,
        "to_minute": 130
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 160,
       "reminder_minute": 160,
       "window": {
        "from_minute": 145,
        "to_minute": 170
       },
       "mode": "intake",
       "product_id": 25
      }
     ],
     "first_intake_minute": 25,
     "last_intake_minute": 160,
     "interval_minutes": 45,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 10,
      "to_minute": 170
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [],
     "reminders": false
    },
    {
     "id": "with_optional_minimum",
     "label": "Si eliges BETA Fuel + Nootropics Gel",
     "kind": "with_optional_minimum",
     "includes_optional": true,
     "servings": 2,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 2,
       "carbohydrate_g": 80,
       "caffeine_mg": 0
      },
      {
       "product_id": 5,
       "product_name": "BETA Fuel + Nootropics Gel",
       "servings": 1,
       "carbohydrate_g": 40,
       "caffeine_mg": 200,
       "optional": true
      }
     ],
     "total_carbohydrate_g": 120,
     "caffeine_mg": 200,
     "caffeine_mg_per_kg": 2.86,
     "intakes": [
      {
       "minute": 30,
       "reminder_minute": 30,
       "window": {
        "from_minute": 15,
        "to_minute": 45
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 90,
       "reminder_minute": 90,
       "window": {
        "from_minute": 75,
        "to_minute": 105
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 150,
       "reminder_minute": 150,
       "window": {
        "from_minute": 135,
        "to_minute": 165
       },
       "mode": "intake",
       "product_id": 5
      }
     ],
     "first_intake_minute": 30,
     "last_intake_minute": 150,
     "interval_minutes": 60,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 15,
      "to_minute": 165
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [
      "Sustituye porciones del combustible principal: no se suma al plan sin opcional."
     ],
     "reminders": false
    },
    {
     "id": "with_optional_maximum",
     "label": "Si eliges BETA Fuel + Nootropics Gel",
     "kind": "with_optional_maximum",
     "includes_optional": true,
     "servings": 3,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 3,
       "carbohydrate_g": 120,
       "caffeine_mg": 0
      },
      {
       "product_id": 5,
       "product_name": "BETA Fuel + Nootropics Gel",
       "servings": 1,
       "carbohydrate_g": 40,
       "caffeine_mg": 200,
       "optional": true
      }
     ],
     "total_carbohydrate_g": 160,
     "caffeine_mg": 200,
     "caffeine_mg_per_kg": 2.86,
     "intakes": [
      {
       "minute": 25,
       "reminder_minute": 25,
       "window": {
        "from_minute": 10,
        "to_minute": 40
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 70,
       "reminder_minute": 70,
       "window": {
        "from_minute": 55,
        "to_minute": 85
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 115,
       "reminder_minute": 115,
       "window": {
        "from_minute": 100,
        "to_minute": 130
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 160,
       "reminder_minute": 160,
       "window": {
        "from_minute": 145,
        "to_minute": 170
       },
       "mode": "intake",
       "product_id": 5
      }
     ],
     "first_intake_minute": 25,
     "last_intake_minute": 160,
     "interval_minutes": 45,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 10,
      "to_minute": 170
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [
      "Sustituye porciones del combustible principal: no se suma al plan sin opcional."
     ],
     "reminders": false
    }
   ],
   "default_strategy": "minimum",
   "reminders": [
    {
     "reference": "session_start",
     "minute": 30,
     "kind": "intake",
     "label": "Toma 1 de 3"
    },
    {
     "reference": "session_start",
     "minute": 90,
     "kind": "intake",
     "label": "Toma 2 de 3"
    },
    {
     "reference": "session_start",
     "minute": 150,
     "kind": "intake",
     "label": "Toma 3 de 3"
    }
   ],
   "reminder_note": null
  }
 },
 {
  "product": "BETA Fuel + Nootropics Gel",
  "phase": "durante",
  "quantity": "1 porción (200 mg ≈ 2.86 mg/kg)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, aprox. en el min 150 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 180,
   "format": "discrete",
   "optional": true,
   "reference": "session_start",
   "mode": "window",
   "servings": 1,
   "window": {
    "from_minute": 120,
    "to_minute": 180,
    "basis": "manufacturer"
   },
   "basis": "manufacturer",
   "policies": [
    "P4",
    "P5"
   ],
   "basis_note": "La ventana (última parte de la sesión) procede de la ficha oficial; el minuto orientativo dentro de ella y el margen de 10 min antes del final son criterios del sistema (P5), no del fabricante.",
   "operational_intake": {
    "minute": 150,
    "window": {
     "from_minute": 135,
     "to_minute": 165
    },
    "basis": "operational_policy"
   },
   "first_intake_minute": 150,
   "last_intake_minute": 150,
   "interval_minutes": null,
   "intakes": [
    {
     "minute": 150,
     "reminder_minute": 150,
     "window": {
      "from_minute": 135,
      "to_minute": 165
     },
     "mode": "intake",
     "product_id": 5
    }
   ],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 },
 {
  "product": "REGO Rapid Recovery",
  "phase": "despues",
  "quantity": "1 porción (20 g)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "despues",
   "session_minutes": 180,
   "format": "discrete",
   "optional": true,
   "official_instruction": {
    "text": "Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.",
    "claim_key": "current-rego-post",
    "basis": "manufacturer"
   },
   "reference": "session_end",
   "mode": "after",
   "servings": 1,
   "window": {
    "from_minute": 0,
    "to_minute": 120,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P7"
   ],
   "basis_note": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 }
]
```

### 8.4 · 240 min, alta intensidad, trail

```json
[
 {
  "product": "BETA Fuel 40g Gel Orange",
  "phase": "durante",
  "quantity": "3–6 porción(es) en la sesión (≈30–60 g/h en promedio)",
  "interval_minutes": 80,
  "instructions": "3–6 porción(es) de este producto en la sesión (total 120–240 g, ≈30–60 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–5 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–240 g, ≈30–60 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 40, 120 y 200; una cada 80 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora",
  "optional": false,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 240,
   "format": "discrete",
   "optional": false,
   "reference": "session_start",
   "mode": "distributed",
   "servings": 3,
   "first_intake_minute": 40,
   "last_intake_minute": 200,
   "interval_minutes": 80,
   "interval_approx_minutes": null,
   "intakes": [
    {
     "minute": 40,
     "reminder_minute": 40,
     "window": {
      "from_minute": 25,
      "to_minute": 55
     },
     "mode": "intake",
     "product_id": 25
    },
    {
     "minute": 120,
     "reminder_minute": 120,
     "window": {
      "from_minute": 105,
      "to_minute": 135
     },
     "mode": "intake",
     "product_id": 25
    },
    {
     "minute": 200,
     "reminder_minute": 200,
     "window": {
      "from_minute": 185,
      "to_minute": 215
     },
     "mode": "intake",
     "product_id": 25
    }
   ],
   "window": {
    "from_minute": 25,
    "to_minute": 215,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P5"
   ],
   "basis_note": "P5: los minutos de cada toma son una distribución práctica del sistema (tomas repartidas a lo largo de la sesión); la evidencia fija la cantidad, no el minuto.",
   "strategies": [
    {
     "id": "minimum",
     "label": "Plan mínimo para el objetivo",
     "kind": "minimum",
     "includes_optional": false,
     "servings": 3,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 3,
       "carbohydrate_g": 120,
       "caffeine_mg": 0
      }
     ],
     "total_carbohydrate_g": 120,
     "caffeine_mg": 0,
     "caffeine_mg_per_kg": 0,
     "intakes": [
      {
       "minute": 40,
       "reminder_minute": 40,
       "window": {
        "from_minute": 25,
        "to_minute": 55
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 120,
       "reminder_minute": 120,
       "window": {
        "from_minute": 105,
        "to_minute": 135
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 200,
       "reminder_minute": 200,
       "window": {
        "from_minute": 185,
        "to_minute": 215
       },
       "mode": "intake",
       "product_id": 25
      }
     ],
     "first_intake_minute": 40,
     "last_intake_minute": 200,
     "interval_minutes": 80,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 25,
      "to_minute": 215
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [],
     "reminders": true
    },
    {
     "id": "maximum",
     "label": "Plan de mayor ingesta (dentro del objetivo)",
     "kind": "maximum",
     "includes_optional": false,
     "servings": 6,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 6,
       "carbohydrate_g": 240,
       "caffeine_mg": 0
      }
     ],
     "total_carbohydrate_g": 240,
     "caffeine_mg": 0,
     "caffeine_mg_per_kg": 0,
     "intakes": [
      {
       "minute": 20,
       "reminder_minute": 20,
       "window": {
        "from_minute": 5,
        "to_minute": 35
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 60,
       "reminder_minute": 60,
       "window": {
        "from_minute": 45,
        "to_minute": 75
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 100,
       "reminder_minute": 100,
       "window": {
        "from_minute": 85,
        "to_minute": 115
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 140,
       "reminder_minute": 140,
       "window": {
        "from_minute": 125,
        "to_minute": 155
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 180,
       "reminder_minute": 180,
       "window": {
        "from_minute": 165,
        "to_minute": 195
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 220,
       "reminder_minute": 220,
       "window": {
        "from_minute": 205,
        "to_minute": 230
       },
       "mode": "intake",
       "product_id": 25
      }
     ],
     "first_intake_minute": 20,
     "last_intake_minute": 220,
     "interval_minutes": 40,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 5,
      "to_minute": 230
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [],
     "reminders": false
    },
    {
     "id": "with_optional_minimum",
     "label": "Si eliges BETA Fuel + Nootropics Gel",
     "kind": "with_optional_minimum",
     "includes_optional": true,
     "servings": 2,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 2,
       "carbohydrate_g": 80,
       "caffeine_mg": 0
      },
      {
       "product_id": 5,
       "product_name": "BETA Fuel + Nootropics Gel",
       "servings": 1,
       "carbohydrate_g": 40,
       "caffeine_mg": 200,
       "optional": true
      }
     ],
     "total_carbohydrate_g": 120,
     "caffeine_mg": 200,
     "caffeine_mg_per_kg": 2.86,
     "intakes": [
      {
       "minute": 40,
       "reminder_minute": 40,
       "window": {
        "from_minute": 25,
        "to_minute": 55
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 120,
       "reminder_minute": 120,
       "window": {
        "from_minute": 105,
        "to_minute": 135
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 200,
       "reminder_minute": 200,
       "window": {
        "from_minute": 185,
        "to_minute": 215
       },
       "mode": "intake",
       "product_id": 5
      }
     ],
     "first_intake_minute": 40,
     "last_intake_minute": 200,
     "interval_minutes": 80,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 25,
      "to_minute": 215
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [
      "Sustituye porciones del combustible principal: no se suma al plan sin opcional."
     ],
     "reminders": false
    },
    {
     "id": "with_optional_maximum",
     "label": "Si eliges BETA Fuel + Nootropics Gel",
     "kind": "with_optional_maximum",
     "includes_optional": true,
     "servings": 5,
     "products": [
      {
       "product_id": 25,
       "product_name": "BETA Fuel 40g Gel Orange",
       "servings": 5,
       "carbohydrate_g": 200,
       "caffeine_mg": 0
      },
      {
       "product_id": 5,
       "product_name": "BETA Fuel + Nootropics Gel",
       "servings": 1,
       "carbohydrate_g": 40,
       "caffeine_mg": 200,
       "optional": true
      }
     ],
     "total_carbohydrate_g": 240,
     "caffeine_mg": 200,
     "caffeine_mg_per_kg": 2.86,
     "intakes": [
      {
       "minute": 20,
       "reminder_minute": 20,
       "window": {
        "from_minute": 5,
        "to_minute": 35
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 60,
       "reminder_minute": 60,
       "window": {
        "from_minute": 45,
        "to_minute": 75
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 100,
       "reminder_minute": 100,
       "window": {
        "from_minute": 85,
        "to_minute": 115
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 140,
       "reminder_minute": 140,
       "window": {
        "from_minute": 125,
        "to_minute": 155
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 180,
       "reminder_minute": 180,
       "window": {
        "from_minute": 165,
        "to_minute": 195
       },
       "mode": "intake",
       "product_id": 25
      },
      {
       "minute": 220,
       "reminder_minute": 220,
       "window": {
        "from_minute": 205,
        "to_minute": 230
       },
       "mode": "intake",
       "product_id": 5
      }
     ],
     "first_intake_minute": 20,
     "last_intake_minute": 220,
     "interval_minutes": 40,
     "interval_approx_minutes": null,
     "window": {
      "from_minute": 5,
      "to_minute": 230
     },
     "basis": "operational_policy",
     "rounding": "5min",
     "constraints": [
      "Sustituye porciones del combustible principal: no se suma al plan sin opcional."
     ],
     "reminders": false
    }
   ],
   "default_strategy": "minimum",
   "reminders": [
    {
     "reference": "session_start",
     "minute": 40,
     "kind": "intake",
     "label": "Toma 1 de 3"
    },
    {
     "reference": "session_start",
     "minute": 120,
     "kind": "intake",
     "label": "Toma 2 de 3"
    },
    {
     "reference": "session_start",
     "minute": 200,
     "kind": "intake",
     "label": "Toma 3 de 3"
    }
   ],
   "reminder_note": null
  }
 },
 {
  "product": "BETA Fuel + Nootropics Gel",
  "phase": "durante",
  "quantity": "1 porción (200 mg ≈ 2.86 mg/kg)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 180–240 de la sesión; si eliges esta opción, aprox. en el min 200 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 240,
   "format": "discrete",
   "optional": true,
   "reference": "session_start",
   "mode": "window",
   "servings": 1,
   "window": {
    "from_minute": 180,
    "to_minute": 240,
    "basis": "manufacturer"
   },
   "basis": "manufacturer",
   "policies": [
    "P4",
    "P5"
   ],
   "basis_note": "La ventana (última parte de la sesión) procede de la ficha oficial; el minuto orientativo dentro de ella y el margen de 10 min antes del final son criterios del sistema (P5), no del fabricante.",
   "operational_intake": {
    "minute": 200,
    "window": {
     "from_minute": 185,
     "to_minute": 215
    },
    "basis": "operational_policy"
   },
   "first_intake_minute": 200,
   "last_intake_minute": 200,
   "interval_minutes": null,
   "intakes": [
    {
     "minute": 200,
     "reminder_minute": 200,
     "window": {
      "from_minute": 185,
      "to_minute": 215
     },
     "mode": "intake",
     "product_id": 5
    }
   ],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 },
 {
  "product": "REGO Rapid Recovery",
  "phase": "despues",
  "quantity": "1 porción (20 g)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "despues",
   "session_minutes": 240,
   "format": "discrete",
   "optional": true,
   "official_instruction": {
    "text": "Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.",
    "claim_key": "current-rego-post",
    "basis": "manufacturer"
   },
   "reference": "session_end",
   "mode": "after",
   "servings": 1,
   "window": {
    "from_minute": 0,
    "to_minute": 120,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P7"
   ],
   "basis_note": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 }
]
```

### 8.5 · 240 min, intensidad media, trail (máximo orientativo)

```json
[
 {
  "product": "BETA Fuel 40g Gel Orange",
  "phase": "durante",
  "quantity": "hasta 9 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia)",
  "interval_minutes": null,
  "instructions": "hasta 9 porciones de este producto en la sesión según tu tolerancia (total ≤ 360 g, ≈ hasta 90 g/h; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión); opción distinta, si eliges BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total ≤ 360 g, ≈ hasta 90 g/h); son dos opciones, no se suman; cuándo: sin pauta fija ni calendario: máximo orientativo según tu tolerancia; según la ficha oficial: 1–3 geles por hora",
  "optional": false,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 240,
   "format": "discrete",
   "optional": false,
   "reference": "session_start",
   "mode": "max_only",
   "servings": null,
   "servings_max": 8,
   "window": {
    "from_minute": 0,
    "to_minute": 240,
    "basis": "undetermined"
   },
   "basis": "undetermined",
   "policies": [],
   "basis_note": "Máximo orientativo sin mínimo respaldado: no hay pauta ni calendario obligatorio; se ajusta a tu tolerancia.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [
    {
     "id": "orientative_max",
     "label": "Máximo orientativo (según tolerancia)",
     "kind": "orientative_max",
     "includes_optional": false,
     "servings": null,
     "servings_max": 9,
     "total_carbohydrate_g_max": 360,
     "caffeine_mg_max": 0,
     "intakes": [],
     "reminders": false,
     "basis": "undetermined"
    },
    {
     "id": "with_optional_orientative_max",
     "label": "Si eliges BETA Fuel + Nootropics Gel",
     "kind": "orientative_max",
     "includes_optional": true,
     "servings": null,
     "servings_max": 8,
     "total_carbohydrate_g_max": 360,
     "caffeine_mg_max": 200,
     "intakes": [],
     "reminders": false,
     "basis": "undetermined",
     "constraints": [
      "Sustituye porciones del combustible principal: no se suma al plan sin opcional."
     ]
    }
   ],
   "default_strategy": "orientative_max",
   "reminders": [],
   "reminder_note": "Máximo orientativo: no se programan recordatorios."
  }
 },
 {
  "product": "BETA Fuel + Nootropics Gel",
  "phase": "durante",
  "quantity": "1 porción (200 mg ≈ 2.86 mg/kg)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 180–240 de la sesión; si eliges esta opción, aprox. en el min 210 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "durante",
   "session_minutes": 240,
   "format": "discrete",
   "optional": true,
   "reference": "session_start",
   "mode": "window",
   "servings": 1,
   "window": {
    "from_minute": 180,
    "to_minute": 240,
    "basis": "manufacturer"
   },
   "basis": "manufacturer",
   "policies": [
    "P4",
    "P5"
   ],
   "basis_note": "La ventana (última parte de la sesión) procede de la ficha oficial; el minuto orientativo dentro de ella y el margen de 10 min antes del final son criterios del sistema (P5), no del fabricante.",
   "operational_intake": {
    "minute": 210,
    "window": {
     "from_minute": 195,
     "to_minute": 225
    },
    "basis": "operational_policy"
   },
   "first_intake_minute": 210,
   "last_intake_minute": 210,
   "interval_minutes": null,
   "intakes": [
    {
     "minute": 210,
     "reminder_minute": 210,
     "window": {
      "from_minute": 195,
      "to_minute": 225
     },
     "mode": "intake",
     "product_id": 5
    }
   ],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 },
 {
  "product": "REGO Rapid Recovery",
  "phase": "despues",
  "quantity": "1 porción (20 g)",
  "interval_minutes": null,
  "instructions": "1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)",
  "optional": true,
  "timing_plan": {
   "version": 1,
   "phase": "despues",
   "session_minutes": 240,
   "format": "discrete",
   "optional": true,
   "official_instruction": {
    "text": "Inmediatamente después; otras páginas oficiales de SiS mencionan dentro de ~30 min.",
    "claim_key": "current-rego-post",
    "basis": "manufacturer"
   },
   "reference": "session_end",
   "mode": "after",
   "servings": 1,
   "window": {
    "from_minute": 0,
    "to_minute": 120,
    "basis": "operational_policy"
   },
   "basis": "operational_policy",
   "policies": [
    "P7"
   ],
   "basis_note": "P7: después de terminar, orientativamente en las 2 h siguientes; el aviso 30 min después de terminar es un criterio del sistema, no una ventana obligatoria.",
   "first_intake_minute": null,
   "last_intake_minute": null,
   "interval_minutes": null,
   "intakes": [],
   "strategies": [],
   "default_strategy": null,
   "reminders": [],
   "reminder_note": "Apoyo opcional: no se programan recordatorios automáticos mientras no elijas esta opción."
  }
 }
]
```

---

## 9. Los 15 escenarios técnicos: antes y después

**Cómo se ejecutaron:**
- Comando: `node --env-file=.env scripts/simulateEvidenceRag.js --out reports/timing-nutricional-final/{before|after} --corpus current --no-llm`.
- `before/` se generó con el código original **antes** de ingerir Kerksick; `after/` con el código final.
- Comparación completa en `comparacion-15-escenarios.md`.

| Escenario | Cambio | Clasificación |
|---|---|---|
| S01 ciclismo 30 min | Ninguno | — |
| S02 running 60 min, alta | El gel desaparece; "durante" se omite por P6; REGO se mantiene (opcional, sin aviso) | **Esperado** (P6 + Kerksick > 60) |
| S03 ciclismo 90 | Mismas cantidades; tomas en los min 25 y 70 con 2 avisos (antes: avisos en los min 0 y 45) | Esperado (P5) |
| S04 MTB 3 h | Cantidad principal "2–3, int. 90" → "3–4, int. 60". El plan con Nootropics pasa a ser una estrategia distinta. Nootropics: ventana 120–180, minuto 150, sin aviso | **Esperado** (no mezclar estrategias) |
| S05 trail 4 h, media | "hasta 8" → "hasta 9": por defecto es el plan sin opcional; "hasta 8 + Nootropics" es otra estrategia. Sin calendario ni avisos | Esperado (misma causa) |
| S06 2 h, baja | Mismas cantidades; mínimo en los min 30 y 90 | Esperado |
| S07 fuerza 75 | Ninguno en productos; REGO sin aviso | Esperado (opcional) |
| S08 calor 90 | Gel en los min 25 y 70. HYDRO pasa a ser bebida progresiva (a sorbos entre los min 5 y 80) con 1 aviso de inicio | Esperado (formato bebida) |
| S09–S11 MTB 3 h (sin cafeína, cafeína baja, vegano) | Mismas cantidades; tomas en los min 30, 90 y 150 | Esperado |
| S12–S14 MTB 3 h (casos Gemini) | Igual que S04 | Esperado |
| S15 natación 20 min | Ninguno | — |

**No se detectaron errores:** ningún cambio queda fuera de P5, P6, P7 o la separación de estrategias.

### Ejecución con Gemini real (`after-llm/`, `gemini-explicaciones.txt`)

- **Plan idéntico con y sin Gemini:** `identical_plan = true` en los 15 escenarios.
- **Fallos externos:** S02 recibió un **503 Service Unavailable** de Gemini («high demand»). Se usó el respaldo determinista y la recomendación se mantuvo.
- **Explicaciones rechazadas** (solo esa explicación pasó al respaldo):

| Escenario | Producto | Motivo |
|---|---|---|
| S07 | REGO | `timing: … ventana anabólica obligatoria` (lo detectó el validador temporal nuevo) |
| S05 | REGO | «presenta un apoyo opcional como obligatorio» |
| S10 | Gel | «90 g/h» como cantidad no respaldada en esa frase |
| S13 | Gel | Caso diseñado: el modelo no explicó la recomendación |
| S14 | Gel | Caso diseñado: claim inexistente C999 |

- **Revisión manual** de las 24 explicaciones finales (búsqueda de "cada N", "a los N", "minuto", "al terminar", "al final", "dentro de", "N min", "ventana", "inmediat"): **0 coincidencias**.
- **Cuándo se ejecutó:** antes de los dos últimos ajustes (`official_instruction` y la estrategia del máximo orientativo con opcional). `official_instruction` no se envía a Gemini. El segundo ajuste solo añade un identificador de estrategia en el contexto de S05. No se repitió la ejecución con Gemini.

---

## 10. Resultados reales de las pruebas

### Backend (vitest, BD de pruebas)

Ejecución final con el código definitivo (`backend-tests.log`): **23 archivos, 280 pruebas correctas, 0 fallos**, exit 0, duración 523,7 s. Comando: `npx vitest run` desde PowerShell, con `fileParallelism: false` y la BD de pruebas `TEST_DATABASE_URL`.

**Pruebas nuevas** en `test/evidence/recommendationTiming.test.js` (44):
- **P5:**
  - toma única sin intervalo;
  - 90/2 → 25 y 70; 180/3 → 30, 90 y 150;
  - **muchas porciones en sesiones cortas** (6 en 60 min y 4 en 30 min no son viables);
  - **cadencia** (5 tomas en 80 min con 3/h no es viable);
  - **redondeo con duplicados** (4 en 10 min pasa a redondeo al minuto: 1, 4, 6 y 9; intervalo aproximado);
  - **ventanas incompatibles**;
  - **bebidas** (tramos progresivos).
- **Sesiones 44/45/59/60/61/75/76:** "alto" y "muy alto"; fuerza 60 y 90; 30 min baja.
- **Estrategias:**
  - 90 y 120 min (mínimo y máximo, cada una con su intervalo);
  - MTB 180 con Nootropics (estrategias excluyentes, cafeína, última hora, distribución conjunta 30/90/150, avisos solo del mínimo);
  - Nootropics nunca al inicio;
  - máximo orientativo sin calendario;
  - trail 240 con opcional (≤9 frente a ≤8 + 200 mg);
  - coherencia de la cafeína por estrategia;
  - alternativas sin avisos;
  - REGO opcional sin aviso.
- **P7:**
  - "después" desde el final + 30;
  - "antes" −30 (opcional: sin aviso);
  - instrucción oficial de REGO;
  - "durante" sin duración → no determinado.
- **Formatos:** gel frente a bebida; bebida de combustible (tipo BETA Fuel 80) progresiva, también como alternativa.
- **Gemini:**
  - `plan_temporal` en el contexto, sin fechas ni notas;
  - 5 frases temporales contradictorias rechazadas, con respaldo individual y el plan intacto;
  - una explicación descriptiva válida aceptada;
  - una cantidad de estudio no se acepta como instrucción y un máximo no se acepta como obligación;
  - duración ≠ minuto;
  - ventana anabólica;
  - el respaldo no reproduce «cada 10–15 min»;
  - Gemini no disponible → mismo plan.

**Pruebas nuevas** en `test/security/trustProxy.test.js` (3): "1" → 1, "2" → 2, "true" → true, subred → texto y sin definir → false.

**Expectativas antiguas cambiadas** (cambio esperado, no error):
- `recommendationSlots.test.js`, 2 aserciones de texto: la estrategia sin opcional va primero y la estrategia con opcional es «opción distinta… no se suman».
- `recommendationEligibility.test.js` («59 min no; 60 min sí»): ahora 60 min con intensidad **moderada** sí habilita AIS 1–2,5 h, y 60 min con **alta** no (P6).
- `recommendationSlots.test.js` («sin cantidad entera viable»): la sesión de 60 min pasa a intensidad moderada para seguir probando lo mismo fuera de P6.

**Primera ejecución completa** (antes de los dos últimos ajustes): 23 archivos, **278 pruebas correctas**, 0 fallos (`backend-tests-run1.log`).

### Frontend (Jest, `frontend-tests.log`)

- **10 suites y 68 pruebas, todas correctas.** Las nuevas son `timingPlan.test.ts` (13) y `notificationSchedule.test.ts` (14), que cubren:
  - "Cuándo" con una sola toma sin "cada";
  - intervalo exacto frente a aproximado;
  - bebida a sorbos;
  - antes y después;
  - máximo orientativo;
  - ventana del fabricante frente al minuto del sistema;
  - ficha oficial;
  - compatibilidad con recomendaciones históricas;
  - una línea por estrategia sin el intervalo mezclado;
  - recordatorios: exactamente los del plan; ninguno para opcionales, Nootropics o máximos orientativos; "después" desde el final + 30; "antes" −30; vencidos omitidos; sesión terminada sin "durante" pero con la recuperación aún futura; histórico "durante" sin aviso; histórico "después" desde el final; bebida; registro por sesión sin duplicados tras cancelar.
- **TypeScript** (`tsc --noEmit`, sin `__tests__`): 34 errores, idéntico a la línea base. Ninguno en los archivos modificados.

---

## 11. Estado de la base de datos

| Paso | Resultado |
|---|---|
| Respaldo | `backups/main-db-pre-timing-kerksick-2026-12-11T20-11-34-276Z.json`, sha256 `533c72b31f26e6c5b1e8f76d718e5fa1253c98a4c0c2052cc4181b0a61c6cf10`. 32 tablas (evidence_claims 71, sources 26, chunks 55, recommendations 87, products 50, users 19…) |
| Dry-run | `kerksick-dry-run.txt`: claims actualizados 1, sin cambios 2; chunks sin cambios 3; «1 correctos, 0 con errores» |
| Ingesta | `kerksick-ingest-confirm.txt`: «Ingesta: 1 correctos». `ingest_runs` run 78, modo `confirm`, estado `success`, file_sha256 `090b89cd6b4ea12a2186fd3ef652bed898f542be630f3aec5262fbe4072f20a6`, terminada el 2026-12-11T20:12:26Z |
| Integridad | `verify-integrity.txt`: 37 ✅, 0 ❌, «Integridad verificada.» (26 fuentes revisadas, 71 claims, 55 chunks, 0 chunks pendientes, RLS activo, sin privilegios anon) |
| Comprobación SQL | El claim muestra `min_exclusive: true` y la nota (updated_at 2026-12-11T20:12:22Z) |

**Sin migraciones:** `timing_plan` vive en el JSONB `usage_plan`. No se modificó ningún otro claim, fuente ni política científica.

---

## 12. Limitaciones pendientes

1. **La llamada real a expo-notifications no se probó en dispositivo ni en Jest.** El servicio la carga con `import()` dinámico, que Jest no ejecuta sin `--experimental-vm-modules`. Se probaron:
   - la función pura `buildConsumptionReminders`, que es la que decide qué y cuándo;
   - el registro y cancelación por sesión.

   Falta una prueba manual en un *development build*.
2. **Sin revisión visual de la interfaz.** No se abrió la app; la presentación está cubierta por las pruebas de componentes y utilidades.
3. **Recomendaciones históricas.** Pierden el aviso "durante", que antes caía en el minuto 0. Es una decisión aprobada: no se inventa un minuto. "Después" y "antes" se mantienen si siguen siendo futuros.
4. **Cambio de comportamiento para productos opcionales.** REGO (opcional), el gel de P6 y Nootropics dejan de tener recordatorio automático. No hay selector para elegirlos: no se añadió ninguno, por indicación tuya.
5. **Gemini real.**
   - S02 sufrió un 503 externo.
   - El script de simulación guarda el motivo de cada explicación rechazada, pero no su texto.
   - La ejecución con Gemini es anterior a los dos últimos ajustes (sección 9) y no se repitió.
6. **Respaldo determinista en MTB 180.** Cita el resumen AIS «hasta 90 g/h» para > 2,5–3 h. Es una descripción no imperativa y aplicable a 180 min, pero puede leerse junto a un plan principal de 40–53 g/h. No se cambió porque es correcto y está fuera del alcance del timing.
7. **Bebida tipo BETA Fuel 80.** El formato progresivo se probó con fixtures. En los 15 escenarios reales no aparece BETA Fuel 80 seleccionado. HYDRO sí aparece (S08) y usa el formato progresivo.
8. **Instrucciones oficiales antes y después.** Solo REGO y REGO+ las tienen, y como texto libre (`timing_details`). Se muestran, pero no generan un minuto distinto: la ventana y el aviso P7 son compatibles con «~30 min».
9. **Restauración del respaldo.** No se probó: no hizo falta.

---

## 13. Decisiones tomadas

1. **Gel opcional entre 61 y 75 min con alta intensidad.**
   - Se mantiene la opción comercial porque Kerksick exige alta intensidad y > 60 min. Es el «respaldo cuantitativo independiente y compatible» que pediste.
   - Se marca opcional, sin recordatorios, con la nota P6.
   - Alternativa posible si se prefiere: omitirlo también.
2. **Plan por defecto = estrategia sin opcional.**
   - La cantidad principal, el texto, `rec.plan.quantity` y los recordatorios corresponden al plan sin opcional.
   - La estrategia con opcional es una «opción distinta». Esto explica los cambios S04 (2–3 → 3–4) y S05 (8 → 9).
3. **Nootropics.**
   - Su minuto operativo dentro de la ventana oficial se toma de la estrategia «con opcional» del combustible (distribución conjunta).
   - Ejemplo: en 180 min, geles en los min 30 y 90 y Nootropics en el 150. Las tomas del combustible no se concentran antes de la última hora.
4. **Fallback de redondeo al minuto.** Antes de declarar un plan inviable, P5 prueba el redondeo al minuto (con intervalo aproximado), y no solo el de 5 min.
5. **Avisos "durante" que caen en el final o después.** Se descartan en el cliente aunque el servidor los enviara, como defensa adicional.
6. **`interval_minutes` persistido** solo si hay más de un recordatorio con intervalo exacto, para que los clientes antiguos no muestren «cada 60» con una toma.
7. **Bebidas: aviso de inicio del tramo.** Es un único aviso, «empieza a beber a sorbos»; no hay uno por sorbo ni por porción completa.
8. **Ficha oficial (REGO) mostrada sin cambiar P7.** Es compatible, y prevalece en la presentación como "ficha oficial".
9. **Fixtures alineados con el corpus real:** Kerksick exclusivo, AIS 45–75 «small» y bebida de combustible.

---

## 14. Errores y bloqueos durante el trabajo

- **Kerksick en PMC:** la descarga devolvió un captcha. Confirmaste tú el contenido (puntos 4 y 9).
- **Corregidos durante la implementación** (detectados por las pruebas o por la revisión de los ejemplos):
  - geles de "60ml gel" clasificados como bebida;
  - mezcla de estrategias en el texto de cantidad;
  - «porciónes»;
  - motivo P5 de cadencia oculto por el motivo del redondeo al minuto;
  - el máximo orientativo de trail 240 usaba el plan con opcional (≤8) frente al texto (≤9).
- **Fallos de mis propias pruebas, corregidos:**
  - expectativas sobre claims de apoyo (también está O'Brien, por la formulación);
  - número de cadencia;
  - una prueba de "ddd" en TRUST_PROXY: Express lanza un error con valores que no son IP, y el valor no era relevante.
- **Rama:** a mitad de la sesión, `HEAD` del backend apareció en `master` en lugar de `fix/timing-nutricional`. El reflog no indica el origen. Ambas ramas apuntan a `f22090f` y los cambios estaban sin commit, así que volví a `fix/timing-nutricional` sin pérdida.
- **Primera ejecución completa del backend:** se detuvo a propósito para repetirla con el código final.
- **`npx` en Git Bash:** no funciona; las pruebas se ejecutaron con PowerShell.

---

## 15. `git status` de ambos repositorios

### Backend (`fix/timing-nutricional`, sin commits)

```text
$ git branch --show-current
fix/timing-nutricional
$ git status --short
 M app.js
 M data/evidence/sources/batch1/04_kerksick_2017_timing.json
 M services/evidenceEligibilityService.js
 M services/evidencePromptService.js
 M services/evidenceRecommendationService.js
 M services/recommendationPolicy.js
 M test/evidence/fixtures/corpus.js
 M test/evidence/recommendationEligibility.test.js
 M test/evidence/recommendationSlots.test.js
?? reports/timing-nutricional-final/
?? services/timingPlanService.js
?? test/evidence/recommendationTiming.test.js
?? test/security/trustProxy.test.js
$ git diff --stat
 app.js                                             |   2 +-
 .../sources/batch1/04_kerksick_2017_timing.json    |   4 +-
 services/evidenceEligibilityService.js             |  85 +++++++++--
 services/evidencePromptService.js                  | 163 ++++++++++++++++++---
 services/evidenceRecommendationService.js          |  22 +--
 services/recommendationPolicy.js                   |  52 ++++++-
 test/evidence/fixtures/corpus.js                   |  13 +-
 test/evidence/recommendationEligibility.test.js    |   6 +-
 test/evidence/recommendationSlots.test.js          |  11 +-
 9 files changed, 302 insertions(+), 56 deletions(-)
```

### Frontend (`fix/timing-nutricional`, sin commits)

```text
$ git branch --show-current
fix/timing-nutricional
$ git status --short
 M app/(tabs)/training.tsx
 M src/components/TrainingDetailModal.tsx
 M src/services/notificationService.ts
 M src/types/UserTypes.ts
 M src/utils/format.ts
 M src/utils/recommendationSlots.ts
?? __tests__/notificationSchedule.test.ts
?? __tests__/timingPlan.test.ts
$ git diff --stat
 app/(tabs)/training.tsx                |  55 +++++----
 src/components/TrainingDetailModal.tsx |  20 ++-
 src/services/notificationService.ts    | 220 +++++++++++++++------------------
 src/types/UserTypes.ts                 |  79 ++++++++++++
 src/utils/format.ts                    |  75 ++++++++++-
 src/utils/recommendationSlots.ts       |  41 +++++-
 6 files changed, 342 insertions(+), 148 deletions(-)
```

**Sin merge.** Queda pendiente tu revisión de este informe.
