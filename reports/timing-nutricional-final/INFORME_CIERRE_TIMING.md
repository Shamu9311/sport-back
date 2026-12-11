# Informe de cierre: timing nutricional (Evidence RAG)

- **Fecha:** 2026-12-11.
- **Base:** este informe complementa `INFORME_CORRECCION_TIMING_NUTRICIONAL.md`, que ya revisaste y aprobaste.
- **Alcance:** solo las comprobaciones finales que pediste. No se añadieron funcionalidades ni se cambiaron la arquitectura, el corpus científico ni la base de datos.
- **Estado del informe anterior:** se mantiene como documento revisado. Algunos de sus ejemplos (8.3–8.5, el texto de REGO) quedan actualizados por este cierre; los JSON vigentes están en `ejemplos/`.

---

## 1. Correcciones realizadas

### 1.1 Máximo orientativo inconsistente (trail 240 min, intensidad media)

- **Causa:** el campo principal `timing_plan.servings_max` se calculaba con el plan **con** Nootropics (8). La cantidad y la estrategia por defecto `orientative_max` usan el plan **sin** opcional (9).
- **Corrección** (`services/timingPlanService.js`): `servings_max` del modo `max_only` = `(discrete_without_optional || discrete).servings_max`.
- **Resultado real** (BD, `ejemplos/ej-240-medio-trail.json`):

| Campo | Valor |
|---|---|
| `quantity` | «hasta 9 porciones…» |
| `timing_plan.servings_max` | 9 |
| `default_strategy` | `orientative_max` |
| `orientative_max.servings_max` | 9 (0 mg de cafeína) |
| `with_optional_orientative_max.servings_max` | 8, más Nootropics (200 mg) |

- **Prueba nueva:** «Consistencia: cantidad principal = timing_plan = estrategia por defecto». Recorre 10 casos: 61, 76 y 90 min con alta intensidad; 120 min baja; MTB 180 con y sin Nootropics; trail 240 alta con Nootropics; trail 240 media con y sin Nootropics; bebida 120. Comprueba que:
  - la estrategia por defecto existe y no incluye opcionales;
  - en `max_only`, `servings_max` del plan = el de la estrategia, y la cantidad empieza por «hasta N porciones»;
  - en los demás modos, `servings` del plan = el de la estrategia; los números de la cantidad («3–4») = las porciones de las estrategias mínima y máxima; `intakes` e `interval_minutes` del plan = los de la estrategia; los minutos de los recordatorios = los de sus tomas.

### 1.2 Minuto de Nootropics según la estrategia

- **Problema:** en MTB 180 la tarjeta de Nootropics decía «aprox. min 150», pero la estrategia «con Nootropics, mayor ingesta» lo sitúa en el min 160. En trail 240 alta pasaba lo mismo (200 frente a 220). Se presentaba como universal un minuto que solo vale para una estrategia.
- **Corrección:**
  - El plan de Nootropics guarda `operational_intakes_by_strategy`: el minuto en **cada** estrategia del combustible que lo incluye.
  - Si los minutos difieren:
    - `operational_intake` = `null` e `intakes` = `[]`;
    - el texto del servidor dice «el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta»;
    - el contexto de Gemini usa `momentos_por_estrategia` en lugar de `momentos_min`;
    - la tarjeta muestra «(si lo eliges, según la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta)».
  - Si solo hay un minuto, se mantiene como antes. Ejemplo: trail 240 media, sin calendario de combustible, con su propia toma P5 en el min 210.
- **Pruebas:**
  - backend: `it.each` 180 alta, 240 alta y 240 media, que compara el minuto de la tarjeta con la toma de Nootropics en cada estrategia del combustible;
  - frontend: el texto por estrategia.

### 1.3 REGO y REGO+ frente a la ventana P7

- **Contradicción encontrada:**
  - la ficha oficial dice «Inmediatamente después; … dentro de ~30 min» (REGO) y «Dentro de aproximadamente 30 min de finalizar» (REGO+);
  - el plan y la tarjeta decían «orientativamente en las 2 h siguientes».
- **Corrección:**
  - Si la instrucción oficial **verificada** de "después" indica un límite en minutos, la ventana pasa a 0–30 min tras terminar, con origen `manufacturer`.
  - El texto pasa a ser «después de terminar, dentro de ~30 min según la ficha oficial».
  - El aviso, si el producto no fuera opcional, se movería al final de la sesión.
  - Sin instrucción oficial, P7 no cambia: 0–120 min y aviso a los +30.
  - REGO sigue siendo opcional y **sin recordatorios**.
- **Pruebas:** backend (REGO y REGO+) y frontend («dentro de ~30 min tras terminar (ficha oficial)», sin el aviso de "criterio del sistema" cuando la ventana es del fabricante).

### 1.4 Redondeo de P5: 4 porciones en 10 min

