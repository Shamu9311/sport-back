# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-11-24T23:19:08.685Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



- **current**: claims tal como están en la BD principal.

- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).



### S01 · Ciclismo de 30 min (corpus current)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h43m8.273496515s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31388s"}]

### S02 · Running de 60 min (corpus current)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈40–40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión | durante|caffeine #5: su carbohidrato descuadraría el plan de combustible: con 40 g de carbohidrato de otros productos no queda una cantidad entera de porciones dentro del objetivo

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h43m3.791566194s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31383s"}]

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel proporciona carbohidratos como fuente de combustible durante el ejercicio de resistencia. Las recomendaciones generales sugieren un consumo de 30 a 60 gramos por hora para eventos de 1 a 2.5 horas de duración, y hasta 90 gramos por hora para eventos más largos. El uso de múltiples carbohidratos transportables, como los presentes en este producto, puede mejorar la absorción y la tolerancia gastrointestinal, especialmente en ingestas superiores a 60 gramos por hora. El consumo de carbohidratos durante el ejercicio es útil para mantener los niveles de energía.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto contiene cafeína, que puede ser consumida como apoyo nutricional opcional. Las dosis menores de cafeína, inferiores a 3 mg/kg (aproximadamente 200 mg), se han estudiado cuando se administran antes y durante el ejercicio de resistencia, a menudo en combinación con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente durante el entrenamiento.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto aporta proteína, que puede ser consumida como apoyo nutricional opcional después del ejercicio para contribuir a la respuesta anabólica. El momento óptimo para la ingesta de proteína es flexible y puede depender de la tolerancia individual y la ingesta proteica total diaria. La evidencia sugiere que una toma proteica después del ejercicio puede ser beneficiosa, aunque esta ingesta también puede ser cubierta con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S04 · MTB de 3 h (corpus current)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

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

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [503 Service Unavailable] This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.

### S05 · Trail running de 4 h (corpus current)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado. La evidencia sugiere que para eventos de más de 2.5 a 3 horas, se pueden alcanzar hasta 90 g/h de carbohidratos, y el uso de múltiples carbohidratos transportables puede ser beneficioso para la absorción y tolerancia. Específicamente, una proporción de fructosa a maltodextrina de 0.8:1 ha demostrado una mayor tasa de oxidación de carbohidratos en estudios con ciclistas, aunque es importante tener en cuenta que la evidencia se basa en ingredientes y formulaciones, no directamente en este produc…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel contiene cafeína, que puede ser útil como apoyo nutricional opcional durante el ejercicio de resistencia. La evidencia indica que dosis menores de cafeína, como las que se encuentran en este producto, administradas antes o durante el ejercicio, a menudo junto con carbohidratos, pueden ser beneficiosas. Es importante recordar que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está indicado para la recuperación post-ejercicio, aportando proteína. La evidencia sugiere que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo de ingesta es flexible, pudiendo ser cubierta también con alimentos. Se considera un apoyo nutricional opcional, ya que no se conoce tu alimentación diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | durante|caffeine: P3: la cafeína no se ofrece en sesiones de intensidad baja

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m39.110953853s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31359s"}]

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈32–32 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio) | durante|caffeine: P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m34.653838658s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31354s"}]

