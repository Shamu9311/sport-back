# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-12-02T02:05:32.124Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



- **current**: claims tal como están en la BD principal.

- **proposed**: cambios de contrato v1.3 de los manifiestos del repositorio aplicados en memoria (pendientes de revisión; no ingeridos).



### S01 · Ciclismo de 30 min (corpus current)

Qué se verifica: Ausencia de suplementación innecesaria. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m49.379709562s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21409s"}]

### S02 · Running de 60 min (corpus current)

Qué se verifica: Aplicabilidad según duración e intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 60–60 min) (≈40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión | durante|caffeine #5: su carbohidrato descuadraría el plan de combustible: con 40 g de carbohidrato de otros productos no queda una cantidad entera de porciones dentro del objetivo

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m44.60917105s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21404s"}]

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 90–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 2 porción(es) de este producto (≈53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m39.862885983s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21399s"}]

### S04 · MTB de 3 h (corpus current)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m34.891743819s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21394s"}]

### S05 · Trail running de 4 h (corpus current)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 8 porciones de este producto en la sesión según tu tolerancia, contando BETA Fuel + Nootropics Gel (40 g) (≈ hasta 90 g/h; máximo orientativo: la evidencia revisada no fija un mínimo para esta sesión); si no tomas BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto (≈ hasta 80 g/h); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, ayudando a alcanzar los objetivos de ingesta de carbohidratos recomendados para eventos de más de 2.5 a 3 horas. La evidencia sugiere que hasta 90 g/h de carbohidratos pueden ser beneficiosos en estas duraciones, especialmente si se utilizan múltiples carbohidratos transportables. La formulación específica de este producto, con una proporción de fructosa y maltodextrina, ha demostrado en estudios ser eficaz para la oxidación de carbohidratos exógenos.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto es un apoyo nutricional opcional que contiene cafeína. La evidencia indica que dosis de cafeína inferiores a 3 mg/kg, administradas antes o durante el ejercicio de resistencia, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamiento.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, aportando proteína. La evidencia sugiere que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para la ingesta de proteína es flexible y debe considerar la ingesta total diaria de proteínas, pudiendo ser cubierta también con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 40–60 min) (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | durante|caffeine: P3: la cafeína no se ofrece en sesiones de intensidad baja

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m23.053813189s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21383s"}]

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 75–75 min) (≈32 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio. Las recomendaciones generales sugieren un consumo de 30-60 gramos de carbohidratos por hora para ejercicios de resistencia de 1 a 2.5 horas de duración, y hasta 90 gramos por hora para eventos más largos. Para ingestas superiores a 60 gramos por hora, se aconseja el uso de múltiples carbohidratos transportables, como la combinación de glucosa y fructosa, para optimizar la absorción y la tolerancia gastrointestinal. La evidencia indica que el consumo de carbohidratos antes, durante y después del ejercic…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, enfocado en el aporte de proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica muscular. El momento óptimo para su consumo es flexible y debe considerar la tolerancia individual y la ingesta proteica total diaria. Se sugiere una cantidad de 20-40 gramos de proteína por toma.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio) | durante|caffeine: P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S08 · Calor y sudoración alta (running 90 min) (corpus current)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 90–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 2 porción(es) de este producto (≈53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): AIS Sports Supplement Framework: Electrolyte Replacement Supplements (Group A) (s. f.): AIS respalda la reposición de electrolitos en situaciones específicas: preejercicio en calor/hiperhidratación, durante pérdidas altas o prolongadas de sudor y postejercicio para rehidratación tras déficits moderados-grandes.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m11.284734169s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21371s"}]

### S09 · No tolera cafeína (MTB 3 h) (corpus current)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m6.347006572s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21366s"}]

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus current)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h56m1.540166044s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21361s"}]

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus current)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m57.008951696s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21357s"}]

### S12 · Gemini no disponible (MTB 3 h) (corpus current)

