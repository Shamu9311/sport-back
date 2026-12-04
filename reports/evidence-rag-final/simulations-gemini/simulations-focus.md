# Simulaciones destacadas (resultado completo)

Para cada escenario: corpus **propuesto** (v1.3 en memoria) y **actual** (BD). Se muestra la ejecución con Gemini cuando respondió; si no, la del respaldo, indicándolo.

## S01 · Ciclismo de 30 min — corpus ingerido

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":30,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: sin recomendaciones (no se llama a Gemini) · plan idéntico con el respaldo: sí.

**Sin recomendaciones.**

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S03 · Ciclismo de 90 min — corpus ingerido

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":90,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 2 porción(es) en la sesión (≈53 g/h en promedio)
- Instrucciones (servidor): 2 porción(es) de este producto en la sesión (aprox. una cada 45–45 min) (total 80 g, ≈53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–2 porciones · 80–80 g en total · 53–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 145:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (llm): Para la fase durante el ejercicio, este producto aporta carbohidratos como combustible basándose en directrices científicas para sesiones de resistencia, teniendo en cuenta que la evidencia disponible corresponde al ingrediente o formulación y no directamente al producto específico.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Como apoyo nutricional opcional para la fase después del ejercicio, este producto aporta proteína. Se recuerda que la evidencia respalda el ingrediente y que no se trata de una necesidad demostrada para ti, ya que depende de tu ingesta diaria total.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S04 · MTB de 3 h — corpus ingerido

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 503 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 2–3 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), incluido(s) en el total (total 120–160 g, ≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (total 120–160 g, ≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–3 porciones · 120–160 g en total · 40–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 146:supports, 152:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: P4: "ejercicio prolongado" se interpreta como > 150 min (límite AIS de ejercicio prolongado); el fabricante no fija una duración Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S05 · Trail running de 4 h — corpus ingerido

Sesión: {"sport_type":"trail","type":"cardio","durationMin":240,"intensity":"medio","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: up_to …–90 g/h
- Cantidad: hasta 8 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia)
- Instrucciones (servidor): hasta 8 porciones de este producto en la sesión según tu tolerancia, más BETA Fuel + Nootropics Gel (40 g), incluido(s) en el total (total ≤ 360 g, ≈ hasta 90 g/h; máximo orientativo, no una cantidad necesaria: la evidencia revisada no fija un mínimo para esta sesión); si no tomas BETA Fuel + Nootropics Gel: hasta 9 porción(es) de este producto (total ≤ 360 g, ≈ hasta 90 g/h); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: null–8 porciones · null–360 g en total · null–90 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 146:supports, 152:supports, 152:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (llm): Evidencia del ingrediente o la formulación, no del producto específico. Para eventos de resistencia prolongados, la literatura y guías oficiales respaldan el uso de carbohidratos mediante múltiples transportadores para favorecer la oxidación exógena.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 180–240 (ficha oficial); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: P4: "ejercicio prolongado" se interpreta como > 150 min (límite AIS de ejercicio prolongado); el fabricante no fija una duración Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento. El consenso describe protocolos de ingesta de cafeína durante el ejercicio de resistencia.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción. Una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia indica que la ingesta proteica post-ejercicio puede contribuir a la respuesta anabólica.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S07 · Entrenamiento de fuerza (75 min) — corpus ingerido

Sesión: {"sport_type":"fuerza","type":"fuerza","durationMin":75,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "ganar musculo", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): El REGO Rapid Recovery se presenta como un apoyo nutricional opcional para después de la sesión de fuerza. Cabe destacar que la evidencia disponible corresponde al ingrediente o formulación y no al producto específico [C1], y la frecuencia de uso no está verificada por el fabricante. La literatura indica que la proteína ingerida en torno al ejercicio puede contribuir a la respuesta anabólica [C1]. No obstante, esto depende fundamentalmente de la ingesta proteica diaria total y puede cubrirse también mediante alimentos habituales.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S09 · No tolera cafeína (MTB 3 h) — corpus ingerido

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "no", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (total 120–160 g, ≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 1004:supports, 1004:supports, 1005:supports, 1005:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (llm): El uso de este producto aporta carbohidratos durante la sesión de resistencia de alta intensidad y larga duración. Existe evidencia del ingrediente o la formulación, no del producto específico, que respalda el uso de mezclas de carbohidratos (como maltodextrina y fructosa) para optimizar la oxidación y el confort gastrointestinal. Además, las directrices oficiales recomiendan ingestas adaptadas a la duración del ejercicio prolongado y de ultra-resistencia.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para el aporte de proteína tras el ejercicio. Se basa en evidencia del ingrediente o la formulación, no del producto específico, que indica que la ingesta proteica en torno al entrenamiento contribuye a la respuesta anabólica y a la recuperación, siendo el timing flexible según las necesidades totales y la tolerancia individual.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S10 · Tolerancia baja a la cafeína (MTB 3 h) — corpus ingerido

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "bajo", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (total 120–160 g, ≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 1004:supports, 1004:supports, 1005:supports, 1005:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (llm): Para la fase durante, este producto aporta carbohidratos basados en formulaciones de múltiples transportadores (maltodextrina y fructosa). Cabe destacar que la evidencia disponible proviene de estudios sobre el ingrediente o la formulación, no del producto comercial específico. Los ensayos clínicos muestran que proporciones como la relación 0.8:1 de fructosa y maltodextrina logran mayores tasas de oxidación exógena de carbohidratos en comparación con otras proporciones en ciclistas. Asimismo, las directrices oficiales y revisiones para ejercicio de resistencia de alta intensidad y larga durac…

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción (opcional)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Para la fase despues, este producto actúa como un aporte proteico opcional de apoyo nutricional. Es importante señalar que la evidencia respalda el nutriente (proteína), no este producto comercial específico, y que la frecuencia de uso no está verificada por el fabricante, estableciéndose un máximo de una porción en esta sesión. Las guías de nutrición deportiva indican que la ingesta de proteína —tanto antes como después del ejercicio— contribuye a la respuesta anabólica y a la recuperación, con un timing flexible que se adapta a las necesidades y a la ingesta diaria total. Dado que no conoce…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) — corpus ingerido

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "vegano, libre de lactosa", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (total 120–160 g, ≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 1004:supports, 1004:supports, 1005:supports, 1005:supports, 156:context, 154:context, 377:usage_constraint
- Explicación (llm): Para esta sesión de ciclismo de montaña de larga duración e intensidad alta, se emplea el uso de carbohidratos durante el ejercicio. Cabe destacar que la evidencia disponible corresponde al ingrediente o la formulación, no al producto específico. Ensayos clínicos en ciclistas han demostrado que formulaciones con proporciones específicas de fructosa y maltodextrina favorecen la tasa de oxidación exógena de carbohidratos. Asimismo, las directrices oficiales de organizaciones como la ISSN y el AIS sugieren ingestas de carbohidratos adaptadas a la duración del ejercicio y la intensidad, recomenda…

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
