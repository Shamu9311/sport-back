# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-12-11T20:44:18.479Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



- **current**: claims tal como están en la BD principal.

- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).



### S01 · Ciclismo de 30 min (corpus current)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S02 · Running de 60 min (corpus current)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | durante: P6: para sesiones de 45–75 min de alta intensidad sostenida, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; no hay respaldo cuantitativo independiente para recomendar una porción completa de un producto. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent: [503 Service Unavailable] This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): La evidencia respalda el uso de carbohidratos durante el ejercicio de resistencia para mantener el rendimiento. Organismos como el AIS y la ISSN recomiendan un aporte continuo en sesiones prolongadas. Cabe destacar que la evidencia disponible corresponde al ingrediente y a la formulación general de los hidratos de carbono, y no a este producto comercial específico. Asimismo, los estudios comparativos sobre formatos de consumo indican que las tasas de oxidación y la capacidad de esfuerzo son equivalentes entre geles, bebidas u otros formatos, por lo que la elección del formato responde a la pr…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para el aporte proteico, cuya finalidad es contribuir a la respuesta de recuperación muscular. La literatura científica avala la ingesta de proteína asociada a la práctica física para favorecer el proceso anabólico, señalando que la flexibilidad en el momento de consumo y la cobertura de los requerimientos diarios totales son factores determinantes. Se debe tener en cuenta que la evidencia procede de estudios sobre el nutriente y las formulaciones proteicas generales, no de este producto comercial de forma directa, y que su necesida…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S04 · MTB de 3 h (corpus current)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (llm): Este producto aporta carbohidratos como combustible durante la sesión. Existe evidencia de que la formulación basada en múltiples transportadores (maltodextrina y fructosa) permite tasas elevadas de oxidación exógena de carbohidratos y favorece el rendimiento en ejercicios de resistencia prolongados, debiéndose entender que la evidencia procede de la formulación y no de este producto específico. Las pautas internacionales respaldan el uso de carbohidratos en función de la duración del ejercicio. Las comparaciones entre formatos de consumo (como geles o bebidas) muestran tasas de oxidación com…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, aprox. en el min 150 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto actúa como apoyo nutricional opcional que aporta cafeína. Se presenta como un recurso complementario y no como una necesidad demostrada, dado que no se conoce tu alimentación diaria. La evidencia científica y los consensos internacionales contemplan el uso de dosis moderadas de cafeína antes y durante el ejercicio de resistencia, habitualmente coingeridas con carbohidratos, aunque dicha evidencia corresponde al ingrediente y no al producto específico. Se debe tener en cuenta que el respaldo es de carácter contextual y la respuesta a la cafeína es individual.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se incluye como un apoyo nutricional opcional para el aporte de proteína. La evidencia disponible señala que la ingesta proteica en torno a las sesiones de ejercicio contribuye a la respuesta anabólica y a la recuperación, destacando que el momento de consumo es flexible y depende de la tolerancia y de la ingesta diaria total. Esta evidencia procede del estudio del nutriente y sus pautas generales, no de la formulación específica de este producto.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S05 · Trail running de 4 h (corpus current)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 9 porciones de este producto en la sesión según tu tolerancia (total ≤ 360 g, ≈ hasta 90 g/h; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión); opción distinta, si eliges BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total ≤ 360 g, ≈ hasta 90 g/h); son dos opciones, no se suman; cuándo: sin pauta fija ni calendario: máximo orientativo según tu tolerancia; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto aporta carbohidratos como combustible durante la sesión de resistencia. La evidencia del ingrediente señala que en eventos prolongados de más de dos horas y media a tres horas se recomiendan ingestas de carbohidratos que pueden alcanzar un máximo orientativo de hasta 90 gramos por hora, favoreciéndose con el uso de múltiples carbohidratos transportables. La formulación declarada con maltodextrina y fructosa ha demostrado en estudios con ciclistas tasas elevadas de oxidación exógena de carbohidratos. Cabe destacar que la evidencia procede de los ingredientes o la formulación, no …
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 180–240 de la sesión; si eliges esta opción, aprox. en el min 210 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto actúa como apoyo nutricional opcional de cafeína. La evidencia de respaldo contextual y menor describe el uso de dosis menores de cafeína administradas antes y durante el ejercicio de resistencia, habitualmente junto con carbohidratos. Se trata de evidencia sobre el ingrediente y no de manera directa sobre el producto específico. Su empleo es completamente opcional y no representa una necesidad demostrada, debiendo validarse la tolerancia individual de forma previa en los entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: cantidad no respaldada por el plan del servidor ("presenta un apoyo opcional como obligatorio")

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (total 80–120 g, ≈40–60 g/h en promedio); cuándo: 2 tomas, aprox. en los min 30 y 90; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): El producto se emplea como soporte nutricional durante la sesión de resistencia para aportar carbohidratos, basándose en guías oficiales de nutrición deportiva que establecen objetivos para este tipo de duración e intensidad. La evidencia disponible procede del análisis de los ingredientes y formulaciones que lo componen, y no constituye una validación directa del producto comercial en sí. Como contexto adicional, estudios comparativos sobre la formulación indican que las tasas de oxidación y la capacidad de ejercicio se mantienen comparables entre diferentes formatos de consumo al aportar la…

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: timing: instrucción temporal no fijada por el servidor: ventana anabólica obligatoria

