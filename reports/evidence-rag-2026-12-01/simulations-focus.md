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
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este gel de BETA Fuel + Nootropics está diseñado para ser consumido durante el ejercicio de resistencia. La cafeína, un ingrediente clave en este producto, ha demostrado tener un efecto positivo en el rendimiento. El consenso científico sugiere que dosis menores de cafeína, inferiores a 3 mg/kg (aproximadamente 200 mg), pueden ser beneficiosas cuando se administran antes y durante el ejercicio de resistencia, especialmente si se combinan con carbohidratos. Es importante tener en cuenta que este producto se considera un apoyo nutricional opcional, y la evidencia presentada se basa en el ingred…

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S03 · Ciclismo de 90 min — corpus propuesto

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":90,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2 porción(es) de este producto en la sesión (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–2 porciones · 80–80 g en total · 53–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 145:supports, 141:supports, 136:supports, 144:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia, con el fin de proporcionar combustible. La evidencia de apoyo indica que para ejercicios de resistencia de 1 a 2.5 horas, se recomiendan entre 30 y 60 gramos de carbohidratos por hora (C1, C2). Para ejercicio intenso y prolongado de más de 60 minutos, la recomendación se mantiene en aproximadamente 30-60 g/h (C3). El Instituto Australiano del Deporte (AIS) también considera las bebidas deportivas, que a menudo contienen carbohidratos, útiles durante el ejercicio para cubrir necesidades de combustib…

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, centrado en el aporte de proteína. La evidencia sugiere que la proteína consumida antes o después del ejercicio puede favorecer la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la ingesta total diaria (C7). Es importante destacar que la evidencia se basa en el ingrediente o la formulación, no directamente en este producto específico (Avisos Obligatorios). Además, esta toma de proteína puede ser cubierta también a través de la alimentación habitual, y no se conoce tu ingesta diaria tot…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S03 · Ciclismo de 90 min — corpus actual

