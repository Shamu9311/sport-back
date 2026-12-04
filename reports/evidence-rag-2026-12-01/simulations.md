# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-12-02T01:29:52.010Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



- **current**: claims tal como están en la BD principal.

- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).



### S01 · Ciclismo de 30 min (corpus current)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel de BETA Fuel + Nootropics está diseñado para ser consumido durante el ejercicio de resistencia. La cafeína, un ingrediente clave en este producto, ha demostrado tener un efecto positivo en el rendimiento. El consenso científico sugiere que dosis menores de cafeína, inferiores a 3 mg/kg (aproximadamente 200 mg), pueden ser beneficiosas cuando se administran antes y durante el ejercicio de resistencia, especialmente si se combinan con carbohidratos. Es importante tener en cuenta que este producto se considera un apoyo nutricional opcional, y la evidencia presentada se basa en el ingred…

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S02 · Running de 60 min (corpus current)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈40–40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que para eventos de 1 a 2.5 horas de duración, se recomienda una ingesta de 30 a 60 gramos de carbohidratos por hora para mantener el rendimiento. Para ejercicios intensos y prolongados, se mantiene esta recomendación de 30 a 60 gramos por hora. Aunque este producto contiene maltodextrina y fructosa, la evidencia sobre formatos de consumo (bebida, gel, chew) indica que la oxidación de carbohidratos exógenos es comparable cuando se consumen a una tasa de 120 g/h, sin diferencias signi…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, enfocado en el aporte de proteína. La proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo de ingesta es flexible, dependiendo de la tolerancia individual y la ingesta total diaria. Es importante notar que la evidencia prioriza la ingesta proteica diaria total, y esta toma puede ser cubierta también con alimentos.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión | durante|caffeine #5: su carbohidrato descuadraría el plan de combustible: con 40 g de carbohidrato de otros productos no queda una cantidad entera de porciones dentro del objetivo

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel aporta carbohidratos como combustible principal para tu ejercicio de resistencia. Las recomendaciones generales sugieren un consumo de 30 a 60 gramos de carbohidratos por hora para actividades de entre 1 y 2.5 horas de duración, lo cual puede ser útil para mantener el rendimiento. La evidencia también indica que el consumo de carbohidratos durante el ejercicio, ya sea en forma de bebida, gel o masticable, puede ser beneficioso.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto contiene cafeína, que puede ser utilizada como un apoyo nutricional opcional para mejorar el rendimiento. La evidencia sugiere que dosis de cafeína inferiores a 3 mg por kilogramo de peso corporal, administradas antes o durante el ejercicio de resistencia, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está diseñado para la recuperación post-ejercicio y aporta proteína. La ingesta de proteína después del ejercicio puede contribuir a la recuperación muscular. La evidencia sugiere que el momento óptimo para la ingesta de proteína es flexible y puede ser cubierto tanto con suplementos como con alimentos, priorizando la ingesta proteica diaria total. Se recomienda una sola toma de proteína por sesión.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S04 · MTB de 3 h (corpus current)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, utilizando una combinación de carbohidratos. La evidencia sugiere que las formulaciones con múltiples carbohidratos transportables, como la maltodextrina y la fructosa en una proporción específica, pueden mejorar la oxidación de carbohidratos exógenos y la tolerancia gastrointestinal en comparación con otras proporciones [C1]. Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, favoreciéndose el uso de múltiples carbohidratos transportables cuando se superan …
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto contiene cafeína, que puede ser utilizada como apoyo nutricional opcional para mejorar el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos [C7]. Es importante tener en cuenta que la evidencia sobre ingredientes o formulaciones no es evidencia directa del producto específico, y las dosis estudiadas son ergogénicas, no límites universales de seguridad. La respuesta a la cafeína es individual, por lo que se …
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está formulado para el aporte de proteína después del ejercicio, lo cual puede contribuir a la recuperación muscular. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la respuesta anabólica, y que el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria [C8]. Se trata de un apoyo nutricional opcional, ya que la ingesta proteica total diaria es prioritaria y puede ser cubierta con alimentos [Avisos P3].

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S05 · Trail running de 4 h (corpus current)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, alineándose con las recomendaciones de hasta 90 g/h de carbohidratos para eventos de más de 2.5-3 horas. La evidencia sugiere que el uso de múltiples carbohidratos transportables, como los presentes en esta formulación, puede favorecer la absorción y oxidación de carbohidratos cuando se buscan ingestas superiores a 60 g/h. Aunque la evidencia de la formulación específica (maltodextrina y fructosa) muestra una mayor tasa de oxidación de carbohidratos exógenos en estudios de laboratorio, es impo…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto es un apoyo nutricional opcional que contiene cafeína, utilizada para mejorar el rendimiento en ejercicios de resistencia. La evidencia de apoyo sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes o durante el ejercicio, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es crucial tener en cuenta que la respuesta a la cafeína es individual y las dosis estudiadas son ergogénicas, no límites universales de seguridad, por lo que se recomienda probarla previamente en entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, aportando proteína. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica, y que el momento óptimo de consumo es flexible y depende de la ingesta total diaria de proteínas, la cual puede ser cubierta también a través de alimentos. La recomendación de una toma proteica por sesión, preferentemente después del ejercicio, se alinea con la evidencia general sobre la proteína y el ejercicio.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que consumir entre 30 y 60 gramos de carbohidratos por hora es beneficioso para el rendimiento en actividades de 1 a 2.5 horas de duración. Aunque la evidencia de soporte se refiere a los ingredientes y no directamente a este producto específico, se alinea con las pautas generales para la suplementación de carbohidratos durante el ejercicio. Estudios contextuales indican que diferentes formatos de consumo de carbohidratos, como geles, bebidas o gominolas, pueden ofre…

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | durante|caffeine: P3: la cafeína no se ofrece en sesiones de intensidad baja

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈32–32 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio, proporcionando combustible para mantener el rendimiento. Las guías de dosificación sugieren entre 30 y 60 gramos de carbohidratos por hora para esfuerzos de resistencia de 1 a 2.5 horas, y hasta 90 gramos por hora para eventos más largos. Para ingestas superiores a 60 gramos por hora, se recomienda el uso de múltiples carbohidratos transportables, como la combinación de glucosa y fructosa, para optimizar la absorción y la tolerancia gastrointestinal. Aunque la evidencia de estudios comparativos indica que diferen…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional después del ejercicio, diseñado para aportar proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y debe considerar la ingesta proteica diaria total y la tolerancia individual. Es importante tener en cuenta que esta toma de proteína puede ser cubierta también a través de la alimentación habitual.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio) | durante|caffeine: P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S08 · Calor y sudoración alta (running 90 min) (corpus current)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que consumir entre 30 y 60 gramos de carbohidratos por hora es beneficioso para actividades de 1 a 2.5 horas de duración, y este producto contribuye a alcanzar ese objetivo. Aunque la evidencia se refiere a los ingredientes y no directamente al producto específico, se considera que las formulaciones con múltiples carbohidratos transportables pueden mejorar la absorción y tolerancia.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Esta tableta está formulada para la reposición de electrolitos, específicamente sodio, lo cual es importante en condiciones de alta sudoración o ejercicio prolongado. La evidencia indica que la reposición de electrolitos es relevante durante el ejercicio cuando hay pérdidas elevadas o prolongadas de sudor, especialmente en ambientes calurosos.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel, que contiene cafeína, se ofrece como un apoyo nutricional opcional para mejorar el rendimiento. La evidencia sugiere que dosis de cafeína inferiores a 3 mg por kilogramo de peso corporal, administradas antes y durante el ejercicio de resistencia, pueden ser beneficiosas, a menudo en combinación con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto de recuperación, que aporta proteína, se presenta como un apoyo nutricional opcional después del ejercicio. La evidencia señala que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica, y que el momento óptimo es flexible y depende de la ingesta total diaria. Se recomienda una toma de proteína para apoyar la recuperación.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S09 · No tolera cafeína (MTB 3 h) (corpus current)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, aportando carbohidratos. La evidencia sugiere que una combinación de maltodextrina y fructosa, como la presente en este producto, puede optimizar la oxidación de carbohidratos exógenos, especialmente en eventos de larga duración. Se recomienda una ingesta de 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado, pudiendo aumentar hasta 90 g/h en eventos de ultra-resistencia si se toleran y practican, favoreciéndose el uso de múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional después del ejercicio para el aporte de proteína. La proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la tolerancia individual y la ingesta proteica diaria total. Esta toma puede cubrirse también con alimentos.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus current)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con múltiples carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la tasa de oxidación de carbohidratos exógenos en ciclistas (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Es importante d…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, enfocado en el aporte de proteína. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica diaria total (C7). Es importante notar que la evidencia del ingrediente no es evidencia directa del producto específico y que esta toma de proteína puede ser cubierta también con alimentos (avisos_obligatorios).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus current)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia, proporcionando combustible para mantener el rendimiento. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 0.8:1 pueden optimizar la oxidación de carbohidratos exógenos (C1). Para eventos de larga duración, como el tuyo, se pueden considerar ingestas de hasta 90 g/h de carbohidratos, especialmente si se utilizan múltiples fuentes de carbohidratos transportables (C2, C3). La recomendación general para ejercicio intenso y prolongado es de 30-60 g/h (C4). Es …

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S12 · Gemini no disponible (MTB 3 h) (corpus current)

