# Ejecuciones con Gemini real frente a respaldo determinista

Simulaciones del 2026-12-02T02:05:32.116Z (catálogo real, perfiles sintéticos, sin persistir).

| Corpus | Escenario | Ejecución | Explicaciones rechazadas | Plan idéntico Gemini vs respaldo |
|---|---|---|---|---|
| current | S01 Ciclismo de 30 min | respaldo determinista — HTTP 429 | — | sí |
| current | S02 Running de 60 min | respaldo determinista — HTTP 429 | — | sí |
| current | S03 Ciclismo de 90 min | respaldo determinista — HTTP 429 | — | sí |
| current | S04 MTB de 3 h | respaldo determinista — HTTP 429 | — | sí |
| current | S05 Trail running de 4 h | Gemini real | — | sí |
| current | S06 Resistencia de baja intensidad (2 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S07 Entrenamiento de fuerza (75 min) | Gemini real | — | sí |
| current | S08 Calor y sudoración alta (running 90 min) | respaldo determinista — HTTP 429 | — | sí |
| current | S09 No tolera cafeína (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S10 Tolerancia baja a la cafeína (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S11 Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S12 Gemini no disponible (MTB 3 h) | sin Gemini por diseño | — | n/a |
| current | S13 Gemini omite una recomendación (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S14 Gemini devuelve referencias inválidas (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| current | S15 Ausencia de evidencia aplicable (natación 20 min, baja) | sin recomendaciones (no se llama a Gemini) | — | sí |
| proposed | S01 Ciclismo de 30 min | sin recomendaciones (no se llama a Gemini) | — | sí |
| proposed | S02 Running de 60 min | respaldo determinista — HTTP 429 | — | sí |
| proposed | S03 Ciclismo de 90 min | respaldo determinista — HTTP 429 | — | sí |
| proposed | S04 MTB de 3 h | Gemini real | — | sí |
| proposed | S05 Trail running de 4 h | respaldo determinista — HTTP 429 | — | sí |
| proposed | S06 Resistencia de baja intensidad (2 h) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S07 Entrenamiento de fuerza (75 min) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S08 Calor y sudoración alta (running 90 min) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S09 No tolera cafeína (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S10 Tolerancia baja a la cafeína (MTB 3 h) | Gemini real | — | sí |
| proposed | S11 Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S12 Gemini no disponible (MTB 3 h) | sin Gemini por diseño | — | n/a |
| proposed | S13 Gemini omite una recomendación (MTB 3 h) | respaldo determinista — HTTP 429 | — | sí |
| proposed | S14 Gemini devuelve referencias inválidas (MTB 3 h) | Gemini real (parcial: respaldo en las explicaciones rechazadas) | claim inexistente (C999) | sí |
| proposed | S15 Ausencia de evidencia aplicable (natación 20 min, baja) | sin recomendaciones (no se llama a Gemini) | — | sí |

Totales: Gemini real 5 · respaldo por HTTP 429 20 · sin Gemini por diseño 2 · sin recomendaciones 3 · plan idéntico 28/28.
