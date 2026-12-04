# Ejecuciones con Gemini real frente a respaldo determinista

Simulaciones del 2026-12-02T22:31:14.947Z (catálogo real, perfiles sintéticos, sin persistir).

| Corpus | Escenario | Ejecución | Explicaciones rechazadas | Plan idéntico Gemini vs respaldo |
|---|---|---|---|---|
| current | S01 Ciclismo de 30 min | sin recomendaciones (no se llama a Gemini) | — | sí |
| current | S02 Running de 60 min | Gemini real | — | sí |
| current | S03 Ciclismo de 90 min | Gemini real | — | sí |
| current | S04 MTB de 3 h | respaldo determinista — HTTP 503 | — | sí |
| current | S05 Trail running de 4 h | Gemini real | — | sí |
| current | S06 Resistencia de baja intensidad (2 h) | Gemini real | — | sí |
| current | S07 Entrenamiento de fuerza (75 min) | Gemini real | — | sí |
| current | S08 Calor y sudoración alta (running 90 min) | Gemini real | — | sí |
| current | S09 No tolera cafeína (MTB 3 h) | Gemini real | — | sí |
| current | S10 Tolerancia baja a la cafeína (MTB 3 h) | Gemini real | — | sí |
| current | S11 Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) | Gemini real | — | sí |
| current | S12 Gemini no disponible (MTB 3 h) | sin Gemini por diseño | — | n/a |
| current | S13 Gemini omite una recomendación (MTB 3 h) | Gemini real (parcial: respaldo en las explicaciones rechazadas) | el modelo no explicó esta recomendación | sí |
| current | S14 Gemini devuelve referencias inválidas (MTB 3 h) | Gemini real (parcial: respaldo en las explicaciones rechazadas) | claim inexistente (C999) | sí |
| current | S15 Ausencia de evidencia aplicable (natación 20 min, baja) | sin recomendaciones (no se llama a Gemini) | — | sí |

Totales: Gemini real 11 · respaldo por HTTP 429 0 · sin Gemini por diseño 1 · sin recomendaciones 2 · plan idéntico 14/14.
