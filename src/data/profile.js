// Primer valor en español, segundo en inglés.
export const email='jhonsegura2506@gmail.com'
export const linkedin='https://www.linkedin.com/in/jhon-alexander-segura-dorado-a19b47185/'
export const github='https://github.com/jhonsegura75Dorado'
export const cases=[
{
  name:['Pagos por hora','Hourly payments'], metric:['6 %','6%'], unit:['WAPE en pagos aprobados','WAPE for approved payments'],
  title:['¿Cuántos pagos esperar cada hora?','How many payments should we expect each hour?'],
  text:['Para distinguir una caída inusual de una hora de baja demanda, entrené modelos con más de 50 millones de registros históricos. Estimé por separado las transacciones aprobadas, rechazadas y reversadas.','To distinguish unusual drops from quiet periods, I trained models on over 50 million historical records. I forecast approved, declined and reversed transactions separately.'],
  result:['El error ponderado fue del 6 % en aprobadas y del 9,17 % en reversos. Comparar el volumen observado con el previsto ayuda a decidir qué horas investigar.','Weighted error was 6% for approvals and 9.17% for reversals. Comparing actual and expected volumes helps identify hours worth investigating.'],
  tech:['Construí rezagos, medias móviles y variables de calendario y festivos. Separé los ceros reales de los datos faltantes y validé con ventanas sucesivas en orden temporal. Un WAPE global puede ocultar errores en horas de bajo volumen, por eso conviene revisar también los residuos por franja.','I built lag, rolling average, holiday and calendar features. I separated true zeros from missing values and used walk-forward validation. Aggregate WAPE can hide large errors during quiet hours, so hourly residuals are worth reviewing too.'],
  tags:'Python · LightGBM · Walk-forward'
},
{
 name:['Abastecimiento','Supply planning'],metric:['32 %','32%'],unit:['Reducción observada en costos de distribución','Observed reduction in distribution costs'],
 title:['¿Qué puntos necesitan recibir insumos primero?','Which locations need supplies first?'],
 text:['Desarrollé un modelo de demanda de rollos de papel para 5.438 puntos de servicio. Construí una aplicación de análisis y alertas en AWS Quick para orientar los envíos.','I developed a paper roll demand model for 5,438 service locations and built an AWS Quick application with alerts to guide shipments.'],
 result:['El pronóstico registró un WAPE del 12,95 %. En la comparación antes y después, los costos de distribución bajaron un 32 %. Otros cambios operativos pudieron influir.','The forecast recorded 12.95% WAPE. Distribution costs fell 32% in the before-and-after comparison. Other operational changes may have contributed.'],
 tech:['El error del pronóstico y el costo de los envíos responden a preguntas distintas. Para evaluar una política de reposición también revisaría faltantes y exceso de inventario. En el proyecto independiente con OR-Tools exploro cómo equilibrar esos riesgos.','Forecast error and shipment costs answer different questions. To evaluate replenishment I would also track shortages and excess stock. My independent OR-Tools project explores this trade-off.'],
 tags:'Python · AWS Quick · WAPE'
},
{
 name:['Atención en red','Service network'],metric:['24 %','24%'],unit:['Reducción observada en costos de atención','Observed reduction in service costs'],
 title:['¿Cuándo conviene visitar un punto de servicio?','When does a service point need a visit?'],
 text:['Diseñé una matriz de cuatro segmentos para priorizar mensajes, llamadas y visitas. El equipo podía elegir el canal según el volumen de actividad y las señales de riesgo de cada punto.','I designed a four-segment matrix to prioritize messages, calls and site visits. Teams could choose a channel based on activity volume and risk signals at each location.'],
 result:['Se observó una reducción del 24 % en costos de atención. Presenté los resultados a vicepresidencias. La cifra mide costos y no permite inferir cuántas visitas se evitaron.','Service costs fell by 24% during the observation period. I presented the findings to vice presidents. This figure measures costs and does not quantify changes in visit counts.'],
 tech:['Usé reglas interpretables para clasificar los puntos y explicar las prioridades. Para medir el efecto incremental propondría comparar grupos similares por antigüedad, zona y volumen antes de cambiar el canal de atención.','I used interpretable rules to classify locations and explain priorities. To estimate incremental effects I would compare groups matched on tenure, geography and volume before changing the service channel.'],
 tags:'SQL · Python · Streamlit'
}]
export const projects=[
['rollos_ortools_project_v4_360','OR-Tools · Streamlit',['Optimización de inventarios','Inventory optimization'],['Calcula puntos de reorden y compara escenarios de abastecimiento según costos y riesgo de faltantes.','Calculates reorder points and compares supply scenarios by cost and shortage risk.']],
['kit-ingenieria-reproducible','Python · GitHub Actions',['Ingeniería reproducible','Reproducible engineering'],['Separa reglas de negocio e infraestructura. Documenta decisiones de arquitectura, dependencias y controles de calidad.','Separates business rules from infrastructure and documents architecture decisions, dependencies and quality checks.']],
['Detecci-n-de-Mala-Pr-ctica','Python · pandas',['Fraccionamiento transaccional','Transaction splitting'],['Agrupa operaciones por ventanas de 24 horas para priorizar revisiones. Una alerta requiere investigación antes de concluir que hubo fraude.','Groups transactions in 24-hour windows to prioritize reviews. An alert requires investigation before concluding fraud occurred.']],
['Productos_Falsos','Python · EDA',['Riesgo en marketplaces','Marketplace risk'],['Estudia marcas, dominios y tasas de moderación para proponer criterios de revisión de productos.','Explores brands, domains and moderation rates to propose product review criteria.']],
['Procesamiento_de_lenguaje_Natural','spaCy · Transformers',['Extracción de información con NLP','NLP information extraction'],['Estructura documentos de selección en JSON y reporta la confianza por campo para facilitar la revisión humana.','Structures recruiting documents as JSON and reports confidence per field to support human review.']],
['Modelo_Precio_Vivienda','Python · ML',['Precios de vivienda','Housing prices'],['Caso académico de regresión para estimar el precio de una vivienda a partir de sus características.','Academic regression study estimating home prices from property features.']]
]
