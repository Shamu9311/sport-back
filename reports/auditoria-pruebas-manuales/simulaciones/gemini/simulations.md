# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-12-29T21:53:10.700Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



- **current**: claims tal como están en la BD principal.

- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).



### S01 · Ciclismo de 30 min (corpus current)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S02 · Running de 60 min (corpus current)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un apoyo nutricional opcional que aporta proteína. Su uso se plantea tras finalizar la sesión de acuerdo con el plan fijado por el servidor. La evidencia disponible indica que la ingesta proteica antes o después del ejercicio puede contribuir a la respuesta anabólica, señalando que el timing óptimo es flexible y depende tanto de la tolerancia como de la ingesta total diaria [C1]. Cabe destacar que esta evidencia procede del ingrediente o la formulación y no constituye una prueba directa del producto comercial específico, y su valor en este contexto representa un respa…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | durante: P6: para sesiones de 45–75 min de alta intensidad sostenida, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; no hay respaldo cuantitativo independiente para recomendar una porción completa de un producto. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto aporta carbohidratos como combustible durante la sesión de resistencia. La evidencia disponible sobre el ingrediente respalda que en sesiones de duración prolongada se empleen pautas orientadas a facilitar carbohidratos exógenos para mantener el rendimiento. Asimismo, la investigación sobre formulaciones basadas en mezclas de maltodextrina y fructosa indica que las tasas de oxidación y la capacidad de esfuerzo son comparables entre distintos formatos de consumo (como geles o bebidas), sin que esto último implique una superioridad de una forma comercial sobre las demás. Cabe dest…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para aportar proteína, ya que la evidencia sobre el ingrediente señala que su ingesta contribuye a la respuesta anabólica y a los procesos de recuperación tras el esfuerzo. El momento óptimo de consumo es flexible y depende de la tolerancia individual y de la ingesta total diaria. No conocemos tu alimentación previa, por lo que no constituye una necesidad demostrada para ti. La evidencia disponible corresponde al nutriente y no evalúa directamente este producto específico, y la frecuencia y los límites de uso indicados se basan en l…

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
  - Explicación (llm): Este producto aporta carbohidratos como estrategia principal en sesiones de resistencia [C4]. La evidencia de apoyo procede de estudios sobre los ingredientes y su formulación, no de la marca en específico. Las pautas de ingesta descritas en la literatura para el ejercicio prolongado sugieren rangos de 30 a 60 g/h [C4], pudiendo alcanzar valores superiores en eventos de mayor duración mediante el uso de múltiples transportadores como la mezcla de fructosa y maltodextrina evaluada en ciclistas [C1, C2, C3, C5, C6]. Asimismo, existen estudios contextuales que comparan diferentes formatos de con…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este complemento opcional aporta cafeína como apoyo nutricional, por lo que no constituye una necesidad demostrada para tu perfil. La evidencia disponible sobre el ingrediente respalda el uso de dosis moderadas o inferiores a 3 mg/kg administradas antes y durante el ejercicio de resistencia, habitualmente en coingestión con carbohidratos [C9]. Cabe destacar que se trata de evidencia sobre el nutriente y no de una validación directa del producto comercial, con un respaldo contextual menor e incierto, y cuya respuesta ergogénica y de tolerancia es de carácter individual [C9].
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un aporte opcional de proteína de alta calidad para la fase posterior al ejercicio, por lo que no representa una obligación nutricional universal al depender de la ingesta diaria total y de tus preferencias [C10]. La literatura científica avala que la ingesta proteica en torno a los rangos recomendados por toma contribuye a la respuesta anabólica y a la recuperación, siendo el momento de consumo flexible [C10]. Esta justificación se basa en la evidencia del nutriente y de la formulación general, no en una demostración exclusiva de este producto específico [C10].