### S08 · Calor y sudoración alta (running 90 min) (corpus current)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel proporciona carbohidratos para ser utilizados como combustible durante el ejercicio de resistencia. Las recomendaciones generales sugieren un aporte de 30-60 gramos de carbohidratos por hora para eventos de 1 a 2.5 horas de duración, lo cual es respaldado por la evidencia científica. Aunque la evidencia se refiere a los ingredientes, no al producto específico, se considera que su formulación es adecuada para este propósito.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Esta tableta está diseñada para la hidratación, aportando sodio y líquidos. La evidencia indica que la reposición de electrolitos es importante en situaciones de sudoración elevada o prolongada, especialmente en ambientes calurosos. Es importante tener en cuenta que el respaldo para este tipo de suplementación es contextual, con menor certeza, y la frecuencia de uso no ha sido verificada por el fabricante.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel contiene cafeína, que puede ser utilizada como un apoyo nutricional opcional para mejorar el rendimiento. La evidencia sugiere que dosis menores de cafeína, administradas antes y durante el ejercicio de resistencia, pueden ser beneficiosas, a menudo en combinación con carbohidratos. Es crucial probar este producto en entrenamiento, ya que la respuesta a la cafeína es individual y las dosis de la evidencia son ergogénicas, no límites universales de seguridad.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, aportando proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y depende de la ingesta total diaria de proteínas, pudiendo ser cubierta también con alimentos. La evidencia se centra en el ingrediente y no en el producto específico, y su frecuencia de uso no ha sido verificada por el fabricante.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S09 · No tolera cafeína (MTB 3 h) (corpus current)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m22.933278285s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31342s"}]

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus current)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m18.462939914s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31338s"}]

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus current)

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
Please retry in 8h42m14.18925103s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31334s"}]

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
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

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

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m7.279179206s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31327s"}]

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus current)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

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

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h42m2.995641582s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31322s"}]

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
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈40–40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h41m51.221533474s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31311s"}]

### S03 · Ciclismo de 90 min (corpus proposed)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2 porción(es) de este producto en la sesión (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h41m46.736137438s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31306s"}]

### S04 · MTB de 3 h (corpus proposed)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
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
Please retry in 8h41m42.44299759s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31302s"}]

### S05 · Trail running de 4 h (corpus proposed)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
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
Please retry in 8h41m38.089206279s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31298s"}]

### S06 · Resistencia de baja intensidad (2 h) (corpus proposed)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h41m34.006961264s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31294s"}]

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
Please retry in 8h41m29.578304833s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31289s"}]

### S08 · Calor y sudoración alta (running 90 min) (corpus proposed)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2 porción(es) de este producto en la sesión (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): AIS Sports Supplement Framework: Electrolyte Replacement Supplements (Group A) (s. f.): AIS respalda la reposición de electrolitos en situaciones específicas: preejercicio en calor/hiperhidratación, durante pérdidas altas o prolongadas de sudor y postejercicio para rehidratación tras déficits moderados-grandes.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h41m25.252607294s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31285s"}]

### S09 · No tolera cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 8h41m20.981789094s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31280s"}]

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel de carbohidratos, con una formulación de maltodextrina y fructosa en proporción 1.0:0.8, está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que esta proporción específica puede optimizar la oxidación de carbohidratos exógenos en ciclistas (C1). Para eventos de larga duración como el tuyo, las recomendaciones generales indican un objetivo de hasta 90 g/h de carbohidratos, favoreciéndose el uso de múltiples carbohidratos transportables cuando se superan los 60 g/h (C2, C3). La ISSN recomienda entre 30-60 g/h para ejercicio intenso y pr…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está indicado como un apoyo nutricional opcional después del ejercicio para contribuir a la recuperación, aportando proteína. La evidencia general sobre el timing de la proteína sugiere que su ingesta, ya sea antes o después del ejercicio, puede apoyar la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la ingesta total diaria y la tolerancia individual (C7). Se recomienda una toma de 20-40 g de proteína por porción. Es importante notar que la evidencia se refiere al ingrediente (proteína) y no directamente a este producto específico, y su uso es opcional …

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
Please retry in 8h41m9.06077271s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31269s"}]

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
  - Explicación (llm): Este producto contiene cafeína, que puede ser beneficiosa para el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio, pueden ser ergogénicas, especialmente cuando se combinan con carbohidratos (C7). Es importante destacar que la evidencia se refiere a dosis estudiadas y la respuesta a la cafeína es individual, por lo que se recomienda probarla previamente en entrenamiento. Este producto se considera un apoyo nutricional opcional.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto está formulado para la recuperación post-ejercicio, aportando proteína. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica muscular (C8). Sin embargo, el momento óptimo de consumo es flexible y depende de la tolerancia individual y la ingesta proteica total diaria. Esta toma de proteína se considera un apoyo nutricional opcional, ya que la ingesta proteica total puede cubrirse también con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: el modelo no explicó esta recomendación

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus proposed)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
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
Please retry in 8h40m55.007436843s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31255s"}]

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus proposed)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).