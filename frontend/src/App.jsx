import { useState } from 'react'
import useServices from './useServices'
import ChatWidget from './ChatWidget'
import RestaurantInfo, { useRestaurantInfo, DishAllergens } from './RestaurantInfo'
import historia from './data/historia.json'
import './App.css'
import { menuSpeech } from './speechText'
import SpeechControls, { useSpeech, sectionText } from './SpeechControls'

const API_BASE = (import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '' : 'http://localhost:8000')).replace(/\/+$/, '')
const filters = ['Todos', 'Pizzas', 'Antipasti', 'Dolci', 'Bebidas', 'Menú infantil', 'Menú del día']

function App() {
  const speech = useSpeech()
  const [state, dispatch] = useServices(API_BASE)
  const info = useRestaurantInfo(API_BASE)
  const [reserveRequest, setReserveRequest] = useState(0)
  const menu = state.dishes
  const [category, setCategory] = useState('Pizzas')
  const [mobileOpen, setMobileOpen] = useState(false)
  const dishes = menu.flatMap((group) =>
    (group.platos || []).map((dish) => ({ ...dish, categoria: group.categoria }))
  )
  const visible = category === 'Todos' ? dishes : dishes.filter((dish) => dish.categoria === (category === 'Bebidas' ? 'Bevande' : category))
  const money = (price) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content" onClick={() => document.getElementById('main-content')?.focus()}>Saltar al contenido principal</a>
      <header className="site-header" onKeyDown={event => { if (event.key === 'Escape' && mobileOpen) { setMobileOpen(false); event.currentTarget.querySelector('.menu-toggle')?.focus() } }}>
        <a className="wordmark" href="#inicio" aria-label="Fornaviva, inicio"><img className="brand-icon" src="/favicon.svg" alt="" />forna<span>viva</span><i>.</i></a>
        <button className="menu-toggle" type="button" aria-expanded={mobileOpen} aria-label={mobileOpen ? "Cerrar navegación" : "Abrir navegación"} aria-controls="main-nav" onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
        <nav id="main-nav" className={mobileOpen ? 'nav-links open' : 'nav-links'} aria-label="Navegación principal">
          <a href="#filosofia" onClick={() => setMobileOpen(false)}>Nuestra esencia</a>
          <a href="#historia" onClick={() => setMobileOpen(false)}>Nuestra historia</a>
          <a href="#carta" onClick={() => setMobileOpen(false)}>La carta</a>
          <a href="#visitanos" onClick={() => setMobileOpen(false)}>Visítanos</a>
        </nav>
        <a className="header-cta" href="#carta">Explorar carta <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="reading-panel" aria-label="Lectura por voz" data-no-speech="true">
          <h2>Escuchar contenido de la web</h2>
          <SpeechControls speech={speech} id="website" label="Lectura de la web" choices={[
            { label: 'Leer toda la página', getText: () => [sectionText('inicio'), sectionText('filosofia'), sectionText('historia'), menuSpeech(dishes, info.alergenos), sectionText('visitanos', true), sectionText('despedida')].join('. ') },
            { label: 'Leer inicio', getText: () => sectionText('inicio') },
            { label: 'Leer nuestra esencia', getText: () => sectionText('filosofia') },
            { label: 'Leer nuestra historia', getText: () => sectionText('historia') },
            { label: 'Leer toda la carta', getText: () => menuSpeech(dishes, info.alergenos) },
            { label: 'Leer alérgenos', getText: () => menuSpeech(dishes, info.alergenos, true) },
            { label: 'Leer horarios', getText: () => sectionText('horarios', true) },
            { label: 'Leer servicios', getText: () => sectionText('servicios', true) },
            { label: 'Leer preguntas frecuentes', getText: () => sectionText('faqs', true) },
            { label: 'Leer despedida', getText: () => sectionText('despedida') },
          ]} />
        </section>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> TRADICIÓN ITALIANA · ESPÍRITU ACTUAL</p>
            <h1>El fuego<br />tiene <em>alma.</em></h1>
            <p className="hero-lead">Ingredientes honestos. Masa con paciencia. Una forma diferente de vivir la pizza italiana.</p>
            <div className="hero-actions"><a className="button button-light" href="#carta">Descubre nuestra carta <span>↗</span></a><a className="text-link" href="#filosofia">Conoce Fornaviva <span>↓</span></a></div>
            <div className="hero-bottom"><span>HECHO CON CALMA. SERVIDO CON PASIÓN.</span><a href="#filosofia" className="scroll-link">
  DESCUBRE MÁS ↓
</a></div>
          </div>
          <div className="hero-visual">
            <img src="/images/hero.webp" alt="Pizza Margherita artesanal en una terraza junto al mar" width="1600" height="900" fetchPriority="high" />
            <div className="hero-visual-label">UNA HISTORIA QUE EMPIEZA EN EL HORNO <span>✳</span></div>
          </div>
        </section>

        <section className="intro section-pad" id="filosofia"><div><p className="eyebrow dark">✳ &nbsp; NUESTRA FILOSOFÍA</p><h2>No es solo pizza.<br /><em>Es nuestra forma de ser.</em></h2></div><div className="intro-right"><p>Creemos en lo sencillo hecho extraordinariamente bien: una masa cuidada, ingredientes que hablan por sí solos y el placer de compartir la mesa.</p><a className="small-accent" href="#carta">
  FATTO CON AMORE <span>↗</span>
</a></div><img className="section-photo" src="/images/filosofia.webp" alt="Pizzero preparando masa a mano junto a un horno de leña" width="1600" height="900" loading="lazy" decoding="async" /></section>

        <section className="section-pad history-section" id="historia"><img className="section-photo" src="/images/historia.webp" alt="Fachada imaginaria de Fornaviva con limoneros y flores" width="1600" height="900" loading="lazy" decoding="async" /><div><p className="eyebrow dark">✳ &nbsp; SOBRE FORNAVIVA</p><h2>{historia.titulo}</h2><p>{historia.texto}</p></div></section>

        <section className="menu-section section-pad" id="carta"><div className="section-heading"><div><p className="eyebrow dark">✳ &nbsp; EL SABOR DE FORNAVIVA</p><h2>La carta<span className="period">.</span></h2></div><p>Un recorrido por Italia, plato a plato.<br />Sin prisas, como debe ser.</p></div>
          <img className="section-photo menu-photo" src="/images/carta.webp" alt="Selección ilustrativa de pizzas, entrantes y postres italianos" width="1600" height="900" loading="lazy" decoding="async" />
          {state.menu === 'error' && <div className="menu-notice"><p role="status">No se ha podido actualizar la carta. Mostramos la versión guardada.</p><button type="button" onClick={() => dispatch({ type: 'RETRY_MENU' })}>Reintentar actualización</button></div>}
          <div className="filters" role="group" aria-label="Filtrar carta">{filters.map((filter) => <button key={filter} type="button" aria-pressed={category === filter} className={category === filter ? 'filter active' : 'filter'} onClick={() => { setCategory(filter) }}>{filter}</button>)}</div>
          <p className="fv-visually-hidden" role="status">{category}: {visible.length} platos disponibles.</p>
          {visible.length === 0 ? <p className="menu-notice">No hay platos disponibles en esta categoría.</p> : <div className="dish-grid">{visible.map((dish, index) => <article className="dish" key={dish.id || `${dish.nombre}-${index}`}><div className="dish-number">{String(index + 1).padStart(2, '0')} <span>✳</span></div><div className="dish-content"><div className="dish-title-row"><h3>{dish.nombre}</h3><strong>{money(dish.precio)}</strong></div><p>{dish.descripcion}</p><span className="dish-category">{dish.categoria === "Bevande" ? "Bebidas" : dish.categoria}</span><DishAllergens dish={dish} data={info.alergenos} /></div></article>)}</div>}
          <p className="allergen-note">¿Tienes alguna alergia o intolerancia? Consulta con nuestro equipo antes de realizar tu pedido.</p>
        </section>

        <RestaurantInfo data={info} onReserve={() => setReserveRequest(n => n + 1)} />
        <section className="closing" id="despedida"><div className="closing-mark">✳</div><p className="eyebrow">NOS VEMOS EN LA MESA</p><h2>La buena vida<br />se <em>comparte.</em></h2><p>Una buena pizza siempre sabe mejor en compañía.</p><a href="#carta" className="button button-light">Volver a la carta <span>↑</span></a></section>
      </main>
      <ChatWidget speech={speech} reserveRequest={reserveRequest} apiBase={API_BASE} />
      <footer className="footer"><a className="wordmark" href="#inicio"><img className="brand-icon" src="/favicon.svg" alt="" />forna<span>viva</span><i>.</i></a><span>COCINA ITALIANA · PASIÓN SIN PRISAS</span><span>© {new Date().getFullYear()} FORNAVIVA · RESTAURANTE FICTICIO · Desarrollado por <a href="https://github.com/MRTN0624" target="_blank" rel="noopener noreferrer">Martín</a></span></footer>
    </div>
  )
}
export default App