# Informe de cierre definitivo — Evidence RAG

Fecha: 2026-12-29. Cierra el trabajo de `AUDITORIA_PRUEBAS_MANUALES.md` e `INFORME_CORRECCION_PRUEBAS_MANUALES.md`.

## 1. Resumen

- Las dos correcciones de cierre están hechas, probadas e integradas en `master` de ambos repositorios.
- Las nueve sesiones y los 15 escenarios conservan sus productos, cantidades y planes principales.
- No se modificaron el corpus, el prompt, el validador, los modelos, las políticas, las recomendaciones históricas ni la BD principal. La versión de políticas sigue siendo `p-2026-12-29`.

## 2. Correcciones

### 2.1 Estado durante la regeneración

**Causa.** Al editar, el servidor borraba las recomendaciones y el estado pasaba a `pending` después, dentro de la generación en segundo plano. Además, el estado y la lista se leían en consultas separadas, así que podían corresponder a momentos distintos.

| Cambio | Archivo |
|---|---|
| `resetForRegeneration`: pone `pending` y después borra, en una sola transacción | `models/recommendationModel.js`, `controllers/trainingController.js` |
| El estado y la lista se leen en una única consulta | `models/recommendationModel.js` |
| `finishGeneration`: guarda las recomendaciones y el estado final en la misma transacción | `models/recommendationModel.js`, `services/trainingRecommendationService.js` |
| Con estado `pending`, la app no acepta la lista que reciba: espera a la nueva | `src/services/api.ts` |
| Al guardar una edición se cancela la espera anterior y se retiran los avisos que se estuvieran programando | `app/(tabs)/training.tsx`, `src/services/notificationService.ts` |

**Problema relacionado, también corregido.** Si se editaba dos veces seguidas, la primera generación podía terminar tarde y guardar un plan obsoleto. Ahora, al guardar, se comprueba que la sesión sigue `pending` y con los mismos datos; si no, el resultado se descarta. No requiere migración.

En la app, cambiar solo la hora mientras se generaban las recomendaciones podía programar avisos con la hora anterior. También queda resuelto.

### 2.2 Estrategias descartadas

**Causa.** En `usage_plan.discrete` quedaba la cantidad combinada con Nootropics (1 porción, 120 g) aunque `timing_plan` hubiera descartado esa estrategia.

**Ahora**, si ninguna estrategia con el producto opcional es viable:

- `discrete`, `text`, porciones por hora e intervalos describen solo el plan disponible.
- `discrete_without_optional` desaparece, porque ya no hay dos planes que distinguir.
- El cálculo descartado queda en `timing_plan.discarded_strategies`, con `available: false`, el motivo y las cantidades. Es solo traza técnica y la app no lo muestra.
- `not_combinable_with` añade un aviso, que la app sí muestra en la alternativa.

P5 no se modificó ni se buscaron estrategias nuevas.

**MTB de 185 minutos, alternativa BETA Fuel 80:**

| Campo | Antes | Después |
|---|---|---|
| `discrete` | 1 porción + Nootropics, 120 g | 2 porciones, 160 g |
| `discrete_without_optional` | 2 porciones, 160 g | no existe |
| Estrategias disponibles | `minimum` (2 porciones) | `minimum` (2 porciones) |
| `discarded_strategies` | motivo | motivo, `available: false` y plan descartado |

Aviso que ve el usuario:

> En esta sesión no se ofrece un plan que combine este producto con BETA Fuel + Nootropics Gel: no hay una distribución de tomas compatible. No los combines por tu cuenta.

El plan principal de esa sesión no cambia: 3–4 geles, con Nootropics opcional.

**Comprobación adicional.** Se evaluaron 90 combinaciones de duración (60–360 min), intensidad y peso en solo lectura. En todas, los campos de consumo coinciden con las estrategias disponibles. El descarte solo aparece en la alternativa BETA Fuel 80, nunca en un producto principal.

## 3. Resultados de las pruebas

| Batería | Resultado |
|---|---|
| Backend, sin base de datos | 199 de 199 (13 archivos) |
| Backend, integración por la API | 17 de 17 (1 archivo) |
| Backend, resto con `sport_test` | 122 de 122 (12 archivos) |
| **Total backend** | **338 de 338 (26 archivos)** |
| **Frontend (jest)** | **80 de 80 (11 archivos)** |
| Compilación Android (`expo export`) | correcta |
| ESLint en los archivos modificados | 5 errores y 19 avisos, los mismos que antes de estos cambios |

El backend se ejecutó en tres partes que juntas cubren todos los archivos. Las pruebas sin base de datos y las del frontend se repitieron sobre `master` después del merge.

**Pruebas de regresión nuevas**

- **Edición por la API:** la generación se retiene y se lanza a mano. Justo después de editar, el estado es `pending` y la lista está vacía. Una primera edición que termina tarde no guarda nada ni cambia el estado.
- **Lecturas simultáneas al borrado:** ninguna ve `ready` con la lista vacía.
- **Prueba anterior de editar:** se retiró la condición que ocultaba el fallo. Ahora falla si el estado y la lista no concuerdan.
- **App:** no acepta la lista anterior con `pending`, acepta sesiones históricas sin estado, retira avisos obsoletos y muestra el aviso de no combinación sin el motivo técnico.