Qué se verifica: Mismos productos y planes que con Gemini. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: no ejecutado · respaldo: fallback · plan idéntico LLM vs respaldo: n/a

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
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
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto es un apoyo nutricional opcional que contiene cafeína, la cual puede ser beneficiosa para el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis menores de cafeína, por debajo de 3 mg/kg (aproximadamente 200 mg), administradas antes y durante el ejercicio de resistencia, pueden ser efectivas, especialmente cuando se combinan con carbohidratos (C7). Es crucial tener en cuenta que la evidencia se refiere a dosis ergogénicas estudiadas y la respuesta a la cafeína es individual, por lo que se recomienda probarla previamente en entrenamiento (avisos obligatorios).
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto ofrece un aporte de proteína como apoyo nutricional opcional después del ejercicio. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica muscular. El momento óptimo para su consumo es flexible y debe considerar la ingesta total diaria de proteína y la tolerancia individual (C8). Es importante destacar que esta toma de proteína puede ser cubierta también a través de la alimentación habitual, y la evidencia se centra en el ingrediente o la formulación, no en el producto específico (avisos obligatorios).

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: el modelo no explicó esta recomendación

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus current)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto, que contiene cafeína, se considera un apoyo nutricional opcional. La evidencia sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio de resistencia, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos [C7]. Es importante destacar que la evidencia se refiere a la cafeína como ingrediente y no al producto específico, y que las dosis estudiadas son ergogénicas y la respuesta individual puede variar. Por ello, se recomienda probarlo previamente en entrenamiento [avisos_obligatorios].
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, enfocado en el aporte de proteína. La proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la ingesta total diaria y la tolerancia individual [C8]. La evidencia prioriza la ingesta proteica diaria total, y esta toma puede ser cubierta también con alimentos. Se debe tener en cuenta que la evidencia se refiere a la proteína como ingrediente y no al producto específico, y la frecuencia de uso no ha sido verificada por el fabricante, recome…

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: claim inexistente (C999)

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus current)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | durante|caffeine: P3: la cafeína no se ofrece en sesiones de intensidad baja

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Había opciones con evidencia, pero no se recomiendan: P3: la cafeína no se ofrece en sesiones de intensidad baja. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S01 · Ciclismo de 30 min (corpus proposed)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S02 · Running de 60 min (corpus proposed)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈40–40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que para eventos de 1 a 2.5 horas, se recomienda consumir entre 30 y 60 gramos de carbohidratos por hora para mantener el rendimiento [C1, C2]. Para ejercicio intenso y prolongado de más de 60 minutos, se mantiene esta recomendación de 30-60 g/h [C3]. El consumo de carbohidratos antes, durante y después del ejercicio puede ser útil para cubrir las necesidades de energía [C4]. Aunque la evidencia se refiere a los ingredientes o la formulación, no al producto específico, estudios compa…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, destinado a aportar proteína. La evidencia indica que la proteína consumida antes o después del ejercicio puede favorecer la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la ingesta total diaria [C7]. Es importante notar que la evidencia se basa en el ingrediente o la formulación, no directamente en este producto específico. Además, la frecuencia de uso no ha sido verificada por el fabricante, y esta toma puede ser cubierta también a través de la alimentación habitual.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S03 · Ciclismo de 90 min (corpus proposed)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2 porción(es) de este producto en la sesión (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia, con el fin de proporcionar combustible. La evidencia de apoyo indica que para ejercicios de resistencia de 1 a 2.5 horas, se recomiendan entre 30 y 60 gramos de carbohidratos por hora (C1, C2). Para ejercicio intenso y prolongado de más de 60 minutos, la recomendación se mantiene en aproximadamente 30-60 g/h (C3). El Instituto Australiano del Deporte (AIS) también considera las bebidas deportivas, que a menudo contienen carbohidratos, útiles durante el ejercicio para cubrir necesidades de combustib…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, centrado en el aporte de proteína. La evidencia sugiere que la proteína consumida antes o después del ejercicio puede favorecer la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la ingesta total diaria (C7). Es importante destacar que la evidencia se basa en el ingrediente o la formulación, no directamente en este producto específico (Avisos Obligatorios). Además, esta toma de proteína puede ser cubierta también a través de la alimentación habitual, y no se conoce tu ingesta diaria tot…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S04 · MTB de 3 h (corpus proposed)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 0.8:1 pueden optimizar la oxidación de carbohidratos exógenos (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Aunque diferentes formatos de consumo (bebida, gel, chew) pueden ofrece…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto contiene cafeína, que puede ser beneficiosa para el rendimiento en ejercicios de resistencia. Se han estudiado dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio, especialmente cuando se combinan con carbohidratos (C7). Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamiento.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está formulado para la recuperación post-ejercicio, aportando proteína. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la recuperación muscular, siendo el momento óptimo flexible y dependiente de la ingesta total diaria (C8).

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S05 · Trail running de 4 h (corpus proposed)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, alineándose con las recomendaciones de hasta 90 g/h de carbohidratos para eventos de más de 2.5-3 horas. La combinación de carbohidratos en la formulación puede favorecer la oxidación y tolerancia gastrointestinal.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel opcional contiene cafeína, que puede ser beneficiosa para el rendimiento en ejercicios de resistencia. Las dosis de cafeína de hasta 3 mg/kg, administradas antes o durante el ejercicio, especialmente junto con carbohidratos, han mostrado efectos ergogénicos positivos. Es importante probar la tolerancia individual antes de su uso en competición.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto opcional aporta proteína, que puede contribuir a la recuperación muscular. La ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la respuesta anabólica. La cantidad y el momento óptimo pueden ser flexibles y complementarse con la dieta general.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S06 · Resistencia de baja intensidad (2 h) (corpus proposed)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia de apoyo sugiere que para eventos de 1 a 2.5 horas, se recomienda una ingesta de 30 a 60 gramos de carbohidratos por hora para optimizar el rendimiento. Además, se considera útil consumir carbohidratos durante el ejercicio para cubrir las necesidades de combustible. Es importante tener en cuenta que la evidencia sobre la eficacia de los ingredientes o la formulación no es evidencia directa del producto específico.

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S07 · Entrenamiento de fuerza (75 min) (corpus proposed)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 6h30m51.087713265s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"23451s"}]

