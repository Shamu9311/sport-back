# Simulaciones destacadas (resultado completo)

Para cada escenario: corpus **propuesto** (v1.3 en memoria) y **actual** (BD). Se muestra la ejecución con Gemini cuando respondió; si no, la del respaldo, indicándolo.

## S01 · Ciclismo de 30 min — corpus propuesto

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":30,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: sin recomendaciones (no se llama a Gemini) · plan idéntico con el respaldo: sí.

**Sin recomendaciones.**

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S01 · Ciclismo de 30 min — corpus actual

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":30,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S03 · Ciclismo de 90 min — corpus propuesto

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":90,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 2 porción(es) en la sesión (≈53 g/h en promedio)
- Instrucciones (servidor): 2 porción(es) de este producto en la sesión (aprox. una cada 45–45 min) (≈53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–2 porciones · 80–80 g en total · 53–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 145:supports, 141:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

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

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S03 · Ciclismo de 90 min — corpus actual

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":90,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 1 porción(es) en la sesión (≈53 g/h en promedio)
- Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 90–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 2 porción(es) de este producto (≈53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–1 porciones · 80–80 g en total · 53–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 145:supports, 141:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para ejercicio de resistencia de 1–2.5 h, AIS sitúa el objetivo de carbohidratos durante el ejercicio en 30–60 g/h.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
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

## S04 · MTB de 3 h — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 2–3 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–3 porciones · 120–160 g en total · 40–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 146:supports, 142:supports, 136:supports, 152:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, aportando una combinación de carbohidratos. La evidencia sugiere que para eventos de larga duración, como tu sesión de ciclismo de montaña de 180 minutos, se pueden consumir hasta 90 g/h de carbohidratos, especialmente si se utilizan múltiples fuentes de carbohidratos transportables. Para ejercicio intenso y prolongado, se recomienda una ingesta de aproximadamente 30-60 g/h. La formulación específica de este gel, con una proporción de fructosa y maltodextrina, ha demostrado una mayor tasa de oxidación de…

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 120–180 (ficha oficial); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: P4: "ejercicio prolongado" se interpreta como > 150 min (límite AIS de ejercicio prolongado); el fabricante no fija una duración Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este gel contiene cafeína, que puede ser utilizada como un apoyo nutricional opcional para mejorar el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis menores de cafeína, como las que se encuentran en este producto, administradas antes y durante el ejercicio, especialmente junto con carbohidratos, pueden ser beneficiosas. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.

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
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, aportando proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y puede depender de tu tolerancia y de la ingesta total de proteína diaria, la cual puede ser cubierta también con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S04 · MTB de 3 h — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 2–3 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (aprox. una cada 60–90 min), más BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); si no tomas BETA Fuel + Nootropics Gel: 3–4 porción(es) de este producto (≈40–53 g/h en promedio); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–3 porciones · 120–160 g en total · 40–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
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

## S05 · Trail running de 4 h — corpus propuesto

Sesión: {"sport_type":"trail","type":"cardio","durationMin":240,"intensity":"medio","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: up_to …–90 g/h
- Cantidad: hasta 8 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia)
- Instrucciones (servidor): hasta 8 porciones de este producto en la sesión según tu tolerancia, contando BETA Fuel + Nootropics Gel (40 g) (≈ hasta 90 g/h; máximo orientativo: la evidencia revisada no fija un mínimo para esta sesión); si no tomas BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto (≈ hasta 80 g/h); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: null–8 porciones · null–360 g en total · null–90 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 146:supports, 142:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); ventana orientativa: la última hora de la sesión, aprox. min 180–240 (ficha oficial); según la ficha oficial: máximo 1 porción al día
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

## S05 · Trail running de 4 h — corpus actual

Sesión: {"sport_type":"trail","type":"cardio","durationMin":240,"intensity":"medio","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: up_to …–90 g/h
- Cantidad: hasta 8 porciones en la sesión (≈ hasta 90 g/h; máximo orientativo, sin mínimo fijado por la evidencia)
- Instrucciones (servidor): hasta 8 porciones de este producto en la sesión según tu tolerancia, contando BETA Fuel + Nootropics Gel (40 g) (≈ hasta 90 g/h; máximo orientativo: la evidencia revisada no fija un mínimo para esta sesión); si no tomas BETA Fuel + Nootropics Gel: hasta 8 porción(es) de este producto (≈ hasta 80 g/h); son dos opciones, no se suman; según la ficha oficial: 1–3 geles por hora
- Plan discreto: null–8 porciones · null–360 g en total · null–90 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 146:supports, 142:supports, 152:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, ayudando a alcanzar los objetivos de ingesta de carbohidratos recomendados para eventos de más de 2.5 a 3 horas. La evidencia sugiere que hasta 90 g/h de carbohidratos pueden ser beneficiosos en estas duraciones, especialmente si se utilizan múltiples carbohidratos transportables. La formulación específica de este producto, con una proporción de fructosa y maltodextrina, ha demostrado en estudios ser eficaz para la oxidación de carbohidratos exógenos.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional que contiene cafeína. La evidencia indica que dosis de cafeína inferiores a 3 mg/kg, administradas antes o durante el ejercicio de resistencia, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamiento.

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
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, aportando proteína. La evidencia sugiere que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para la ingesta de proteína es flexible y debe considerar la ingesta total diaria de proteínas, pudiendo ser cubierta también con alimentos.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S07 · Entrenamiento de fuerza (75 min) — corpus propuesto

Sesión: {"sport_type":"fuerza","type":"fuerza","durationMin":75,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "ganar musculo", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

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

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio)

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | durante: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S07 · Entrenamiento de fuerza (75 min) — corpus actual

Sesión: {"sport_type":"fuerza","type":"fuerza","durationMin":75,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "ganar musculo", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 1 porción(es) en la sesión (≈32 g/h en promedio)
- Instrucciones (servidor): 1 porción(es) de este producto en la sesión (aprox. una cada 75–75 min) (≈32 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–1 porciones · 40–40 g en total · 32–32 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 145:supports, 141:supports, 136:supports, 144:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio. Las recomendaciones generales sugieren un consumo de 30-60 gramos de carbohidratos por hora para ejercicios de resistencia de 1 a 2.5 horas de duración, y hasta 90 gramos por hora para eventos más largos. Para ingestas superiores a 60 gramos por hora, se aconseja el uso de múltiples carbohidratos transportables, como la combinación de glucosa y fructosa, para optimizar la absorción y la tolerancia gastrointestinal. La evidencia indica que el consumo de carbohidratos antes, durante y después del ejercic…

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
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, enfocado en el aporte de proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica muscular. El momento óptimo para su consumo es flexible y debe considerar la tolerancia individual y la ingesta proteica total diaria. Se sugiere una cantidad de 20-40 gramos de proteína por toma.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio) | durante|caffeine: P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S09 · No tolera cafeína (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "no", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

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

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S09 · No tolera cafeína (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "no", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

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

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S10 · Tolerancia baja a la cafeína (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "bajo", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con múltiples carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la oxidación de carbohidratos exógenos en comparación con otras proporciones (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). Específicamente para ejercicio intenso y prolongado, se sugiere un objetivo de 30-…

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
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación, centrado en el aporte de proteína. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria (C7).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S10 · Tolerancia baja a la cafeína (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "bajo", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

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

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "vegano, libre de lactosa", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "vegano, libre de lactosa", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 3–4 porción(es) en la sesión (≈40–53 g/h en promedio)
- Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (aprox. una cada 45–60 min) (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
