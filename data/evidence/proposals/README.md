# Propuestas de fuentes (borradores, NO ingeridos)

Esta carpeta contiene manifiestos en `draft` para revisión humana. `ingestEvidence.js` solo procesa la ruta que se le indica: nada de aquí entra en la BD hasta que se revise, se mueva a `sources/` y se ingiera con `--confirm`.

| Archivo | Estado de verificación | Qué falta |
|---|---|---|
| `schoenfeld_2013_protein_timing.draft.json` | Texto completo leído en PMC (PMC3879660, DOI 10.1186/1550-2783-10-53) | Revisar el resumen propio y la población (mayoría de sujetos no entrenados en fuerza) antes de marcar `reviewed` |
| `sis-beta-fuel-recommended-use.draft.json` | Página de ayuda oficial de SiS leída ("Beta Fuel - Recommended use"): fases finales del ejercicio, máximo 1 porción/día, 1–3 geles/h para la gama BETA Fuel | La página "Which gel when" devolvió HTTP 405 y no se pudo leer: no se ha verificado la mención a "la última hora de la carrera". No incluye duración mínima |

Fuentes candidatas **sin manifiesto** (no se pudieron leer los originales; no se crean claims):

- Jeukendrup AE (2014), *Sports Medicine*: bandas de carbohidrato por duración. PMC devolvió una verificación anti-bot.
- Thomas DT, Erdman KA, Burke LM (2016), posición conjunta ACSM/AND/DC: proteína y carbohidrato. PubMed devolvió un bloqueo de cookies.
