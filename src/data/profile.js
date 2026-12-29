// Primer valor en español, segundo en inglés.
export const email='jhonsegura2506@gmail.com'
export const linkedin='https://www.linkedin.com/in/jhon-alexander-segura-dorado-a19b47185/'
export const github='https://github.com/jhonsegura75Dorado'
export const cases=[
{
 name:['Pagos','Payments'], title:['¿Una caída en los pagos requiere intervención?','Does a drop in payments require intervention?'],
 text:['En una feria virtual, una tienda recibe menos confirmaciones de pago de las previstas. La diferencia podría surgir de una baja de demanda o de un retraso en los datos.','During an online fair, a store receives fewer payment confirmations than expected. Lower demand or delayed data could explain the gap.'],
 result:['Primero comprobaría que los eventos estén llegando a tiempo. Si el desvío persiste con datos completos, revisaría la latencia y los rechazos antes de escalar.','I would check event freshness first. If the gap persisted with complete data, I would check latency and declines before escalating.'],
 tech:['Para evaluar un pronóstico usaría ventanas de validación sucesivas y mediría el WAPE por periodo. El error agregado puede ocultar problemas puntuales. El simulador usa una referencia sintética precalculada.','I would evaluate forecasts with walk-forward validation and WAPE by period. Aggregate error can hide short disruptions. The simulator uses a precomputed synthetic baseline.'],
 tags:'Python · Forecasting · WAPE'
},
{
 name:['Abastecimiento','Supply planning'],title:['¿Cuál de dos tiendas debe recibir el próximo envío?','Which of two stores should receive the next shipment?'],
 text:['Una librería tiene menos cuadernos en stock, pero otra vende mucho más rápido y tarda más en recibir pedidos.','One bookstore has fewer notebooks in stock, but another sells faster and has longer delivery times.'],
 result:['Priorizaría la tienda con mayor riesgo de quedarse sin existencias antes de la siguiente entrega. Compararía el costo del viaje con el riesgo de faltantes.','I would prioritize the store most likely to run out before the next delivery and weigh shipping costs against shortage risk.'],
 tech:['Estimaría los días de cobertura con demanda prevista e inventario disponible. Probaría escenarios de retraso y demanda irregular antes de decidir.','I would estimate days of cover from forecast demand and stock on hand, then test delivery delays and variable demand.'],
 tags:'Python · OR-Tools'
},
{
 name:['Atención','Customer service'],title:['¿Cuándo conviene una visita?','When is an on-site visit worthwhile?'],
 text:['Una red ficticia de talleres debe repartir el tiempo de sus técnicos entre llamadas y visitas a comercios con interrupciones de servicio.','A fictional repair network must divide staff time between calls and visits to shops experiencing service interruptions.'],
 result:['Reservaría las visitas para casos que requieran intervención física. Mediría el tiempo de resolución y las reincidencias junto con el costo.','I would reserve visits for problems requiring physical intervention and track resolution time and repeat incidents alongside costs.'],
 tech:['Compararía grupos con condiciones iniciales similares. Una comparación antes y después por sí sola no permite atribuir el cambio a la estrategia.','I would compare groups with similar starting conditions. A before-and-after comparison alone cannot establish causation.'],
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
