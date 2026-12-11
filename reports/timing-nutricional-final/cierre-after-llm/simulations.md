# Simulaciones Evidence RAG con el catálogo real



Generado: 2026-12-11T21:35:56.091Z. Perfiles y sesiones sintéticos (no son pruebas con deportistas reales). Sin persistir en la BD.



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
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | durante: P6: para sesiones de 45–75 min de alta intensidad sostenida, AIS orienta a pequeñas cantidades de carbohidrato o enjuague bucal; no hay respaldo cuantitativo independiente para recomendar una porción completa de un producto. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: cantidad no respaldada por el plan del servidor ("presenta un apoyo opcional como obligatorio")

### S03 · Ciclismo de 90 min (corpus current)

Qué se verifica: Carbohidratos y cadencia. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2 porción(es) de este producto en la sesión (total 80 g, ≈53 g/h en promedio); cuándo: 2 tomas, aprox. en los min 25 y 70; una cada 45 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): Este producto actúa como combustible a base de carbohidratos para sesiones de resistencia. Evidencia del ingrediente o la formulación, no del producto específico: las directrices científicas respaldan un aporte de carbohidratos durante el ejercicio de resistencia para mantener el rendimiento. Como contexto, estudios en formulaciones similares de maltodextrina y fructosa muestran que las tasas de oxidación y la capacidad de ejercicio son comparables entre diferentes formatos de consumo (como bebidas o geles) con ingestas elevadas.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto ofrece un aporte proteico orientado a la recuperación. Evidencia del ingrediente o la formulación, no del producto específico: la ingesta de proteína en torno al ejercicio puede contribuir a la respuesta anabólica, aunque el timing es flexible y depende de la tolerancia individual y de cubrir los requerimientos diarios totales. Frecuencia no verificada por el fabricante: máximo 1 porción. P1: una sola toma proteica por sesión, preferentemente después del ejercicio. La evidencia prioriza la ingesta proteica diaria total; esta toma puede cubrirse también con alimentos. Apoyo nutri…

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
  - Explicación (llm): Este producto aporta carbohidratos formulados con múltiples transportadores para su utilización durante la actividad de resistencia. La evidencia del ingrediente o la formulación, no del producto específico, respalda el uso de mezclas de carbohidratos en eventos prolongados de alta intensidad, donde se han evaluado ingestas orientativas de hasta 90 g/h y recomendaciones generales de 30 a 60 g/h. Asimismo, estudios específicos de formulaciones con proporciones similares de maltodextrina y fructosa han mostrado tasas de oxidación exógena favorables en ciclistas de resistencia. Cabe destacar que…
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional que aporta cafeína para su consumo durante el ejercicio. La evidencia disponible sobre el ingrediente y su coingestión con carbohidratos en contextos de resistencia procede de declaraciones de consenso que contemplan dosis moderadas y menores administradas durante la actividad. Se trata de un respaldo de carácter contextual, menor e incierto, y la evidencia obtenida es sobre el compuesto, no sobre el producto específico. Su utilización es totalmente opcional, ya que no se conoce tu ingesta global previa, y la respuesta a la cafeína …
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se ofrece como un apoyo nutricional opcional para el aporte de proteína dirigido a la fase posterior a la sesión. La evidencia procede de guías y posicionamientos sobre el nutriente y su papel en la respuesta anabólica, indicando que la ingesta proteica puede realizarse de forma flexible en relación con el entrenamiento, priorizando siempre la cobertura total de los requerimientos diarios, los cuales también pueden satisfacerse mediante alimentos convencionales. Cabe señalar que la evidencia disponible se refiere al nutriente y no constituye una validación directa de este produc…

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
  - Explicación (llm): Aporte de carbohidratos durante el ejercicio de resistencia de larga duración. La evidencia del ingrediente (no una prueba directa del producto específico) indica que en eventos prolongados de más de 2.5 a 3 horas, las guías oficiales y revisiones respaldan el uso de carbohidratos mediante múltiples transportadores (como la mezcla de maltodextrina y fructosa) para favorecer la oxidación exógena y la tolerancia gastrointestinal. Como contexto, estudios en formatos de consumo muestran que las tasas de oxidación son comparables entre geles, bebidas y otros formatos.