Sesión: {"sport_type":"ciclismo de ruta","type":"cardio","durationMin":90,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈53–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–1 porciones · 80–80 g en total · 53–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 145:supports, 141:supports, 136:supports, 144:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel aporta carbohidratos como combustible principal para tu ejercicio de resistencia. Las recomendaciones generales sugieren un consumo de 30 a 60 gramos de carbohidratos por hora para actividades de entre 1 y 2.5 horas de duración, lo cual puede ser útil para mantener el rendimiento. La evidencia también indica que el consumo de carbohidratos durante el ejercicio, ya sea en forma de bebida, gel o masticable, puede ser beneficioso.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este producto contiene cafeína, que puede ser utilizada como un apoyo nutricional opcional para mejorar el rendimiento. La evidencia sugiere que dosis de cafeína inferiores a 3 mg por kilogramo de peso corporal, administradas antes o durante el ejercicio de resistencia, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamientos.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto está diseñado para la recuperación post-ejercicio y aporta proteína. La ingesta de proteína después del ejercicio puede contribuir a la recuperación muscular. La evidencia sugiere que el momento óptimo para la ingesta de proteína es flexible y puede ser cubierto tanto con suplementos como con alimentos, priorizando la ingesta proteica diaria total. Se recomienda una sola toma de proteína por sesión.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S04 · MTB de 3 h — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–3 porciones · 120–160 g en total · 40–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 0.8:1 pueden optimizar la oxidación de carbohidratos exógenos (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Aunque diferentes formatos de consumo (bebida, gel, chew) pueden ofrece…

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: P4: "ejercicio prolongado" se interpreta como > 150 min (límite AIS de ejercicio prolongado); el fabricante no fija una duración Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este producto contiene cafeína, que puede ser beneficiosa para el rendimiento en ejercicios de resistencia. Se han estudiado dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio, especialmente cuando se combinan con carbohidratos (C7). Es importante tener en cuenta que la respuesta a la cafeína es individual y se recomienda probarla previamente en entrenamiento.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto está formulado para la recuperación post-ejercicio, aportando proteína. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la recuperación muscular, siendo el momento óptimo flexible y dependiente de la ingesta total diaria (C8).

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S04 · MTB de 3 h — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 2–3 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 2–3 porciones · 120–160 g en total · 40–53 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, utilizando una combinación de carbohidratos. La evidencia sugiere que las formulaciones con múltiples carbohidratos transportables, como la maltodextrina y la fructosa en una proporción específica, pueden mejorar la oxidación de carbohidratos exógenos y la tolerancia gastrointestinal en comparación con otras proporciones [C1]. Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, favoreciéndose el uso de múltiples carbohidratos transportables cuando se superan …

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este producto contiene cafeína, que puede ser utilizada como apoyo nutricional opcional para mejorar el rendimiento en ejercicios de resistencia. La evidencia sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes y durante el ejercicio, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos [C7]. Es importante tener en cuenta que la evidencia sobre ingredientes o formulaciones no es evidencia directa del producto específico, y las dosis estudiadas son ergogénicas, no límites universales de seguridad. La respuesta a la cafeína es individual, por lo que se …

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto está formulado para el aporte de proteína después del ejercicio, lo cual puede contribuir a la recuperación muscular. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la respuesta anabólica, y que el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria [C8]. Se trata de un apoyo nutricional opcional, ya que la ingesta proteica total diaria es prioritaria y puede ser cubierta con alimentos [Avisos P3].

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S05 · Trail running de 4 h — corpus propuesto

Sesión: {"sport_type":"trail","type":"cardio","durationMin":240,"intensity":"medio","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: up_to …–90 g/h
- Cantidad: hasta 2.2 porciones/h (≈ hasta 88 g/h de carbohidrato; máximo orientativo)
- Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–8 porciones · 80–360 g en total · 20–90 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 146:supports, 142:supports, 152:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, alineándose con las recomendaciones de hasta 90 g/h de carbohidratos para eventos de más de 2.5-3 horas. La combinación de carbohidratos en la formulación puede favorecer la oxidación y tolerancia gastrointestinal.

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día; en las fases finales de la sesión, según la ficha oficial
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: P4: "ejercicio prolongado" se interpreta como > 150 min (límite AIS de ejercicio prolongado); el fabricante no fija una duración Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este gel opcional contiene cafeína, que puede ser beneficiosa para el rendimiento en ejercicios de resistencia. Las dosis de cafeína de hasta 3 mg/kg, administradas antes o durante el ejercicio, especialmente junto con carbohidratos, han mostrado efectos ergogénicos positivos. Es importante probar la tolerancia individual antes de su uso en competición.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto opcional aporta proteína, que puede contribuir a la recuperación muscular. La ingesta de proteína, ya sea antes o después del ejercicio, puede apoyar la respuesta anabólica. La cantidad y el momento óptimo pueden ser flexibles y complementarse con la dieta general.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S05 · Trail running de 4 h — corpus actual

Sesión: {"sport_type":"trail","type":"cardio","durationMin":240,"intensity":"medio","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: up_to …–90 g/h
- Cantidad: hasta 2.2 porciones/h (≈ hasta 88 g/h de carbohidrato; máximo orientativo)
- Instrucciones (servidor): hasta 2,2 porciones por hora (promedio; máximo orientativo); en total 1–8 porción(es) de este producto en la sesión, además de BETA Fuel + Nootropics Gel (40 g), que cuenta(n) dentro del mismo objetivo (≈20–90 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–8 porciones · 80–360 g en total · 20–90 g/h · complementos: BETA Fuel + Nootropics Gel 40 g
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 146:supports, 142:supports, 152:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia prolongado, alineándose con las recomendaciones de hasta 90 g/h de carbohidratos para eventos de más de 2.5-3 horas. La evidencia sugiere que el uso de múltiples carbohidratos transportables, como los presentes en esta formulación, puede favorecer la absorción y oxidación de carbohidratos cuando se buscan ingestas superiores a 60 g/h. Aunque la evidencia de la formulación específica (maltodextrina y fructosa) muestra una mayor tasa de oxidación de carbohidratos exógenos en estudios de laboratorio, es impo…

### durante · caffeine — #5 BETA Fuel + Nootropics Gel
- Cadencia: cadence_verified · apoyo opcional
- Objetivo: derived 2–3 mg/kg
- Cantidad: 1 porción (200 mg ≈ 2.86 mg/kg)
- Instrucciones (servidor): 1 porción; sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); según la ficha oficial: máximo 1 porción al día
- Cafeína de todas las porciones: 200–200 mg (2.86–2.86 mg/kg)
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
- Criterios del sistema: Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti. Las dosis de cafeína de la evidencia son dosis ergogénicas estudiadas, no límites universales de seguridad: la respuesta es individual. Pruébala antes en entrenamiento.
- Evidencia: 128:supports, 441:dose_reference, 382:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional que contiene cafeína, utilizada para mejorar el rendimiento en ejercicios de resistencia. La evidencia de apoyo sugiere que dosis de cafeína inferiores a 3 mg/kg, administradas antes o durante el ejercicio, pueden ser beneficiosas, especialmente cuando se combinan con carbohidratos. Es crucial tener en cuenta que la respuesta a la cafeína es individual y las dosis estudiadas son ergogénicas, no límites universales de seguridad, por lo que se recomienda probarla previamente en entrenamientos.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, aportando proteína. La evidencia indica que la ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica, y que el momento óptimo de consumo es flexible y depende de la ingesta total diaria de proteínas, la cual puede ser cubierta también a través de alimentos. La recomendación de una toma proteica por sesión, preferentemente después del ejercicio, se alinea con la evidencia general sobre la proteína y el ejercicio.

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
- Instrucciones (servidor): 1 porción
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
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 1 porción(es) de este producto en la sesión (≈32–32 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 1–1 porciones · 40–40 g en total · 32–32 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico.
- Evidencia: 145:supports, 141:supports, 136:supports, 144:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio, proporcionando combustible para mantener el rendimiento. Las guías de dosificación sugieren entre 30 y 60 gramos de carbohidratos por hora para esfuerzos de resistencia de 1 a 2.5 horas, y hasta 90 gramos por hora para eventos más largos. Para ingestas superiores a 60 gramos por hora, se recomienda el uso de múltiples carbohidratos transportables, como la combinación de glucosa y fructosa, para optimizar la absorción y la tolerancia gastrointestinal. Aunque la evidencia de estudios comparativos indica que diferen…

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional después del ejercicio, diseñado para aportar proteína. La ingesta de proteína, ya sea antes o después del ejercicio, puede contribuir a la respuesta anabólica. El momento óptimo para su consumo es flexible y debe considerar la ingesta proteica diaria total y la tolerancia individual. Es importante tener en cuenta que esta toma de proteína puede ser cubierta también a través de la alimentación habitual.

Decisiones de huecos: antes|protein_support: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio) | durante|caffeine: P3: la cafeína solo se ofrece con objetivo de rendimiento o resistencia

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: como máximo una toma proteica por sesión (se prefiere después del ejercicio). | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S09 · No tolera cafeína (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "no", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia prolongado. La evidencia sugiere que las formulaciones que combinan diferentes carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la oxidación de carbohidratos exógenos en ciclistas (C1). Para eventos de ultra-resistencia de más de 2.5 a 3 horas, se recomiendan ingestas de hasta 90 g/h de carbohidratos, favoreciéndose el uso de múltiples carbohidratos transportables (C2, C3). La ISSN recomienda aproximadamente 30-60 g de carbohidratos por hora para ejercici…

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación después del ejercicio. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la tolerancia individual y la ingesta total diaria (C7). Se sugiere una toma de proteína de aproximadamente 20-40 g.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S09 · No tolera cafeína (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "no", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 136:supports, 146:supports, 142:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia, aportando carbohidratos. La evidencia sugiere que una combinación de maltodextrina y fructosa, como la presente en este producto, puede optimizar la oxidación de carbohidratos exógenos, especialmente en eventos de larga duración. Se recomienda una ingesta de 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado, pudiendo aumentar hasta 90 g/h en eventos de ultra-resistencia si se toleran y practican, favoreciéndose el uso de múltiples carbohidratos transportables.

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto se presenta como un apoyo nutricional opcional después del ejercicio para el aporte de proteína. La proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, siendo el momento óptimo flexible y dependiente de la tolerancia individual y la ingesta proteica diaria total. Esta toma puede cubrirse también con alimentos.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S10 · Tolerancia baja a la cafeína (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "bajo", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 1:0.8 pueden mejorar la oxidación de carbohidratos exógenos en comparación con otras proporciones (C1). Para eventos de larga duración, como el tuyo, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Es importante destacar …

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación después del ejercicio. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica total diaria (C7). Los avisos obligatorios señalan que la evidencia se basa en el ingrediente o la formulación, no en el producto específico, y que la frecuencia de uso no ha sido verificada por el fabricante, recomendándose un máximo de una porción. Además, se indica que esta toma de proteína…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S10 · Tolerancia baja a la cafeína (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "bajo", dieta "no", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel está diseñado para proporcionar combustible durante el ejercicio de resistencia. La evidencia sugiere que las formulaciones con múltiples carbohidratos, como la maltodextrina y la fructosa en una proporción de 0.8:1, pueden mejorar la tasa de oxidación de carbohidratos exógenos en ciclistas (C1). Para eventos de resistencia prolongada, se recomiendan ingestas de carbohidratos de hasta 90 g/h, especialmente si se utilizan múltiples carbohidratos transportables (C2, C3). La ISSN recomienda entre 30-60 g de carbohidratos por hora para ejercicio intenso y prolongado (C4). Es importante d…

### despues · protein_support — #11 REGO Rapid Recovery
- Cadencia: cadence_unverified · apoyo opcional
- Objetivo: derived 20–40 g
- Cantidad: 1 porción (20 g)
- Instrucciones (servidor): 1 porción
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
- Criterios del sistema: P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutricional opcional: no conocemos tu alimentación diaria, así que no es una necesidad demostrada para ti.
- Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
- Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
- Evidencia: 135:supports, 134:dose_reference, 365:usage_constraint
- Explicación (llm): Este producto es un apoyo nutricional opcional para la recuperación post-ejercicio, enfocado en el aporte de proteína. La evidencia indica que la proteína consumida antes o después del ejercicio puede contribuir a la respuesta anabólica, y el momento óptimo es flexible, dependiendo de la tolerancia individual y la ingesta proteica diaria total (C7). Es importante notar que la evidencia del ingrediente no es evidencia directa del producto específico y que esta toma de proteína puede ser cubierta también con alimentos (avisos_obligatorios).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) — corpus propuesto

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "vegano, libre de lactosa", objetivo "resistencia", 70 kg.
Ejecución: respaldo determinista — HTTP 429 · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 146:supports, 152:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (fallback): AIS Sports Supplement Framework: Sports Drinks (Group A) (s. f.): Para eventos de ultra-resistencia de duración >2.5–3 h, AIS indica objetivos de carbohidratos de hasta 90 g/h; las ingestas altas se favorecen con múltiples carbohidratos transportables.

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

## S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) — corpus actual

Sesión: {"sport_type":"ciclismo de montaña","type":"cardio","durationMin":180,"intensity":"alto","weather":"moderado"} · Perfil: tolerancia cafeína "medio", dieta "vegano, libre de lactosa", objetivo "resistencia", 70 kg.
Ejecución: Gemini real · plan idéntico con el respaldo: sí.

### durante · fueling — #25 BETA Fuel 40g Gel Orange
- Cadencia: cadence_verified
- Objetivo: range 30–60 g/h (máximo orientativo 90)
- Cantidad: 0.8–1.5 porciones/h (≈32–60 g/h de carbohidrato)
- Instrucciones (servidor): 0,8–1,5 porciones por hora (promedio); en total 3–4 porción(es) de este producto en la sesión (≈40–53 g/h en promedio); según la ficha oficial: 1–3 geles por hora
- Plan discreto: 3–4 porciones · 120–160 g en total · 40–53 g/h
- Avisos obligatorios: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado.
- Evidencia: 152:supports, 152:supports, 146:supports, 142:supports, 136:supports, 154:context, 156:context, 377:usage_constraint
- Explicación (llm): Este gel de carbohidratos está diseñado para ser consumido durante el ejercicio de resistencia, proporcionando combustible para mantener el rendimiento. La evidencia sugiere que las formulaciones con una proporción de maltodextrina y fructosa de 0.8:1 pueden optimizar la oxidación de carbohidratos exógenos (C1). Para eventos de larga duración, como el tuyo, se pueden considerar ingestas de hasta 90 g/h de carbohidratos, especialmente si se utilizan múltiples fuentes de carbohidratos transportables (C2, C3). La recomendación general para ejercicio intenso y prolongado es de 30-60 g/h (C4). Es …

Fases sin recomendación: antes: Sin evidencia aplicable: rol funcional no compatible. | despues: Sin evidencia aplicable: rol funcional no compatible. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).
