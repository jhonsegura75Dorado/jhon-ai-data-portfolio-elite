import {useState} from 'react'
const expected=[420,570,760,805,680,650,840,930,860,710,530,400]
const base=[439,543,795,790,712,624,825,950,892,705,502,408]
export default function Lab({t,en}){
 const [drop,setDrop]=useState(30)
 const observed=base.map((v,i)=>i===7?Math.round(expected[i]*(1-drop/100)):v)
 const sum=values=>values.reduce((a,b)=>a+b,0)
 const errors=observed.map((v,i)=>Math.abs(expected[i]-v))
 const score=100*sum(errors)/sum(observed)
 const fmt=n=>n.toLocaleString(en?'en-US':'es-CO',{maximumFractionDigits:2})
 const x=i=>42+i*49, y=v=>225-v*.19
 const line=a=>a.map((v,i)=>x(i)+','+y(v)).join(' ')
 return <section id="lab" className="wrap section">
 <div className="over">{t('Laboratorio · Datos simulados','Lab · Synthetic data')}</div>
 <h2>{t('¿Qué puede ocultar el error diario?','What can daily error hide?')}</h2>
 <p className="lead">{t('Cambia el volumen observado a las 15:00 y compara el desvío de esa hora con el error de las 12 horas. Este ejemplo es independiente de las métricas laborales.','Change observed volume at 3 pm and compare that hour’s deviation with the error over 12 hours. This example is separate from workplace metrics.')}</p>
 <div className="panel lab">
 <div><div className="legend"><span>{t('Pronóstico','Forecast')}</span><span>{t('Observado','Actual')}</span></div>
 <svg viewBox="0 0 605 268" role="img" aria-label={t('Transacciones por hora. Datos en la tabla inferior.','Hourly transactions. Values in table below.')}>
 {[0,250,500,750,1000].map(v=><g key={v}><path d={'M42 '+y(v)+'h540'} stroke="#344240"/><text x="0" y={y(v)+5}>{v}</text></g>)}
 {expected.map((v,i)=><text key={i} x={x(i)} y="249" textAnchor="middle">{8+i}h</text>)}
 <polyline points={line(expected)} fill="none" stroke="#c9caff" strokeWidth="3" strokeDasharray="7 5"/>
 <polyline points={line(observed)} fill="none" stroke="#5ee6ba" strokeWidth="3"/>
 <circle cx={x(7)} cy={y(observed[7])} r="6" fill="#5ee6ba"/>
 </svg>
 </div><div>
 <label htmlFor="drop">{t('Caída frente al pronóstico a las 15:00','Drop vs. forecast at 15:00')} <b>{drop}%</b></label>
 <input id="drop" type="range" min="0" max="80" step="5" value={drop} onChange={e=>setDrop(+e.target.value)}/>
 <output aria-live="polite"><small>WAPE · 08:00 – 19:00</small><strong>{fmt(score)}%</strong>
 {t('A las 15:00 se esperaban 930 pagos y se observaron','At 15:00 we expected 930 payments and observed')} {observed[7]}. {t('Diferencia absoluta','Absolute difference')} {errors[7]}.</output>
 <p>{t('Antes de declarar un incidente, revisaría la llegada de datos y la latencia del canal.','Before declaring an incident, I would check data freshness and channel latency.')}</p>
 </div></div>
 <details><summary>{t('Ver cálculo y datos por hora','View calculation and hourly data')}</summary>
 <p>WAPE = Σ |{t('observado − pronóstico','actual − forecast')}| / Σ |{t('observado','actual')}| × 100 = {sum(errors)} / {sum(observed)} × 100 = {fmt(score)}%</p>
 <table><thead><tr>{[t('Hora','Hour'),t('Pronóstico','Forecast'),t('Observado','Actual'),t('Error absoluto','Absolute error')].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{observed.map((v,i)=><tr key={i}><td>{i+8}:00</td><td>{expected[i]}</td><td>{v}</td><td>{errors[i]}</td></tr>)}</tbody></table></details>
 </section>
}
