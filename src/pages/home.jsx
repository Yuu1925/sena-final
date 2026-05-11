import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const INFO_ITEMS = [
  { icon:'🌊', titulo:'Dos costas',       desc:'Único departamento con acceso al Pacífico y al Caribe colombiano.' },
  { icon:'🌿', titulo:'Biodiversidad',    desc:'Más de 8.000 especies vegetales y 600 de aves registradas.' },
  { icon:'🐋', titulo:'Ballenas',         desc:'Avistamiento de ballenas jorobadas entre julio y octubre en Nuquí.' },
  { icon:'🎭', titulo:'Festival San Pacho', desc:'Patrimonio de la Humanidad UNESCO cada septiembre en Quibdó.' },
  { icon:'🐢', titulo:'Tortugas marinas', desc:'Desove de tortugas carey y baula en las playas de Acandí.' },
  { icon:'🛶', titulo:'Ríos',             desc:'Rafting, pesca y turismo comunitario en los ríos del Chocó interior.' },
]

const BLOG_CARDS = [
  { titulo:'Cómo llegar a Nuquí: guía completa 2025',                          img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' },
  { titulo:'Festival de San Pacho: 10 cosas que debes saber',                  img:'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800' },
  { titulo:'Avistamiento de ballenas en el Pacífico chocoano',                  img:'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800' },
  { titulo:'Capurganá y Sapzurro: el Caribe que no conocías del Chocó',        img:'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800' },
]

export default function Home() {
  const [destinos, setDestinos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    fetch('/api/destinos')
      .then(r => r.json())
      .then(d => { setDestinos(d.data); setCargando(false) })
      .catch(() => {
        // Fallback si el backend no está corriendo
        setDestinos(DESTINOS_FALLBACK)
        setCargando(false)
      })
  }, [])

  const [primero, ...resto] = destinos

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-fondo" />
        <div className="hero-contenido">
          <span className="hero-badge">🌿 Ecoturismo responsable — Chocó, Colombia</span>
          <h1>Descubre el <em>Chocó</em><br/>que no conocías</h1>
          <p className="hero-sub">
            El departamento más biodiverso de Colombia te espera con selvas vírgenes,
            playas salvajes, ballenas jorobadas, tortugas marinas y comunidades que viven
            en armonía con la naturaleza.
          </p>
          <a href="#destinos" className="btn-hero-primario">Explorar destinos</a>
          <Link to="/contacto" className="btn-hero-secundario">Contáctanos →</Link>
        </div>
      </section>

      {/* Barra de colores como en la referencia */}
      <div className="barra-colores">
        <span style={{background:'#c0392b'}} />
        <span style={{background:'#e74c3c'}} />
        <span style={{background:'#f39c12'}} />
        <span style={{background:'#2d7a4f'}} />
        <span style={{background:'#006994'}} />
        <span style={{background:'#8e44ad'}} />
      </div>

      {/* ── DESTINOS ── */}
      <section className="seccion seccion-clara" id="destinos">
        <p className="etiqueta-seccion">Nuestros destinos</p>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'1rem'}}>
          <h2 className="titulo-seccion" style={{marginBottom:0}}>
            5 lugares donde la <em>naturaleza manda</em>
          </h2>
          <p className="desc-seccion" style={{margin:0}}>
            Desde las playas caribeñas de Acandí hasta el Pacífico salvaje de Nuquí,
            el Chocó guarda destinos únicos en el mundo.
          </p>
        </div>

        {cargando && <div className="cargando"><div className="spinner"/><span>Cargando destinos…</span></div>}
        {error    && <div className="error-box"><h3>No se pudo cargar</h3><p>{error}</p></div>}

        {!cargando && !error && destinos.length > 0 && (
          <div className="grid-destinos-home">
            {/* Card grande = primero */}
            <Link to={`/destino/${primero.slug}`} className="card-dest">
              <img src={primero.imagen} alt={primero.nombre} loading="lazy" />
              <div className="card-dest-overlay" />
              <div className="card-dest-cuerpo">
                <p className="card-dest-region">{primero.region}</p>
                <h3 className="card-dest-nombre">{primero.nombre}</h3>
                <p className="card-dest-tagline">{primero.tagline}</p>
              </div>
              <div className="card-dest-flecha">→</div>
            </Link>

            {/* Cards pequeñas */}
            {resto.map(d => (
              <Link key={d.slug} to={`/destino/${d.slug}`} className="card-dest">
                <img src={d.imagen} alt={d.nombre} loading="lazy" />
                <div className="card-dest-overlay" />
                <div className="card-dest-cuerpo">
                  <p className="card-dest-region">{d.region}</p>
                  <h3 className="card-dest-nombre" style={{fontSize:'1.4rem'}}>{d.nombre}</h3>
                  <p className="card-dest-tagline">{d.tagline}</p>
                </div>
                <div className="card-dest-flecha">→</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── INFO PRÁCTICA ── */}
      <section className="seccion seccion-oscura">
        <p className="etiqueta-seccion" style={{color:'rgba(255,255,255,.55)'}}>¿Por qué el Chocó?</p>
        <h2 className="titulo-seccion blanco">Lo que hace <em style={{color:'var(--verde-claro)'}}>único</em> este destino</h2>
        <div className="grid-info">
          {INFO_ITEMS.map(item => (
            <div key={item.titulo} className="card-info">
              <span className="card-info-icono">{item.icon}</span>
              <h5>{item.titulo}</h5>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BLOG / ARTÍCULOS ── */}
      <section className="seccion seccion-blanca" style={{background:'#fce4ec'}}>
        <h2 className="titulo-seccion" style={{textAlign:'center', marginBottom:'0.5rem'}}>
          Descubre más del <em>Chocó</em>
        </h2>
        <hr style={{width:'60px',borderColor:'var(--verde-medio)',margin:'.5rem auto 2rem',borderWidth:'2px'}} />
        <div className="grid-blog">
          {BLOG_CARDS.map(c => (
            <div key={c.titulo} className="card-blog">
              <img src={c.img} alt={c.titulo} loading="lazy" />
              <div className="card-blog-overlay" />
              <div className="card-blog-texto">{c.titulo}</div>
            </div>
          ))}
        </div>
        <button className="btn-ver-todos" style={{background:'var(--verde-selva)',color:'white',border:'none'}}>
          VER TODOS
        </button>
      </section>
    </>
  )
}

/* ── Datos locales por si el backend no está corriendo ── */
const DESTINOS_FALLBACK = [
  { slug:'nuqui',        nombre:'Nuquí',        region:'Chocó Pacífico',    tagline:'Ballenas jorobadas, selva virgen y playas salvajes', imagen:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200' },
  { slug:'bahia-solano', nombre:'Bahía Solano',  region:'Chocó Pacífico',    tagline:'El paraíso escondido del Pacífico colombiano',       imagen:'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200' },
  { slug:'quibdo',       nombre:'Quibdó',        region:'Capital del Chocó', tagline:'Cultura, música y puerta a la selva del Atrato',     imagen:'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200' },
  { slug:'tado',         nombre:'Tadó',          region:'Chocó Interior',    tagline:'Ríos cristalinos, cascadas y tradición minera',      imagen:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200' },
  { slug:'acandi',       nombre:'Acandí',        region:'Chocó Caribe',      tagline:'Tortugas marinas, coral y el Caribe más salvaje',    imagen:'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200' },
]
