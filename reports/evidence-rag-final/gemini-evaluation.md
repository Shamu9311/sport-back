# Evaluación definitiva de Gemini (corpus ingerido)

Modelo: **gemini-3.5-flash-lite** · ejecución secuencial con 6 s entre llamadas · sin reintentos · 2026-12-02T22:31:14.947Z. Perfiles sintéticos; no se guardó nada en la BD.

## Resumen

| Tipo de ejecución | Escenarios |
|---|---|
| Gemini exitoso (todas las explicaciones del modelo) | 9 |
| Gemini parcialmente válido (respaldo solo en la explicación rechazada) | 2 |
| Respaldo determinista por error del servicio | 1 |
| Errores de cuota (HTTP 429) | 0 |
| Sin recomendaciones (no se llama a Gemini) | 2 |
| Sin Gemini por diseño | 1 |

- Llamadas reales a Gemini: **12**. Con respuesta útil: **11**. Explicaciones del modelo aceptadas: **21/23** en las llamadas con respuesta (las 2 rechazadas son las de los escenarios S13 y S14, que fuerzan una omisión y una referencia inventada).
- **Equivalencia del plan**: idéntico al del respaldo determinista en **12/12** escenarios con llamada (productos, fases, cantidades, instrucciones, objetivos, plan discreto y alternativas).
- **Latencia real** de la llamada al modelo (solo respuestas útiles, n = 11): media 1880 ms · mediana 1777 ms · p90 2609 ms · mín. 1168 ms · máx. 2791 ms.

## Detalle por escenario

| Escenario | Tipo | Latencia (ms) | Explicaciones del modelo | Rechazadas por el validador | Plan idéntico |
|---|---|---|---|---|---|
| S01 Ciclismo de 30 min | Sin recomendaciones (no se llama a Gemini) | — | — | — | sí |
| S02 Running de 60 min | Gemini exitoso | 1818 | 2/2 | — | sí |
| S03 Ciclismo de 90 min | Gemini exitoso | 1268 | 2/2 | — | sí |
| S04 MTB de 3 h | Respaldo determinista por error del servicio (HTTP 503) | 2028 | 0/3 | — | sí |
| S05 Trail running de 4 h | Gemini exitoso | 1777 | 3/3 | — | sí |
| S06 Resistencia de baja intensidad (2 h) | Gemini exitoso | 1476 | 1/1 | — | sí |
| S07 Entrenamiento de fuerza (75 min) | Gemini exitoso | 1168 | 1/1 | — | sí |
| S08 Calor y sudoración alta (running 90 min) | Gemini exitoso | 1730 | 3/3 | — | sí |
| S09 No tolera cafeína (MTB 3 h) | Gemini exitoso | 2186 | 2/2 | — | sí |
| S10 Tolerancia baja a la cafeína (MTB 3 h) | Gemini exitoso | 2791 | 2/2 | — | sí |
| S11 Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) | Gemini exitoso | 2138 | 1/1 | — | sí |
| S12 Gemini no disponible (MTB 3 h) | Sin Gemini por diseño | — | — | — | n/a |
| S13 Gemini omite una recomendación (MTB 3 h) | Gemini parcialmente válido | 2609 | 2/3 | el modelo no explicó esta recomendación | sí |
| S14 Gemini devuelve referencias inválidas (MTB 3 h) | Gemini parcialmente válido | 1721 | 2/3 | claim inexistente (C999) | sí |
| S15 Ausencia de evidencia aplicable (natación 20 min, baja) | Sin recomendaciones (no se llama a Gemini) | — | — | — | sí |

Notas:
- La latencia de S04 corresponde a la respuesta de error HTTP 503 ("Service Unavailable") del servicio; no se reintentó y se usaron las explicaciones deterministas (el plan no cambia).
- S01 y S15 no tienen recomendaciones (no hay nada que explicar); en esos casos "plan idéntico" solo indica que ambos modos devuelven cero recomendaciones y no cuentan como llamadas a Gemini.
- Las corridas anteriores (24-11 y 01-12, con gemini-2.5-flash-lite y corpus anterior o propuesto) no forman parte de esta evaluación.