### S08 · Calor y sudoración alta (running 90 min) (corpus current)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto aporta carbohidratos para el desarrollo del ejercicio de resistencia. Cabe destacar que la evidencia disponible corresponde al ingrediente o formulación, y no al producto específico del fabricante. Las directrices científicas respaldan la ingesta de carbohidratos durante actividades de resistencia para sostener el rendimiento. Asimismo, estudios sobre la formulación muestran que las tasas de oxidación y la capacidad de esfuerzo son comparables entre distintos formatos de consumo al aportar la misma cantidad de carbohidratos.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción; cuándo: bébela a sorbos entre el min 5–80 (momentos orientativos, criterio del sistema P5)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto proporciona sodio y líquidos para apoyar la hidratación. Es importante señalar que la evidencia se refiere al ingrediente o formulación y no directamente al producto comercial, y su respaldo cuenta con un alcance contextual menor e incierto. Las pautas oficiales avalan la reposición de electrolitos especialmente en situaciones de calor o sudoración elevada. Además, la frecuencia de uso no está completamente verificada por el fabricante.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como apoyo nutricional opcional para el aporte de proteínas. Se debe tener en cuenta que la evidencia procede de estudios sobre el nutriente y su formulación, no del producto en sí, y que la frecuencia no ha sido plenamente verificada por el fabricante. Dado que no conocemos tu dieta diaria, no representa una necesidad demostrada. La literatura científica indica que la ingesta de proteínas en relación con el ejercicio puede contribuir a la respuesta anabólica, siendo el timing flexible y dependiente de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S09 · No tolera cafeína (MTB 3 h) (corpus current)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (llm): Este producto aporta carbohidratos durante el ejercicio de resistencia de alta intensidad para actuar como combustible. La evidencia disponible corresponde al ingrediente, la formulación declarada o guías de práctica, no siendo una validación directa del producto comercial en sí. Ensayos clínicos en ciclistas de resistencia muestran que formulaciones de maltodextrina y fructosa (como la proporción evaluada en estudios de crossover) favorecen la tasa media de oxidación exógena de carbohidratos en comparación con otras proporciones. Asimismo, guías oficiales y revisiones para ejercicio prolonga…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como apoyo nutricional opcional para aportar proteína orientada a la recuperación tras la sesión. La evidencia disponible respalda la ingesta proteica en términos generales y de pautas de sincronización, pero no constituye una validación directa del producto específico ni establece una necesidad demostrada, ya que no conocemos tu alimentación diaria global. Posicionamientos oficiales en nutrición deportiva indican que la proteína ingerida en torno al ejercicio puede contribuir a la respuesta anabólica, con un timing flexible que se adapta a la tolerancia y a la cobertura d…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus current)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para el aporte proteico. La evidencia disponible se refiere al nutriente y no constituye una validación directa de este producto comercial específico. La literatura científica indica que la ingesta de proteína contribuye a la respuesta anabólica de la recuperación, siendo el momento flexible y dependiente de la tolerancia individual y de los requerimientos diarios totales. Se debe considerar que al tratarse de un soporte opcional, no representa una necesidad demostrada si no se conoce la dieta global.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: cantidad no respaldada por el plan del servidor ("90 g/h")

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus current)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (llm): Este producto aporta soporte como combustible de carbohidratos durante la sesión. Cabe destacar que la evidencia procede de estudios sobre el ingrediente o la formulación, no de una demostración directa del producto comercial en sí. Ensayos en ciclistas de resistencia han evaluado la proporción de maltodextrina y fructosa declarada por el producto, mostrando tasas de oxidación exógena de carbohidratos y perfiles de confort gastrointestinal específicos de laboratorio en muestras reducidas. Asimismo, guías oficiales e institucionales de nutrición deportiva y revisiones en deportistas de resiste…

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S12 · Gemini no disponible (MTB 3 h) (corpus current)

Qué se verifica: Mismos productos y planes que con Gemini. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: no ejecutado · respaldo: fallback · plan idéntico LLM vs respaldo: n/a

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, aprox. en el min 150 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S13 · Gemini omite una recomendación (MTB 3 h) (corpus current)

Qué se verifica: Respaldo determinista solo para la explicación faltante. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, aprox. en el min 150 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para aportar cafeína. La evidencia del ingrediente o la formulación, no del producto específico, indica que se han estudiado dosis moderadas y bajas de cafeína administradas antes y durante el ejercicio de resistencia, habitualmente combinadas con carbohidratos. Se trata de un respaldo contextual con un nivel menor e incierto, por lo que no constituye una necesidad demostrada y su respuesta es estrictamente individual, debiendo comprobarse de forma previa en los entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto funciona como un aporte proteico opcional destinado a la fase posterior a la sesión. La evidencia del ingrediente o la formulación, no del producto específico, señala que la ingesta de proteína de alta calidad en las inmediaciones del esfuerzo físico contribuye a la respuesta anabólica, siendo el timing un factor flexible que depende fundamentalmente de la tolerancia y de la ingesta proteica diaria total, la cual también puede cubrirse mediante alimentos convencionales.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: el modelo no explicó esta recomendación

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus current)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, aprox. en el min 150 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto se incluye como un apoyo nutricional opcional que aporta cafeína. Se trata de evidencia del ingrediente o la formulación, no del producto específico, con un respaldo contextual menor e incierto. Las pautas de consenso recogen el uso de dosis moderadas o menores de cafeína durante el ejercicio de resistencia, habitualmente junto con carbohidratos, aunque la respuesta es individual y debe probarse previamente en entrenamiento.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, orientativamente en las 2 h siguientes (criterio del sistema P7)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un apoyo nutricional opcional para el aporte de proteína después de la sesión. Constituye evidencia del ingrediente o la formulación, no del producto específico. Las directrices científicas señalan que la ingesta de proteína contribuye a la respuesta anabólica de la recuperación, siendo el timing flexible y condicionado a la ingesta diaria total y a la tolerancia individual.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: claim inexistente (C999)

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus current)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).