Qué se verifica: Mismos productos y planes que con Gemini. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: no ejecutado · respaldo: fallback · plan idéntico LLM vs respaldo: n/a

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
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
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m49.991206375s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21349s"}]

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus current)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m45.318113593s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21345s"}]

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
  - Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 60–60 min) (≈40 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m33.118237131s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21333s"}]

### S03 · Ciclismo de 90 min (corpus proposed)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (aprox. una cada 45–45 min) (≈53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m28.499665504s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21328s"}]

### S04 · MTB de 3 h (corpus proposed)

Qué se verifica: Plan repetible, cantidades totales y cafeína. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, aportando una combinación de carbohidratos. La evidencia sugiere que para eventos de larga duración, como tu sesión de ciclismo de montaña de 180 minutos, se pueden consumir hasta 90 g/h de carbohidratos, especialmente si se utilizan múltiples fuentes de carbohidratos transportables. Para ejercicio intenso y prolongado, se recomienda una ingesta de aproximadamente 30-60 g/h. La formulación específica de este gel, con una proporción de fructosa y maltodextrina, ha demostrado una mayor tasa de oxidación de…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este gel contiene cafeína, que puede ser utilizada como un apoyo nutricional opcional para mejorar el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis menores de cafeína, como las que se encuentran en este producto, administradas antes y durante el ejercicio, especialmente junto con carbohidratos, pueden ser beneficiosas. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, aportando proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y puede depender de tu tolerancia y de la ingesta total de proteína diaria, la cual puede ser cubierta también con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S05 · Trail running de 4 h (corpus proposed)

Qué se verifica: Aplicabilidad de la evidencia y tolerancia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: up_to …–90 g/h
  - Instrucciones (servidor): hasta 8 porciones de este producto en la sesión según tu tolerancia, contando BETA Fuel + Nootropics Gel (40 g) (≈ hasta 90 g/h; máximo orientativo: la evidencia revisada no fija un mínimo para esta sesión); si no tomas BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto (≈ hasta 80 g/h); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 180–240 (ficha oficial); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m16.564917091s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21316s"}]

### S06 · Resistencia de baja intensidad (2 h) (corpus proposed)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 40–60 min) (≈40–60 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m12.19495446s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21312s"}]

### S07 · Entrenamiento de fuerza (75 min) (corpus proposed)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m7.824463993s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21307s"}]

### S08 · Calor y sudoración alta (running 90 min) (corpus proposed)

Qué se verifica: Aplicabilidad contextual del sodio. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (aprox. una cada 45–45 min) (≈53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): AIS Sports Supplement Framework: Electrolyte Replacement Supplements (Group A) (s. f.): AIS respalda la reposición de electrolitos en situaciones específicas: preejercicio en calor/hiperhidratación, durante pérdidas altas o prolongadas de sudor y postejercicio para rehidratación tras déficits moderados-grandes.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h55m3.203660073s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"model":"gemini-2.5-flash-lite","location":"global"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21303s"}]

### S09 · No tolera cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Exclusión absoluta. Candidatos: 20 vectoriales + 18 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h54m58.527287928s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21298s"}]

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus proposed)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con múltiples carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la oxidación de carbohidratos exógenos en comparación con otras proporciones (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). Específicamente para ejercicio intenso y prolongado, se sugiere un objetivo de 30-…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, centrado en el aporte de proteína. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria (C7).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus proposed)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: fallback · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h54m46.751118594s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21286s"}]

### S12 · Gemini no disponible (MTB 3 h) (corpus proposed)

Qué se verifica: Mismos productos y planes que con Gemini. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: no ejecutado · respaldo: fallback · plan idéntico LLM vs respaldo: n/a

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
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
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Error de Gemini (se usaron explicaciones deterministas): [GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent: [429 Too Many Requests] You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 5h54m39.618571278s. [{"@type":"type.googleapis.com/google.rpc.Help","links":[{"description":"Learn more about Gemini API quotas","url":"https://aistudio.google.com/docs/rate-limits"}]},{"@type":"type.googleapis.com/google.rpc.QuotaFailure","violations":[{"description":"Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.","quotaMetric":"generativelanguage.googleapis.com/generate_content_free_tier_requests","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","quotaDimensions":{"location":"global","model":"gemini-2.5-flash-lite"},"quotaValue":"20"}]},{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"21279s"}]

### S14 · Gemini devuelve referencias inválidas (MTB 3 h) (corpus proposed)

Qué se verifica: Rechazo de la explicación sin perder la recomendación. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm_partial · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
  - Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto contiene cafeína, un ingrediente que puede ser beneficioso para el rendimiento en ejercicio de resistencia. Se han estudiado dosis menores de cafeína, como las inferiores a 3 mg/kg (aproximadamente 200 mg), administradas antes y durante el ejercicio, especialmente cuando se combinan con carbohidratos (C7). Es importante tener en cuenta que las dosis de cafeína estudiadas son dosis ergogénicas y la respuesta individual puede variar, por lo que se recomienda probarla previamente en entrenamiento. Este producto se considera un apoyo nutricional opcional.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional)
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto aporta proteína, la cual puede contribuir a la respuesta anabólica cuando se ingiere antes o después del ejercicio. El momento óptimo para la ingesta de proteína es flexible y puede depender de la tolerancia individual y la ingesta diaria total (C8). La evidencia prioriza la ingesta proteica diaria total, y esta toma puede ser cubierta también con alimentos. Se considera un apoyo nutricional opcional.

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