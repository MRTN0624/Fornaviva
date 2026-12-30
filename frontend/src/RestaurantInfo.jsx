import { useEffect, useState } from 'react'
import horarios from './data/horarios.json'
import servicios from './data/servicios.json'
import alergenos from './data/alergenos.json'
import faqs from './data/faqs.json'
const initial = { horarios, servicios, alergenos, faqs }
const labels = { servicio_en_mesa: 'Servicio en mesa', comida_para_llevar: 'Comida para llevar', servicio_a_domicilio: 'Servicio a domicilio', efectivo: 'Pago en efectivo', tarjeta: 'Pago con tarjeta', terraza_exterior: 'Terraza exterior', acceso_adaptado: 'Acceso adaptado', tronas_infantiles: 'Tronas infantiles', wifi: 'Wi-Fi para clientes' }
export function useRestaurantInfo(apiBase) {
  const [data, setData] = useState(initial)
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 90000)
    Promise.allSettled(Object.keys(initial).map(async key => {
      const response = await fetch(`${apiBase}/api/${key}`, { signal: controller.signal })
      if (!response.ok) return
      const value = await response.json()
      const valid = key === 'servicios' ? Object.keys(initial.servicios).every(group => Object.keys(initial.servicios[group]).every(k => typeof value?.[group]?.[k] === 'boolean')) : Array.isArray(value?.[{ horarios: 'horarios', alergenos: 'platos', faqs: 'preguntas_frecuentes' }[key]])
      if (valid && !controller.signal.aborted) setData(old => ({ ...old, [key]: value }))
    })).finally(() => clearTimeout(timer))
    return () => { clearTimeout(timer); controller.abort() }
  }, [apiBase])
  return data
}
const turno = t => t ? `${t.apertura}–${t.cierre}${t.dia_siguiente ? ' (madrugada)' : ''}` : '—'
export function DishAllergens({ dish, data }) {
  const item = data.platos.find(p => p.id === dish.id)
  return <details className="dish-allergens"><summary aria-label={`Alérgenos de ${dish.nombre}`}>Alérgenos</summary><p>{!item || item.alergenos == null ? 'Información no confirmada.' : item.alergenos.length ? `Declarados: ${item.alergenos.join(', ')}.` : 'Ninguno declarado según los datos disponibles.'}</p>{item?.nota && <p>{item.nota}</p>}<p>No se garantiza ausencia de contaminación cruzada.</p></details>
}
export default function RestaurantInfo({ data, onReserve }) {
  return <section className="section-pad restaurant-info" id="visitanos"><p className="eyebrow dark">✳ &nbsp; PLANEA TU VISITA</p><h2>En nuestra mesa<span className="period">.</span></h2><img className="section-photo terrace-photo" src="/images/terraza.webp" alt="Terraza imaginaria con mesas y vistas al Mediterráneo" width="1600" height="900" loading="lazy" decoding="async" /><div className="info-grid"><div id="horarios"><h3>Horarios</h3><dl className="hours-list">{data.horarios.horarios.map(d => <div key={d.dia}><dt>{d.dia}</dt><dd>{d.abierto ? `${turno(d.turno_mediodia)} · ${turno(d.turno_noche)}` : 'Cerrado'}</dd></div>)}</dl><p>{data.horarios.nota_general}</p><button className="reserve-link" type="button" onClick={onReserve}>Reservar mesa (simulación) ↗</button></div><div id="servicios"><h3>Servicios e instalaciones</h3><dl className="hours-list">{Object.entries(data.servicios).flatMap(([group, entries]) => Object.entries(entries).filter(([key]) => labels[key]).map(([key,value]) => <div key={`${group}-${key}`}><dt>{labels[key]}</dt><dd>{value ? 'Sí' : 'No'}</dd></div>))}</dl></div></div><div id="faqs"><h3>Preguntas frecuentes</h3><div className="faq-list">{data.faqs.preguntas_frecuentes.map(f => <details key={f.pregunta}><summary>{f.pregunta}</summary><p>{f.respuesta}</p></details>)}</div></div><p>Restaurante ficticio · Información y reservas de demostración.</p></section>
}