### S08 · Calor y sudoración alta (running 90 min) (corpus proposed)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2 porción(es) de este producto en la sesión (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel aporta carbohidratos para ser utilizados como combustible durante el ejercicio de resistencia. Las recomendaciones generales sugieren un consumo de 30 a 60 gramos de carbohidratos por hora para eventos de 1 a 2.5 horas de duración, y hasta 90 gramos por hora para eventos más largos. Para ingestas superiores a 60 g/h, se recomienda el uso de múltiples carbohidratos transportables para mejorar la absorción y tolerancia gastrointestinal. La evidencia de la formulación (maltodextrina y fructosa en proporción 1:0.8) indica que diferentes formatos de consumo (bebida, gel, chew) aportan can…
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Esta tableta está diseñada para la hidratación, aportando sodio y líquidos. La reposición de electrolitos es respaldada por las guías en situaciones específicas como el ejercicio en ambientes calurosos, durante pérdidas elevadas o prolongadas de sudor, y después del ejercicio para facilitar la rehidratación tras déficits moderados a grandes. Es importante individualizar la ingesta, especialmente en condiciones de calor y alta sudoración.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, aportando proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y depende de la tolerancia individual y la ingesta proteica total diaria. La recomendación general es de aproximadamente 20-40 gramos de proteína por toma.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S09 · No tolera cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia prolongado. La evidencia sugiere que las formulaciones que combinan diferentes carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la oxidación de carbohidratos exógenos en ciclistas (C1). Para eventos de ultra-resistencia de más de 2.5 a 3 horas, se recomiendan ingestas de hasta 90 g/h de carbohidratos, favoreciéndose el uso de múltiples carbohidratos transportables (C2, C3). La ISSN recomienda aproximadamente 30-60 g de carbohidratos por hora para ejercici…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación después del ejercicio. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la tolerancia individual y la ingesta total diaria (C7). Se sugiere una toma de proteína de aproximadamente 20-40 g.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 1:0.8 pueden mejorar la oxidación de carbohidratos exógenos en comparación con otras proporciones (C1). Para eventos de larga duración, como el tuyo, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Es importante destacar …
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación después del ejercicio. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria (C7). Los avisos obligatorios señalan que la evidencia se basa en el ingrediente o la formulación, no en el producto específico, y que la frecuencia de uso no ha sido verificada por el fabricante, recomendándose un máximo de una porción. Además, se indica que esta toma de proteína…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus proposed)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 6h30m25.631606114s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"23425s"}]