Cafeína total de la sesión: 0–0 mg en el plan principal; 200–200 mg con el producto opcional.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S05 · Trail running de 4 h (corpus current)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 9 porciones de este producto en la sesión según tu tolerancia (total ≤ 360 g, ≈ hasta 90 g/h; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión); opción distinta, si eliges BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total ≤ 360 g, ≈ hasta 90 g/h); son dos opciones, no se suman; cuándo: sin pauta fija ni calendario: máximo orientativo según tu tolerancia; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto actúa como combustible a base de carbohidratos. Cabe destacar que la evidencia procede de estudios sobre los ingredientes y formulaciones que contiene, no del producto comercial específico. Las directrices científicas e institucionales respaldan el uso de carbohidratos en ejercicios prolongados de resistencia mediante múltiples transportadores, como la mezcla de maltodextrina y fructosa, para optimizar la oxidación y el confort gastrointestinal. Además, los estudios comparativos entre formatos señalan que los geles ofrecen tasas de oxidación comparables a otros formatos de consu…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 180–240 de la sesión; si eliges esta opción, aprox. en el min 210 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto aporta cafeína y se presenta como un apoyo nutricional opcional, ya que no se conoce tu alimentación diaria ni constituye una necesidad demostrada. La evidencia disponible se refiere al ingrediente de forma general y no al producto específico. Los consensos científicos recogen el uso de dosis moderadas o menores de cafeína administradas antes y durante el ejercicio de resistencia, habitualmente junto con carbohidratos, para respaldar el rendimiento. La respuesta a la cafeína es individual y debe probarse previamente en los entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un aporte proteico opcional y se incluye como complemento, por lo que no representa una necesidad obligatoria al depender de tu ingesta diaria total. La evidencia procede de estudios sobre el nutriente y no demuestra una eficacia directa del producto específico. Las guías internacionales señalan que la proteína ingerida en torno al esfuerzo físico contribuye a la respuesta anabólica y a la recuperación, siendo el momento de consumo flexible en función de la tolerancia personal y de los hábitos dietéticos globales.

Cafeína total de la sesión: 0–0 mg en el plan principal; 200–200 mg con el producto opcional.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (total 80–120 g, ≈40–60 g/h en promedio); cuándo: 2 tomas, aprox. en los min 30 y 90; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto actúa como combustible a base de carbohidratos durante la actividad. La evidencia disponible corresponde al ingrediente o formulación, no al producto específico. Organismos oficiales y revisiones científicas respaldan el aporte de carbohidratos durante el ejercicio de resistencia para mantener el rendimiento. Asimismo, estudios comparativos sobre la formulación indican que las tasas de oxidación y la capacidad de ejercicio se mantienen comparables entre distintos formatos de consumo (como geles o bebidas) cuando se aporta el mismo régimen de carbohidratos.

