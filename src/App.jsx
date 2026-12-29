import {useEffect,useState} from 'react'
import {ArrowUpRight,ArrowDown,Menu,X,Mail,Github,Linkedin,MapPin} from 'lucide-react'
import Lab from './components/Lab'
import {cases,projects,linkedin,github,email} from './data/profile'
const ext={target:'_blank',rel:'noopener noreferrer'}
export default function App(){
 const [en,setEn]=useState(new URLSearchParams(location.search).get('lang')==='en')
 const [open,setOpen]=useState(false), [active,select]=useState(0)
 const t=(es,english)=>en?english:es, tr=a=>a[Number(en)]
 const item=cases[active]
 useEffect(()=>{
  document.documentElement.lang=en?'en':'es'
  document.title='Jhon Segura | '+t('Ciencia de datos en fintech','Fintech Data Scientist')
  const url=new URL(location.href)
  if(en)url.searchParams.set('lang','en')
  else url.searchParams.delete('lang')
  history.replaceState(null,'',url)
 },[en])
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setOpen(false)}; window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 const links=[['casos',t('Casos','Cases')],['lab',t('Laboratorio','Lab')],['experiencia',t('Experiencia','Experience')],['codigo',t('Proyectos','Projects')],['formacion',t('Formación','Education')],['libros',t('Libros','Books')]]
 return <>
 <a className="skip" href="#inicio">{t('Saltar al contenido','Skip to content')}</a>
 <header><div className="wrap bar">
 <a className="brand" href="#inicio" onClick={()=>setOpen(false)}>JS<span>.</span></a>
 <nav id="nav" className={open?'show':''}>{links.map(([id,name])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{name}</a>)}</nav>
 <div className="actions"><a className="lang" href={en?'?lang=es':'?lang=en'} onClick={e=>{e.preventDefault();setEn(!en)}} aria-label={t('Switch to English','Cambiar a español')}>{en?'ES':'EN'}</a>
 <a className="pill" href="#contacto" onClick={()=>setOpen(false)}>{t('Contacto','Contact')} <ArrowUpRight/></a>
 <button className="menu" aria-label={t('Menú','Menu')} aria-controls="nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div></header>
 <main id="inicio">
 <section className="wrap hero">
 <div><div className="over">Data Scientist · Fintech</div>
 <h1>Jhon Segura<span>.</span></h1>
 <p className="statement">{t('Pronostico pagos y construyo modelos para tomar decisiones de crédito y operación.','I forecast payments and build models for credit and operational decisions.')}</p>
 <p className="sub">{t('En Wompi y Sistecrédito he trabajado con equipos de negocio para decidir cuándo investigar una caída, reponer insumos o priorizar una cobranza.','At Wompi and Sistecrédito, I’ve worked with business teams to decide when to investigate a drop in payments, replenish supplies or prioritize collections.')}</p>
 <div className="actions"><a className="pill" href="#casos">{t('Explorar casos','Explore cases')} <ArrowDown/></a><a className="outline" href={github} {...ext}><Github/>GitHub</a></div>
 </div>
 <div className="portrait"><img src={import.meta.env.BASE_URL+'jhon-segura.webp'} width="800" height="800" alt="Jhon Alexander Segura Dorado"/><div><MapPin/> Colombia · {t('Trabajo remoto e internacional','Remote & international work')}</div></div>
 </section>
 <section id="casos" className="wrap section">
 <div className="over">{t('Casos ilustrativos · Escenarios ficticios','Illustrative cases · Fictional scenarios')}</div>
 <h2>{t('Tres decisiones operativas','Three operational decisions')}</h2>
 <div className="tabs">{cases.map((c,i)=><button key={i} aria-pressed={active===i} onClick={()=>select(i)}>{tr(c.name)}</button>)}</div>
 <article key={active} className="panel case">
 <div><h3>{tr(item.title)}</h3><p>{tr(item.text)}</p><small>{item.tags}</small></div>
 <div><small>{t('Decisión propuesta','Proposed decision')}</small><p>{tr(item.result)}</p>
 <details><summary>{t('Método y límites','Method and limitations')}</summary><p>{tr(item.tech)}</p></details>
 {active===0&&<a className="inline" href="#lab">{t('Simular una alerta','Simulate an alert')} <ArrowDown/></a>}
 {active===1&&<a className="inline" href={github+'/'+projects[0][0]} {...ext}>{t('Ejemplo independiente en GitHub','Independent example on GitHub')}<ArrowUpRight/></a>}</div>
 </article></section>
 <Lab t={t} en={en}/>
 <section className="section wrap" id="experiencia"><div className="over">{t('Trayectoria','Work history')}</div><h2>{t('De riesgo de crédito a pagos','From credit risk to payments')}</h2>
 {[
 ['Grupo Cibest · Wompi',t('May 2025 – Actualidad','May 2025 – Present'),t('Desarrollé modelos de demanda y aplicaciones de seguimiento con Python y SQL. Implementé tableros de latencia en Grafana y diseñé dos asistentes en AWS Quick para consultar indicadores y apoyar la revisión de comprobantes.','I built demand models and monitoring apps in Python and SQL, implemented latency dashboards in Grafana and designed two AWS Quick assistants for metric queries and transaction receipt reviews.'),'LightGBM · Python · SQL · AWS · Streamlit · Grafana'],
 ['Sistecrédito',t('Dic 2023 – May 2025','Dec 2023 – May 2025'),t('Usé historial de pagos y recurrencia para modelar el riesgo de mora y priorizar la cobranza. Automaticé controles de calidad de datos y construí tableros para seguir el deterioro de la cartera.','I used payment history and recurrence to model delinquency risk and prioritize collections. I automated data quality checks and built dashboards to track credit portfolio deterioration.'),'Python · SQL · Power BI']
 ].map(([company,date,body,tech])=><article key={company} className="job"><div><small>{date}</small><h3>{company}</h3></div><div><b>{t('Especialista en Datos (Data Scientist)','Data Specialist (Data Scientist)')}</b><p>{body}</p><small>{tech}</small></div></article>)}
 </section>
 <section id="codigo" className="section wrap">
 <div className="over">GitHub</div><h2>{t('Proyectos independientes','Independent projects')}</h2>
 <p className="lead">{t('Código público separado de los sistemas y datos internos de mis empleadores.','Public code kept separate from my employers’ internal systems and data.')}</p>
 <div className="grid">{projects.map(([repo,tech,name,desc])=><a {...ext} key={repo} className="repo" href={github+'/'+repo}><div className="between"><small>{tech}</small><ArrowUpRight/></div><h3>{tr(name)}</h3><p>{tr(desc)}</p></a>)}</div>
 <details><summary>{t('Prototipos de IA y herramientas que estoy profundizando','AI prototypes and skills in development')}</summary>
 <p>{t('Agente SQL con LangChain y FastAPI. Uso un diccionario de datos y valido campos permitidos antes de explicar la consulta.','SQL agent with LangChain and FastAPI. I use a data dictionary and check allowed fields before explaining the query.')}</p>
 <p>{t('Búsqueda documental con LlamaIndex y Chroma. El prototipo recupera fragmentos para responder con referencias al documento original.','Document retrieval with LlamaIndex and Chroma. The prototype retrieves passages to ground answers in the original source.')}</p>
 <p>{t('En formación','In development')} · Docker, CI/CD, FastAPI, dbt, Airflow.</p></details>
 </section>
 <section className="section wrap" id="formacion">
 <div className="over">{t('Formación y reconocimiento','Education and recognition')}</div>
 <h2>{t('Formación académica','Academic background')}</h2>
 <div className="grid halves"><div>
 {[[t('Maestría en Ciencia de Datos','Master’s in Data Science'),'Pontificia Universidad Javeriana · 2022–2024'],[t('Especialización en Analítica de Datos Financieros','Specialization in Financial Data Analytics'),'Universidad de los Andes · 2023–2024'],[t('Ingeniería Industrial','Industrial Engineering'),'Unicomfacauca · 2016–2021'],['IBM Data Engineer',t('Certificación · IBM','Credential · IBM')]].map(([name,place])=><div className="line" key={name}><b>{name}</b><p>{place}</p></div>)}</div>
 <div>
 <div className="line"><b>{t('4.º lugar · Desafío de Innovación Copernicus','4th place · Copernicus Innovation Challenge')}</b><p>RedCLARA · Satellite Data Interpreter</p></div></div></div></section>
 <section className="section wrap" id="libros">
 <div className="over">{t('Coautoría · Sello Editorial Unicomfacauca','Co-authored · Unicomfacauca Press')}</div>
 <h2>{t('Libros y guías de clase','Books and teaching guides')}</h2>
 <div className="books">
 {[[31,'R','Introducción a R para análisis de datos',2024,t('De la preparación de datos al análisis estadístico con un caso práctico.','From data preparation to statistical analysis through a hands-on case.')],[17,'Fx','Fundamentos de simulación con FlexSim',2023,t('Modelado de procesos industriales y simulación de eventos discretos.','Industrial process modeling and discrete-event simulation.')]].map(([id,mark,name,year,description])=>
 <a key={id} className="book" href={'https://selloeditorial.unicomfacauca.edu.co/Publicaciones/catalog/book/'+id} {...ext}>
 <span className="spine" aria-hidden="true">{mark}</span>
 <div><small>{year} · {t('En español','In Spanish')}</small><h3 lang="es">{name}</h3><p>{description}</p>
 <span className="pill">{t('Abrir libro','View book')} <ArrowUpRight/></span></div></a>)}
 </div></section>
 </main>
 <footer id="contacto"><div className="wrap section">
 <div className="over">Jhon Alexander Segura Dorado</div>
 <h2>{t('Hablemos de tu equipo','Let’s talk about your team')}</h2>
 <p>{t('Me interesan oportunidades en ciencia de datos y machine learning aplicado a operaciones financieras.','I’m interested in data science and applied machine learning roles in financial operations.')}</p>
 <div className="actions"><a className="pill" href={'mailto:'+email}><Mail/>{email}</a><a className="outline" href={linkedin} {...ext}><Linkedin/>LinkedIn</a></div>
</div></footer>
 </>
}