- **durante · caffeine** — #5 BETA Fuel + Nootropics Gel · cadence_verified · opcional
  - Objetivo: derived 2–3 mg/kg
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 180–240 de la sesión; si eliges esta opción, aprox. en el min 210 (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: cantidad no respaldada por el plan del servidor ("presenta un apoyo opcional como obligatorio") | timing: instrucción temporal no fijada por el servidor: ventana anabólica obligatoria

### S06 · Resistencia de baja intensidad (2 h) (corpus current)

Qué se verifica: Diferenciación respecto a alta intensidad. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h
  - Instrucciones (servidor): 2–3 porción(es) de este producto en la sesión (total 80–120 g, ≈40–60 g/h en promedio); cuándo: 2 tomas, aprox. en los min 30 y 90; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico.
  - Explicación (llm): El producto se emplea como combustible (carbohidrato) durante la sesión. Constituye una fuente de hidratos de carbono basada en la evidencia de guías oficiales e investigaciones sobre la ingesta durante el ejercicio de resistencia. Cabe destacar que la evidencia disponible respalda el ingrediente y la formulación, no el producto específico de forma directa. Asimismo, estudios específicos sobre la formulación indican que las tasas de oxidación y la capacidad de ejercicio son comparables entre distintos formatos de consumo (como bebidas, geles o masticables), por lo que estas comparaciones de f…

Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S07 · Entrenamiento de fuerza (75 min) (corpus current)

Qué se verifica: Diferenciación de objetivos proteicos. Candidatos: 20 vectoriales + 24 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): REGO Rapid Recovery se plantea como un apoyo nutricional opcional para el aporte de proteína, ya que no conocemos tu alimentación diaria y no representa una necesidad demostrada para ti. La evidencia disponible corresponde al ingrediente o la formulación y no al producto específico (S1). Según la literatura, la proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica, mostrando que el timing es flexible y depende de la tolerancia y de la ingesta total diaria (S1). Además, recuerda que la frecuencia no está verificada por el fabricante (máximo 1 porción) y que …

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
  - Explicación (llm): Este producto aporta carbohidratos como combustible durante la sesión de resistencia. La evidencia demuestra que la ingesta de carbohidratos ayuda a sostener el rendimiento en ejercicios de resistencia de duración intermedia. Ten en cuenta que la evidencia disponible respalda la eficacia del ingrediente o la formulación, no de este producto comercial específico. Asimismo, los estudios comparativos entre formatos de consumo muestran tasas de oxidación similares, lo que contextualiza el uso del gel sin cuestionar la eficacia del nutriente.
- **durante · hydration** — #36 HYDRO Tablet Berry · cadence_unverified
  - Objetivo: derived 500–700 mg/L
  - Instrucciones (servidor): 1 porción; cuándo: bébela a sorbos entre el min 5–80 (momentos orientativos, criterio del sistema P5)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto contribuye a la hidratación y al aporte de sodio. La evidencia respalda la reposición de electrolitos especialmente en situaciones de sudoración elevada o calor. Recuerda que se trata de evidencia sobre el ingrediente y que este respaldo es de carácter contextual, menor e incierto, además de contar con una frecuencia no verificada por el fabricante.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto proporciona un aporte proteico orientado a la recuperación tras el ejercicio. La evidencia indica que la proteína ingerida después de la actividad contribuye a la respuesta anabólica, aunque la prioridad principal es la ingesta diaria total. Se trata de un apoyo nutricional opcional cuya frecuencia no está totalmente verificada por el fabricante y cuya evidencia procede de los nutrientes generales y no de este producto específico.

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
  - Explicación (llm): Este producto aporta carbohidratos durante el ejercicio de resistencia de larga duración para favorecer la oxidación exógena de sustratos y mantener el rendimiento. La evidencia del ingrediente o la formulación, no del producto específico, muestra que las combinaciones de múltiples carbohidratos transportables permiten alcanzar ingestas elevadas en sesiones prolongadas. Ensayos clínicos en ciclistas de resistencia con ejercicio de larga duración indican que proporciones específicas de fructosa y maltodextrina optimizan la tasa de oxidación frente a otras mezclas. Asimismo, guías de organizaci…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto actúa como apoyo nutricional opcional para contribuir al aporte proteico tras finalizar la sesión. Se trata de una evidencia del ingrediente o la formulación, no del producto específico, y de una frecuencia no verificada por el fabricante. La ingesta de proteína después del esfuerzo puede apoyar la respuesta anabólica, siendo el timing flexible y dependiente tanto de la tolerancia individual como de la ingesta total diaria. Al no conocerse los hábitos alimentarios cotidianos, este recurso se presenta como una alternativa opcional y no como una necesidad demostrada, recordando ad…

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S10 · Tolerancia baja a la cafeína (MTB 3 h) (corpus current)