Decisiones de huecos: antes|protein_support: P1: sesión de intensidad baja, sin objetivo muscular o de recuperación: no se ofrece proteína | despues|protein_support: P1: sesión de intensidad baja, sin objetivo muscular o de recuperación: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión de intensidad baja, sin objetivo muscular o de recuperación: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión de intensidad baja, sin objetivo muscular o de recuperación: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un apoyo nutricional opcional y se presenta como una opción de complemento no obligatoria, ya que no conocemos tu alimentación diaria ni constituye una necesidad demostrada. La evidencia disponible procede de estudios sobre el ingrediente o la formulación y no constituye una prueba directa del producto específico. Según la literatura científica, la proteína ingerida en torno al esfuerzo físico puede contribuir a la respuesta anabólica, aunque el momento óptimo de consumo es flexible y depende de la tolerancia personal y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S08 · Calor y sudoración alta (running 90 min) (corpus current)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto se emplea como fuente de combustible en forma de carbohidrato durante la sesión de resistencia. La evidencia disponible corresponde al ingrediente o la formulación, no al producto específico. Organismos como AIS e ISSN señalan que para ejercicios de resistencia de duración moderada y alta intensidad, el aporte exógeno de carbohidratos contribuye al rendimiento. Como contexto sobre los formatos comerciales, estudios como el de Jones et al. indican que las tasas de oxidación exógena y la capacidad de ejercicio son comparables entre diferentes formatos (bebida, gel o gomas) cuando …
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified · opcional
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción (opcional); se prepara en 500 ml (volumen de preparación de una porción, no tus necesidades totales de hidratación); cuándo: durante el ejercicio, de forma flexible según tu tolerancia; sin horario ni plazo para terminar la porción (criterio del sistema P8)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Se presenta como un apoyo nutricional opcional para la hidratación y el aporte de sodio, sin constituir una necesidad demostrada ni cubrir la totalidad de las necesidades hídricas de la sesión. La evidencia respalda el uso de electrolitos especialmente en condiciones de calor o ante pérdidas elevadas por sudor. Cabe destacar que la evidencia procede de estudios sobre el ingrediente o la formulación, y cuenta con un respaldo contextual de carácter menor e incierto, ya que la aplicación depende del contexto individual y ambiental.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un aporte proteico opcional tras finalizar la actividad, destinado a apoyar la respuesta de recuperación. La evidencia científica se refiere al nutriente o ingrediente y destaca que la ingesta proteica posterior al ejercicio contribuye a la respuesta anabólica, siendo el timing flexible y dependiendo de la tolerancia y del total diario. No existe una única necesidad individual demostrada mediante este producto específico, y la evidencia prioriza la ingesta diaria total.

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
  - Explicación (llm): Este producto actúa como combustible a base de carbohidratos para el ejercicio de resistencia. La evidencia sobre la formulación indica que las proporciones de fructosa y maltodextrina favorecen la tasa de oxidación exógena, aunque la bibliografía procede de ensayos específicos y guías generales sobre ingredientes y no demuestra por sí sola la eficacia comercial del producto. Asimismo, las directrices oficiales recomiendan ingestas de carbohidratos por hora para esfuerzos prolongados de alta intensidad, debiendo interpretarse como un máximo orientativo dependiente de la tolerancia individual …
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este complemento aporta proteína para apoyar los procesos de recuperación tras la sesión. Su uso se presenta como un apoyo nutricional opcional y no como una necesidad demostrada, dado que la evidencia respalda la ingesta proteica global y la flexibilidad en el momento de consumo, refiriéndose al ingrediente y no al producto específico. Su planteamiento responde a recomendaciones generales sobre la respuesta anabólica sin implicar obligatoriedad ni una ventana rígida.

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
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un aporte proteico opcional. Las directrices científicas señalan que la ingesta de proteína antes o después del esfuerzo puede contribuir a la respuesta anabólica y a la recuperación, con flexibilidad en el momento de consumo según las preferencias personales y la ingesta diaria total. La literatura disponible evalúa la ingesta proteica general o el nutriente, por lo que no constituye una evidencia directa sobre el producto comercial en sí. Se presenta como un apoyo nutricional opcional y no como una necesidad individual demostrada, dado que la prioridad principal res…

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
  - Explicación (llm): Este producto aporta soporte de carbohidratos durante la sesión de resistencia. La evidencia analizada sobre la formulación indica que mezclas de fructosa y maltodextrina evalúan tasas de oxidación exógena en ciclistas de resistencia [C1, K1, K2]. Asimismo, guías oficiales e institucionales señalan rangos de ingesta de carbohidratos durante el ejercicio prolongado de alta intensidad [C2, C3, C4, C5, C6, K3, K4, K5, K6, K7]. Se debe tener en cuenta que los datos proceden de estudios específicos con muestras reducidas o recomendaciones generales para eventos de resistencia, por lo que constituy…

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
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos. Es un apoyo opcional.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria. Es un apoyo opcional.

Cafeína total de la sesión: 0–0 mg en el plan principal; 200–200 mg con el producto opcional.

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
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional (complemento opcional) que aporta cafeína y forma parte de la estrategia durante la sesión. La evidencia de apoyo procede de consensos internacionales que describen el uso de dosis moderadas o menores de cafeína administradas antes y durante el ejercicio de resistencia, habitualmente combinadas con fuentes de carbohidratos (C9, K8). Esta evidencia corresponde al ingrediente y cuenta con un respaldo contextual menor e incierto, por lo que no constituye una necesidad demostrada ni una recomendación universal aplicable sin prueba previ…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como un apoyo nutricional opcional orientado al aporte de proteína tras finalizar la sesión. Las directrices científicas respaldan que la ingesta de proteína de alta calidad contribuye a la respuesta anabólica y a la recuperación, siendo el momento de consumo flexible y supeditado a la tolerancia individual y a los requerimientos diarios totales (C10, K9). La evidencia disponible evalúa el nutriente y las directrices generales de ingesta proteica, no al producto comercial específico de forma aislada.

Cafeína total de la sesión: 0–0 mg en el plan principal; 200–200 mg con el producto opcional.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: el modelo no explicó esta recomendación

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus current)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); opción distinta, si eliges BETA Fuel + Nootropics Gel: 2–3 porción(es) de este producto más BETA Fuel + Nootropics Gel (40 g) (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos. Es un apoyo opcional.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria. Es un apoyo opcional.

Cafeína total de la sesión: 0–0 mg en el plan principal; 200–200 mg con el producto opcional.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent: [503 Service Unavailable] This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus current)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min), sin objetivo muscular o de recuperación: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).