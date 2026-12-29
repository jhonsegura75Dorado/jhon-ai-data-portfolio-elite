import {useEffect,useState} from 'react'
import {Play,Pause,RotateCcw,TriangleAlert,CircleCheck} from 'lucide-react'

// Escenario didáctico autónomo. Cada paso equivale a un minuto ficticio.
const baseline=[230,245,238,268,293,314,328,342,365,354,347,329,318,340,351,359,374,370]
const deviations=[1,-3,2,-1,3,-5,-4,-7,-21,-28,-49,-53,-42,-22,-6,-3,1,2]
const time=i=>'10:'+String(i).padStart(2,'0')
const x=i=>42+i*31, y=n=>222-n*.48
const line=a=>a.map((v,i)=>x(i)+','+y(v)).join(' ')
const sum=a=>a.reduce((s,v)=>s+v,0)
function simulate(index,adjustment){
 let level=0, stable=0
 const events=[],values=[]
 for(let i=0;i<=index;i++){
  const change=adjustment!==null && i===index?-adjustment:deviations[i]
  const observed=Math.round(baseline[i]*(100+change)/100)
  values.push(observed)
  const gap=(baseline[i]-observed)/baseline[i]
  stable=gap<.15?stable+1:0
  const next=gap>=.40?2:gap>=.15?1:level&&stable<2?3:0
  if(next!==level)events.unshift({i,level:next})
  level=next
 }
 return {values,level,events}
}
export default function Lab({t,en}){
 const [index,setIndex]=useState(8)
 const [manual,adjust]=useState(null)
 const [run,play]=useState(false)
 const last=baseline.length-1
 useEffect(()=>{
  if(!run)return
  if(index===last){play(false);return}
  const token=setTimeout(()=>setIndex(i=>i+1),2500)
  return()=>clearTimeout(token)
 },[index,run,last])
 const {values,level,events}=simulate(index,manual)
 const expected=baseline[index],actual=values[index]
 const fmt=n=>n.toLocaleString(en?'en-US':'es-CO',{maximumFractionDigits:1})
 const error=100*sum(values.map((v,i)=>Math.abs(v-baseline[i])))/sum(values)
 const status=[t('Normal','Normal'),t('Alerta preventiva','Warning'),t('Alerta crítica','Critical alert'),t('En recuperación','Recovering')]
 const action=[
 t('Mantener la observación. Si hubo una alerta, registrar el cierre y documentar la causa.','Continue monitoring. If an alert was open, log its closure and document the cause.'),
 t('Datos · Comprobar la hora del último evento y comparar el conteo con la fuente antes de escalar.','Data team · Check the latest event time and reconcile counts with the source before escalating.'),
 t('Operaciones · Abrir una incidencia simulada. Revisar latencia y rechazos. Si los datos están completos, escalar al equipo de pagos.','Operations · Open a mock incident. Review latency and declines. If data is complete, escalate to the payments team.'),
 t('Operaciones · Mantener el caso abierto hasta observar un segundo intervalo consecutivo dentro del rango.','Operations · Keep the case open until a second consecutive interval returns to range.')]
 function toggle(){
  if(!run){if(index===last||manual!==null)setIndex(5);adjust(null)}
  play(!run)
 }
 return <section id="lab" className="wrap section">
 <div className="over">{t('Laboratorio · Datos simulados','Lab · Synthetic data')}</div>
 <h2>{t('Alertas en tiempo real','Real-time alerts')}</h2>
 <p className="lead">{t('La metodología general es la misma que utilizo en mi trabajo. Comparo el volumen observado con un pronóstico, evalúo el desvío y propongo una acción. Todos los datos, horarios, umbrales y protocolos de esta simulación son ficticios.','This uses the same general method I apply at work. I compare observed volume against a forecast, evaluate the gap and recommend an action. All data, times, thresholds and procedures in this simulation are fictional.')}</p>
 <div className="console">
 <div className="controls">
 <b>{t('Tienda ficticia','Fictional store')} · {time(index)}</b>
 <div className="actions"><button className="pill" onClick={toggle}>{run?<Pause/>:<Play/>}{run?t('Pausar','Pause'):index===last||manual!==null?t('Reproducir caso','Replay scenario'):t('Simular en vivo','Run simulation')}</button>
 <button className="outline" onClick={()=>{play(false);adjust(null);setIndex(5)}}><RotateCcw/>{t('Reiniciar','Reset')}</button></div>
 </div>
 <div className="panel lab">
 <div>
 <div className="legend"><span>{t('Pronóstico','Forecast')}</span><span>{t('Observado','Actual')}</span></div>
 <svg viewBox="0 0 590 258" role="img" aria-label={t('Pagos por minuto. Datos en la tabla inferior.','Payments per minute. Values in table below.')}>
 {[0,100,200,300,400].map(v=><g key={v}><path d={'M42 '+y(v)+'h527'} stroke="#344240"/><text x="0" y={y(v)+5}>{v}</text></g>)}
 {[0,4,8,12,16].map(i=><text key={i} x={x(i)} y="249" textAnchor="middle">{time(i)}</text>)}
 <polyline points={line(baseline)} fill="none" stroke="#c9caff" strokeWidth="3" strokeDasharray="7 5"/>
 <polyline points={line(values)} fill="none" stroke="#5ee6ba" strokeWidth="3"/>
 <circle cx={x(index)} cy={y(actual)} r="6" fill="#5ee6ba"/>
 </svg>
 <div className="numbers">{[[t('Esperados','Expected'),expected],[t('Observados','Actual'),actual],['WAPE',fmt(error)+'%']].map(([k,v])=><div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
 </div>
 <div><div role="status" className={'alert level'+level}>
 <b>{level?<TriangleAlert/>:<CircleCheck/>} {status[level]}</b>
 <p>{fmt(100*(actual-expected)/expected)}% {t('frente al pronóstico','vs. forecast')}</p>
 <p>{action[level]}</p></div>
 <label htmlFor="drop">{t('Probar caída manual','Test a manual drop')} · {manual??Math.max(0,-deviations[index])}%</label>
 <input id="drop" type="range" min="0" max="85" value={manual??Math.max(0,-deviations[index])} onChange={e=>{play(false);adjust(+e.target.value)}}/>
 <small>{t('Mover el control pausa la secuencia y recalcula el último minuto.','Moving the slider pauses playback and recalculates the latest minute.')}</small></div>
 </div>
 <div className="events"><b>{t('Historial de alertas','Alert history')}</b>
 {events.length===0?<p>{t('Sin alertas.','No alerts.')}</p>:events.map(e=><div key={e.i}><time>{time(e.i)}</time><b className={'level'+e.level}>{e.level?status[e.level]:t('Alerta cerrada','Alert closed')}</b></div>)}</div></div>
 <p className="note">{t('Cada 2,5 segundos avanza un minuto ficticio. Una caída del 15 % activa una alerta y desde el 40 % pasa a crítica. Se cierra tras dos minutos seguidos con caídas inferiores al 15 %. Todo ocurre en tu navegador, sin enviar avisos reales.','Every 2.5 seconds advances one fictional minute. A drop of 15% triggers a warning and 40% triggers a critical alert. Two consecutive minutes below 15% close the alert. This runs in your browser without sending real notifications.')}</p>
 <details><summary>{t('Revisar datos y cálculo del WAPE','Review data and WAPE calculation')}</summary>
 <p>{t('Las alertas dependen de la caída por minuto. El WAPE resume el error absoluto acumulado respecto del volumen observado.','Alerts use the minute-by-minute drop. WAPE summarizes cumulative absolute error relative to observed volume.')}</p>
 <p>WAPE = {sum(values.map((v,i)=>Math.abs(v-baseline[i])))} / {sum(values)} × 100 = {fmt(error)}%</p>
 <table><thead><tr>{[t('Hora','Time'),t('Pronóstico','Forecast'),t('Observado','Actual'),t('Error absoluto','Absolute error')].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{values.map((v,i)=><tr key={i}><td>{time(i)}</td><td>{baseline[i]}</td><td>{v}</td><td>{Math.abs(baseline[i]-v)}</td></tr>)}</tbody></table></details>
 </section>
}