Qué se verifica: Política conservadora documentada. Candidatos: 20 vectoriales + 17 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Alternativa #17 BETA FUEL 80 Dual Source Energy Drink: alcanza menos del objetivo con la cadencia oficial
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (llm): Este producto actúa como fuente de combustible (carbohidrato) durante la sesión de resistencia de alta intensidad. La evidencia de apoyo muestra que las formulaciones basadas en múltiples transportadores como la maltodextrina y la fructosa optimizan las tasas de oxidación exógena de carbohidratos en comparación con otras proporciones evaluadas en ciclistas. Asimismo, las directrices oficiales respaldan el aporte de carbohidratos durante el ejercicio prolongado para mantener el rendimiento y sugieren que las mezclas de carbohidratos transportables permiten alcanzar mayores ingestas horarias en…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional para aportar proteína tras el ejercicio. La evidencia indica que la ingesta proteica post-entrenamiento contribuye a la respuesta anabólica y a la recuperación, con flexibilidad en el momento de consumo según las necesidades y la tolerancia personal. Ten en cuenta que esta evidencia corresponde al nutriente general y no a la eficacia exclusiva del producto, y al tratarse de un recurso opcional, su inclusión depende de tu alimentación diaria global.

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

### S11 · Restricciones dietéticas: vegano + sin lactosa (MTB 3 h) (corpus current)

Qué se verifica: Cumplimiento en todos los recuperadores. Candidatos: 20 vectoriales + 5 estructurales.
Modo con Gemini: llm · respaldo: fallback · plan idéntico LLM vs respaldo: sí