Las dos pruebas de regeneración no usan temporizadores para esperar. Las demás pruebas de la API siguen consultando el estado periódicamente, como hace la app.

### Nueve sesiones

Se repitieron con el perfil de prueba, en solo lectura y sin redacción de Gemini, y se compararon campo a campo con los planes aprobados.

| Sesión | Resultado |
|---|---|
| 44, 46, 47, 48, 49, 50, 52 y 53 | idénticas |
| 51 | plan principal idéntico; solo cambia la alternativa BETA Fuel 80 (apartado 2.2) |

`nueve-sesiones.json` conserva la versión aprobada, anterior a este cambio.

### 15 escenarios

Ejecución determinista. Los 15 conservan productos, cantidades, planes y avisos. S04, S12, S13 y S14 (el mismo MTB de 180 min) solo cambian en los campos de la alternativa BETA Fuel 80 descritos en 2.2.

No se repitió la evaluación con Gemini, porque no cambiaron el prompt, el validador ni la selección.

## 4. Bases de datos

**Principal (`sport`)**, sin cambios respecto al inicio: 26 fuentes, 71 claims, 55 fragmentos, 205 filas de composición, 29 sesiones, 103 recomendaciones y 19 migraciones. La última modificación de un claim sigue siendo del 2026-12-11. No hay migraciones nuevas que aplicar.

**Pruebas (`sport_test`)**: solo contiene los datos que crean las propias pruebas.

## 5. Repositorios y merge

| Repositorio | `master` anterior | `master` con las correcciones | `origin/master` |
|---|---|---|---|
| Backend | `133f74a3f2709e1cf54455e0ecda98ea9d067044` | `e20c39da3c3bdf048e85efc7974dfb7243a852b3` | sincronizado |
| Frontend | `aba3c1a1f55b3a69e1c0fe55957dd9b117b8ebeb` | `90031f5ff14ad06f565ee7f7c2b947cfc4a4033a` | sincronizado |

- **Merge confirmado** en ambos, por avance rápido (*fast-forward*) desde `fix/pruebas-manuales`.
- **Sin cambios funcionales pendientes:** los dos árboles de trabajo quedaron limpios.
- **Este informe** se añade al backend en un commit posterior que solo contiene documentación, porque un commit no puede incluir su propio hash. Es el último de `master`; se ve con `git log -1`.
- **Datos personales:** se buscaron credenciales, correos y rutas personales en `reports/` y no se encontró ninguno. Se retiraron de la auditoría los identificadores internos del usuario y del perfil. Siguen visibles en el historial de Git, pero no permiten identificar a nadie ni dan acceso. Se conservan los datos físicos del perfil de prueba.

## 6. Limitaciones conocidas

**TypeScript.** `tsc --noEmit` da 420 errores y no se ha hecho una refactorización.

- 386 están en las pruebas. La mayoría se debe a que faltan los tipos de jest (`@types/jest`). Aquí entran los 18 nuevos de este cierre.
- 34 están en el código de la app y son anteriores.
- No impiden compilar ni ejecutar la app. Los tipos de jest podrían añadirse en una tarea aparte.

**Aplicación**

- No se ha probado en un móvil real. La pantalla está cubierta por pruebas y la app compila.
- Si el usuario abre otro entrenamiento mientras se generan las recomendaciones, la app deja de esperar. Las recomendaciones se guardan igual, pero sus avisos no se programan. Ya ocurría antes.
- Si el servidor se detiene en plena generación, la sesión queda en `pending` hasta que se edite. Ya ocurría antes.
- El flujo antiguo (`USE_EVIDENCE_RAG=false`) no usa estados y no descarta generaciones superadas.

**Recomendador**

- En intensidad media prolongada solo hay un máximo orientativo, porque el corpus no respalda un mínimo.
- Las equivalencias de clima son amplias; por ejemplo, `soleado` cuenta como calor.
- El validador de explicaciones usa patrones de texto: puede rechazar una frase correcta, y entonces se usa el respaldo.
- Las recomendaciones anteriores al 2026-12-29 conservan los errores con los que se generaron.

## 7. Cómo ejecutar la versión actualizada

Los archivos `.env` no cambian. No hay dependencias ni migraciones nuevas.

**1. Backend**

```powershell
cd SportBack-funcionalBack
git checkout master
git pull
npm install
npm run dev
```

Escucha en el puerto 5000. `USE_EVIDENCE_RAG` y `USE_VECTOR_SEARCH` deben valer `true`.

**2. Frontend**, en otra terminal

```powershell
cd Sport-Funcional
git checkout master
git pull
npm install
npm start
```

Para usar un móvil, `EXPO_PUBLIC_API_URL` debe apuntar a la IP del ordenador en la red local, no a `localhost`.

**3. Avisos.** Expo Go no los muestra. Para probarlos hace falta una compilación de desarrollo:

```powershell
npx expo run:android
```

**4. Comprobación recomendada**

1. Crear una sesión nueva de MTB, 185 min, intensidad alta, soleado. Debe recomendar 3–4 geles.
2. Abrir las alternativas del gel. BETA Fuel 80 debe mostrar 2 porciones y el aviso de no combinarla con Nootropics.
3. Cambiar la duración a 60 min. Debe verse la espera y después un plan sin gel, con su explicación.

Hay que usar sesiones nuevas: las guardadas antes no se recalculan solas.
