# Comparación Gemini vs respaldo determinista

Mismos perfiles, sesiones y candidatos (recuperados una sola vez por escenario); cada escenario se ejecutó con Gemini (`gemini-2.5-flash-lite`) y con el respaldo determinista forzado. Se compara la **decisión nutricional**: fase, función, producto, cantidad, instrucciones, objetivo, plan discreto y alternativas.

## Resultado

| | Corrida 1 (2026-11-24, ~18:20) | Corrida 2 (2026-11-24, tras corregir el validador) |
|---|---|---|
| Escenarios comparables (30 = 15 × 2 corpus; S12 sin Gemini por diseño) | 28 | 28 |
| Plan idéntico Gemini vs respaldo | **28/28** | **28/28** |
| Gemini respondió y se usó al menos una explicación (`llm` / `llm_partial`) | 19 | 5 |
| Gemini respondió pero todas sus explicaciones se rechazaron por el validador | 1 | 0 |
| Gemini no disponible → todas las explicaciones deterministas | 5 (error no registrado en esa corrida) | 20 (**HTTP 429: cuota del plan de Gemini agotada**) |
| Sin recomendaciones (`none`, S15 y S01 propuesto) | 3 | 3 |

Los ficheros `simulations.json` y `simulations.md` contienen la **corrida 2** (la corrida 1 se sobrescribió; su resumen por escenario se transcribe abajo tal como lo imprimió el script).

## Explicaciones rechazadas por el validador (y por qué)

- Corrida 1, `current S10`: Gemini mencionó la duración de la sesión ("180 minutos") y el validador de cantidades lo trató como cantidad no respaldada → **falso positivo**, corregido (la duración y el peso de la sesión son datos permitidos; prueba unitaria añadida). La recomendación no se perdió: solo esa explicación pasó a determinista.
- Corrida 1, `proposed S07` (fuerza, 75 min): Gemini escribió "3-4 horas", previsiblemente el reparto de tomas proteicas cada 3–4 h que describe ISSN. Esa cifra no está en el plan ni en los claims citados del contexto, así que el rechazo es **correcto** según la regla "no escribir cantidades ajenas al plan".
- Corrida 1 y 2, S14: referencia inventada `C999` → explicación rechazada, recomendación conservada con explicación determinista (`llm_partial` cuando Gemini respondió).
- Corrida 2, `proposed S13`: Gemini omitió una explicación (simulado) → respaldo determinista solo para esa recomendación (`llm_partial`).

## Resumen por escenario de la corrida 1 (salida del script)

```
current S01..S09: llm · idéntico=true          current S10: llm_partial (falso positivo "180 minutos") · idéntico=true
current S11: llm · idéntico=true               current S12: sin Gemini por diseño
current S13: fallback (Gemini no respondió) · idéntico=true
current S14: llm_partial (C999 rechazado) · idéntico=true      current S15: none · idéntico=true
proposed S01: none · idéntico=true             proposed S02..S06: llm · idéntico=true
proposed S07: fallback ("3-4 horas" rechazado) · idéntico=true
proposed S08, S09, S13, S14: fallback (Gemini no respondió) · idéntico=true
proposed S10, S11: llm · idéntico=true         proposed S12: sin Gemini por diseño   proposed S15: none · idéntico=true
```

## Conclusión

Las decisiones nutricionales fueron idénticas en todos los escenarios comparables, con Gemini válido, parcialmente válido o no disponible. Solo cambia el texto de la explicación. La cuota de Gemini limita cuántas explicaciones generadas por el modelo se pueden evaluar en una sola sesión de pruebas; no afecta a las recomendaciones.