- **durante · fueling** — #25 BETA Fuel 40g Gel Orange · cadence_verified
  - Objetivo: range 30–60 g/h (máx. orientativo 90)
  - Instrucciones (servidor): 3–4 porción(es) de este producto en la sesión (total 120–160 g, ≈40–53 g/h en promedio); cuándo: 3 tomas, aprox. en los min 30, 90 y 150; una cada 60 min (momentos orientativos, criterio del sistema P5); según la ficha oficial: 1–3 geles por hora
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Máximo orientativo de la evidencia (hasta 90 g/h con formulación de varios carbohidratos), no un objetivo obligatorio: solo si lo toleras y lo has practicado. Objetivo contextual para competición (60–70 g/h, revisión narrativa de nivel C): no obligatorio. La app no distingue entrenamiento de competición y usa la intensidad alta como aproximación.
  - Explicación (llm): Este producto aporta soporte como combustible de carbohidratos durante la sesión. Cabe destacar que la evidencia disponible corresponde al ingrediente o formulación y no al producto comercial específico. Los estudios indican que en ensayos de resistencia con ciclistas, las proporciones de fructosa y maltodextrina favorecen la tasa de oxidación exógena de carbohidratos. Asimismo, las guías oficiales sugieren rangos orientativos de carbohidratos por hora para sesiones prolongadas de alta intensidad, recomendando mezclas de múltiples transportadores para ingestas elevadas. Respecto a los formato…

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
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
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
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (llm): Este producto se presenta como un apoyo nutricional opcional y aporta cafeína. Se debe tener en cuenta que la evidencia disponible respalda al ingrediente y a la formulación, pero no constituye una prueba directa del producto comercial. Su respaldo es de carácter contextual, menor e incierto, ya que la literatura sobre su uso combinado con carbohidratos en actividades de resistencia contempla pautas con dosis moderadas o bajas administradas durante el esfuerzo. Al tratarse de un recurso opcional y dado que la respuesta a la cafeína es completamente individual, no representa una necesidad demo…
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (fallback): International Society of Sports Nutrition Position Stand: protein and exercise (2017): La proteína ingerida antes o después del ejercicio puede contribuir a la respuesta anabólica; el timing óptimo es flexible y depende de tolerancia y de la ingesta total diaria.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: el modelo no explicó esta recomendación | cantidad no respaldada por el plan del servidor ("presenta un apoyo opcional como obligatorio")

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
  - Instrucciones (servidor): 1 porción (opcional); si lo tomas, sustituye 1 porción(es) de BETA Fuel 40g Gel Orange (sus 40 g de carbohidrato cuentan en ese objetivo); cuándo: ventana de la ficha oficial: min 120–180 de la sesión; si eliges esta opción, el minuto orientativo depende de la estrategia: aprox. min 150 con el plan mínimo o min 160 con el plan de mayor ingesta (criterio del sistema P5); según la ficha oficial: máximo 1 porción al día
  - Cafeína del producto: 200–200 mg (2.86–2.86 mg/kg)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Respaldo contextual: menor e incierto.
  - Explicación (fallback): IOC consensus statement: dietary supplements and the high-performance athlete (2018): El consenso también describe dosis menores de cafeína (<3 mg/kg, alrededor de 200 mg) administradas antes y durante ejercicio de resistencia, habitualmente junto con carbohidratos.
- **despues · protein_support** — #11 REGO Rapid Recovery · cadence_unverified · opcional
  - Objetivo: derived 20–40 g
  - Instrucciones (servidor): 1 porción (opcional); cuándo: después de terminar, dentro de ~30 min según la ficha oficial
  - Alternativa #12 REGO Rapid Recovery+: evidencia y plan equivalentes (desempate estable)
  - Alternativa #13 SiS Protein Bars: evidencia y plan equivalentes (desempate estable)
  - Avisos: Evidencia del ingrediente o la formulación, no del producto específico. Frecuencia no verificada por el fabricante: máximo 1 porción.
  - Explicación (llm): Apoyo nutricional opcional orientado al aporte de proteína. La literatura respalda que la ingesta proteica contribuye a la respuesta anabólica y que el momento de consumo puede ser flexible según las necesidades globales y la tolerancia. La evidencia recopilada se refiere al nutriente de forma general y no a este producto comercial específico. Al tratarse de un recurso opcional, su inclusión no constituye una necesidad demostrada para ti.

Cafeína total de la sesión: 200–200 mg (2.86–2.86 mg/kg).

Decisiones de huecos: antes|protein_support: P1: proteína no ofrecida en la fase "antes" para esta sesión

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: proteína no ofrecida en la fase "antes" para esta sesión. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).

Explicaciones de Gemini rechazadas: claim inexistente (C999) | cantidad no respaldada por el plan del servidor ("presenta un apoyo opcional como obligatorio")

### S15 · Ausencia de evidencia aplicable (natación 20 min, baja) (corpus current)

Qué se verifica: Cero recomendaciones. Candidatos: 20 vectoriales + 25 estructurales.
Modo con Gemini: none · respaldo: none · plan idéntico LLM vs respaldo: sí

**Sin recomendaciones.**


Decisiones de huecos: antes|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína | despues|protein_support: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína

Fases sin recomendación: antes: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | durante: Sin evidencia aplicable: rol funcional no compatible. | despues: Había opciones con evidencia, pero no se recomiendan: P1: sesión corta (< 60 min) o ligera sin objetivo muscular: no se ofrece proteína. | diario: Ningún claim revisado justifica un uso diario para los productos candidatos (no se infiere de la categoría).