- **Ese caso no puede darse en producción.** La prueba usaba `endMargin: 0`, y ninguna llamada de producción lo pasa (verificado con grep: todas usan el margen por defecto de 10 min). Con 10 min de sesión y 10 min de margen no hay ninguna ventana válida, y el combustible "durante" solo existe desde 61 min.
- **Barrido exhaustivo de `distributeIntakes` con las opciones de producción:**
  - Combinaciones: duraciones 10–600 min × n porciones × cadencia (sin límite, 1, 2, 3 o 4/h) × gel o bebida × ventana desde el inicio o última hora. **221.460 combinaciones**, de las que 95.759 son viables.
  - **0 violaciones** de P5: ninguna toma en el inicio, ninguna en los últimos 10 min ni después del final, sin duplicados, en orden y sin superar la cadencia en ninguna hora deslizante.
  - Hueco mínimo absoluto: 6 min, en una sesión de 22 min, imposible en producción.
- **Desde 61 min** (mínimo real para combustible):

| Formato y cadencia | Hueco mínimo |
|---|---|
| Gel, 1/h | 60 min |
| Gel, 2/h | 30 min |
| Gel, 3/h (61 min, 3 geles: min 10, 30 y 50) | 20 min |
| Bebida, 3/h | 16 min, entre los **inicios** de tramos de consumo progresivo |

- El redondeo al minuto aparece en producción en 313 de 8.667 casos viables con geles a 3/h. En ellos el intervalo se muestra como aproximado.

---

## 2. Resultados reales de las pruebas

| Repositorio | Comando | Resultado |
|---|---|---|
| Backend | `npx vitest run` (PowerShell, BD de pruebas) | **23 archivos, 293 pruebas, todas correctas**, exit 0, 518 s (`cierre-backend-tests.log`) |
| Frontend | `npx jest --ci` | **10 suites, 69 pruebas, todas correctas** (`cierre-frontend-tests.log`) |
| Frontend | `npx expo export --platform android` | **Bundle generado** (Hermes, 5 MB), exit 0 |
| Escenarios sin LLM | `simulateEvidenceRag.js --corpus current --no-llm` → `cierre-after/` | 15 escenarios, exit 0 |

**Comparación de los 15 escenarios con la ejecución anterior** (`comparacion-cierre.md`):
- Productos, cantidades e intervalos **sin cambios** en los 15.
- Solo cambian:
  - la ventana de REGO (0–120 → 0–30, origen `manufacturer`) en S02–S05, S07–S10 y S12–S14;
  - Nootropics (minuto universal 150 → minutos por estrategia 150/160) en S04 y S12–S14;
  - `servings_max` de 8 a 9 en S05.
- Todos son los cambios esperados de las secciones 1.1–1.3.

---

## 3. Errores de TypeScript

`npx tsc --noEmit` informa de **367** errores: **34 en el código de la aplicación** (los del informe anterior) y **333 en `__tests__`**.

| Archivo | Errores | Causa | ¿Bloquea? |
|---|---|---|---|
| `app/(tabs)/_layout.tsx` | 5 | `ColorValue` de React Native asignado a una prop tipada como `string` | No: en ejecución el color es un string |
| `app/(tabs)/products.tsx` | 5 | 4 por resultados de la API inferidos como `{}` al pasarlos a `setProducts`; 1 por `ListFooterComponent` `null` | No: los datos tienen la forma esperada y React acepta `null` |
| `app/(tabs)/recommendations.tsx` | 4 | Acceso a `name` y `description`, que no existen en el tipo `SavedRecommendation` | No: son cadenas defensivas `a \|\| b \|\| c` que caen en `product_name` |
| `app/products/[productId].tsx` | 6 | `getFullProductDetails` devuelve `unknown` | No: solo tipado |
| `src/components/TrainingDetailModal.tsx` | 10 | `rec.product_id` opcional en el tipo, usado como índice | No: los botones de calificación solo se muestran para recomendaciones con producto. Sin cambios por este trabajo: líneas 771–818, ya en la base |
| `src/hooks/useSavedRecommendationsData.ts` | 4 | Mismo patrón (`name` inexistente; índice posiblemente `undefined`) | No: cae en `product_name` o en "pendiente" |
| `__tests__/*` | 333 | `tsc` no resuelve los globales de Jest (`expect`, `it`, `jest`…), aunque `@types/jest` 30.0.0 está instalado | No: Jest compila con Babel (`jest-expo`); 69/69 pasan |

**Conclusión:**
- **Ninguno bloquea** la compilación, la ejecución ni el funcionamiento.
- Expo y Metro compilan con Babel, sin comprobar tipos, y ningún script del proyecto (`start`, `android`, `ios`, `web`, `test`, `lint`) ejecuta `tsc`.
- El bundle Android se genera correctamente.
- Por eso, según tu instrucción, **no se corrigió ninguno**.
- Ninguno está en código introducido por este trabajo: el número de errores en la aplicación es el mismo que en la línea base.

---

## 4. Resultados con Gemini real

**Ejecución:**
- Comando: `simulateEvidenceRag.js --corpus current` (sin `--no-llm`), modelo `gemini-3.5-flash-lite`, 5 s entre llamadas.
- Resultados en `cierre-after-llm/` y `cierre-gemini-explicaciones.txt`.
- Se repitieron los 15 escenarios, porque los cambios de REGO y Nootropics afectan a 11 de los 13 que tienen recomendaciones.