### S12 · Gemini no disponible (MTB 3 h) (corpus proposed)

Qué se verifica: Mismos productos y planes que con Gemini. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: no ejecutado · respaldo: fallback · plan idéntico LLM vs respaldo: n/a

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S13 · Gemini omite una recomendación (MTB 3 h) (corpus proposed)

Qué se verifica: Respaldo determinista solo para la explicación faltante. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 6h30m18.922081791s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"23418s"}]

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus proposed)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel contiene cafeína, que puede ser utilizada como apoyo nutricional opcional para mejorar el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis menores de cafeína, como las inferiores a 3 mg/kg (aproximadamente 200 mg), administradas antes y durante el ejercicio de resistencia, especialmente junto con carbohidratos, pueden ser beneficiosas (C7). Es importante destacar que la evidencia sobre ingredientes o formulaciones no es evidencia directa del producto específico y que el respaldo es contextual, siendo menor e incierto. Las dosis de cafeína estudiadas son ergogé…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, aportando proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta total diaria (C8). Es importante señalar que la evidencia sobre ingredientes o formulaciones no es evidencia directa del producto específico y que la frecuencia de uso no ha sido verificada por el fabricante. La ingesta proteica diaria total es prioritaria, y esta toma puede ser cubierta también con alimentos (Avisos …

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: claim inexistente (C999)

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus proposed)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).