**Respuestas de Gemini:**
- **Llamadas con respuesta:** 12 (S02–S11, S13 y S14). Sin errores de cuota ni 503 en esta ejecución.
- **Escenarios sin llamada:**
  - S01 y S15 no tienen recomendaciones;
  - S12 simula «Gemini no disponible» por diseño: allí el respaldo **no** es una llamada correcta a Gemini.
- **Plan idéntico con y sin Gemini** en los 15 escenarios (`identical_plan = true`).

**Explicaciones finales:**
- 18 generadas por Gemini y aceptadas por los validadores.
- 7 del respaldo determinista:
  - 2 por casos diseñados: S13, el modelo omite una explicación; S14, claim inexistente C999.
  - 4 por «presenta un apoyo opcional como obligatorio» (S02 REGO, S05 Nootropics, S13 REGO, S14 Nootropics).
  - 1 por `timing: … ventana anabólica obligatoria` (S05 REGO).
- **S02:** Gemini respondió, pero su única explicación fue rechazada. El modo es `fallback` sin error de LLM, y no cuenta como explicación de Gemini.

**Explicaciones aceptadas de Gemini:**
- Ninguna contiene instrucciones temporales. Búsqueda de «cada N», «a los N», «minuto», «al terminar», «al final», «dentro de», «N min», «ventana», «inmediat»: **0 coincidencias** en las 25 explicaciones finales.
- Incluye las de Nootropics y REGO, que ya usan el contexto nuevo.

**Limitación del script:** guarda el motivo de cada rechazo, no el texto rechazado.

---

## 5. Limitaciones pendientes

1. **Prueba manual de notificaciones en un dispositivo físico: PENDIENTE.**
   - La llamada real a `expo-notifications` usa `import()` dinámico, que Jest no ejecuta.
   - Está probada la función pura que decide qué avisos se programan y cuándo (`buildConsumptionReminders`), y el registro y cancelación por sesión.
   - Hay que comprobar en un *development build* (no en Expo Go):
     - que llegan los avisos de una sesión de 90 min (+25 y +70);
     - que no llegan avisos vencidos;
     - que al editar la hora se reprograman sin duplicados;
     - que al borrar la sesión se cancelan.
2. **Sin revisión visual de la interfaz** en un dispositivo. La presentación está cubierta por las pruebas de componentes y utilidades.
3. **Recomendaciones históricas** sin `timing_plan`: no tienen aviso "durante" (decisión aprobada).
4. **Productos opcionales** (REGO, gel P6, Nootropics): sin recordatorio automático ni selector.
5. **Respaldo determinista en MTB 180:** cita «hasta 90 g/h» de AIS (> 2,5–3 h) de forma descriptiva.
6. **Bebida tipo BETA Fuel 80:** el formato progresivo solo se probó con fixtures.
7. **Instrucciones oficiales de "después" con límite en minutos:** se interpretan a partir de `timing_details`, que es texto revisado. Solo REGO y REGO+ las tienen, y no hay ninguna para "antes".
8. **Errores de TypeScript:** los 34 de la aplicación y los 333 de las pruebas siguen ahí. No bloquean nada.

---

## 6. Ramas, commits y push

| Repositorio | Rama | Commit | Push (verificado con `git ls-remote`) | `master` (local = remoto, sin cambios) |
|---|---|---|---|---|
| `sport-front` (`Shamu9311/sport-front`) | `fix/timing-nutricional` | `0099cec3c2b2f3bff7ecbf9d8023b0167b88b41c` | ✅ remoto = `0099cec…` | `34a0f85792e0495a890f460b32309bb9a4d6dbcc` |
| `sport-back` (`Shamu9311/sport-back`) | `fix/timing-nutricional` | `b556d74f70c6b91d3566210b99746ec02127d8a8` (código, pruebas y registros) | ✅ remoto = `b556d74…` | `f22090f070a2e35c4be9780becaa81140e8ca722` |

- **Commit adicional en el backend:** este informe se añade en un segundo commit de la misma rama, encima de `b556d74`, que también se sube.
  - Su hash no puede figurar dentro del propio archivo; está en el mensaje de entrega y se obtiene con `git log -1 fix/timing-nutricional`.
  - El commit funcional que se ha verificado es `b556d74`.
- **Contenido:**
  - **Frontend:** 6 archivos modificados y 2 pruebas nuevas.
  - **Backend:** 9 archivos modificados, 3 nuevos (`timingPlanService.js` y 2 pruebas) y los artefactos de `reports/timing-nutricional-final/` (simulaciones, ejemplos, registros e `INFORME_CORRECCION_TIMING_NUTRICIONAL.md`).

**No se hizo merge a `master`.**

**Excluido de los commits:**
- `.env` (ignorado por `.gitignore`);
- respaldos de BD (`D:/Tesis app sis/backups/`, fuera de los repositorios);
- credenciales.

Los tres registros de la ingesta y la verificación de Kerksick mostraban el usuario y el host de la BD principal (sin contraseña), y se **redactaron** antes del commit. Los perfiles de las simulaciones son sintéticos y no hay datos personales.
