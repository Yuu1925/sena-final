import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Carrusel from '../components/Carrusel.jsx'

const TABS = [
  { id: 'galeria',     label: '🖼 Galería' },
  { id: 'descripcion', label: '📖 Descripción' },
  { id: 'comoLlegar',  label: '🗺️ Cómo llegar' },
  { id: 'actividades', label: '🌿 Actividades' },
  { id: 'hoteles',     label: '🏨 Hoteles' },
]

function Estrellas({ n }) {
  return (
    <span className="hotel-stars">
      {'★'.repeat(Math.floor(n))}{'☆'.repeat(5 - Math.floor(n))}
    </span>
  )
}

export default function Destino() {
  const { slug } = useParams()
  const [destino, setDestino] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [tab, setTab] = useState('galeria')

  useEffect(() => {
    setCargando(true)
    setError(null)
    setTab('galeria')
    fetch(`/api/destinos/${slug}`)
      .then(r => { if (!r.ok) throw new Error('No encontrado'); return r.json() })
      .then(d => { setDestino(d.data); setCargando(false) })
      .catch(() => {
        const local = FALLBACK[slug]
        if (local) { setDestino(local); setCargando(false) }
        else { setError('Destino no encontrado'); setCargando(false) }
      })
  }, [slug])

  if (cargando) return <div className="cargando" style={{ minHeight: '60vh' }}><div className="spinner" /><span>Cargando…</span></div>
  if (error || !destino) return (
    <div className="error-box" style={{ minHeight: '60vh' }}>
      <h3>Destino no encontrado</h3>
      <p style={{ marginBottom: '1.5rem' }}>No encontramos "{slug}".</p>
      <Link to="/" style={{ color: 'var(--verde-medio)', fontWeight: 700 }}>← Volver al inicio</Link>
    </div>
  )

  return (
    <>
      {/* HERO */}
      <section className="destino-hero">
        <div className="destino-hero-fondo" style={{ backgroundImage: `url(${destino.imagen})` }} />
        <div className="destino-hero-overlay" />
        <div className="destino-hero-contenido">
          <p className="breadcrumb-choco">
            <Link to="/">Inicio</Link> / <Link to="/#destinos">Destinos</Link> / {destino.nombre}
          </p>
          <h1 className="destino-hero-titulo">{destino.nombre}</h1>
          <p className="destino-hero-tagline">{destino.tagline}</p>
          <div className="chips-hero">
            <span className="chip">🌡️ {destino.temperatura}</span>
            <span className="chip">📅 {destino.mejorEpoca}</span>
            <span className="chip">📍 {destino.region}</span>
          </div>
        </div>
      </section>

      {/* TABS */}
      <div className="tabs-destino">
        <div className="tabs-destino-inner">
          {TABS.map(t => (
            <button key={t.id} className={`tab-btn${tab === t.id ? ' activo' : ''}`} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* GALERÍA */}
      {tab === 'galeria' && (
        <div className="tab-contenido seccion-clara">
          <p className="etiqueta-seccion">{destino.nombre} en imágenes</p>
          <h2 className="titulo-seccion" style={{ marginBottom: '1.5rem' }}>Galería</h2>
          <Carrusel imagenes={destino.galeria} altBase={destino.nombre} />
          <p style={{ color: 'var(--texto-suave)', fontSize: '.78rem', textAlign: 'center', marginTop: '.75rem', fontStyle: 'italic' }}>
            Las imágenes cambian automáticamente cada 4 segundos
          </p>
        </div>
      )}

      {/* DESCRIPCIÓN */}
      {tab === 'descripcion' && (
        <div className="tab-contenido seccion-blanca" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p className="etiqueta-seccion">Sobre {destino.nombre}</p>
          <h2 className="titulo-seccion" style={{ marginBottom: '1.25rem' }}>{destino.tagline}</h2>
          <p style={{ color: 'var(--texto-suave)', lineHeight: 1.9, fontSize: '1.05rem', fontWeight: 300 }}>
            {destino.descripcion}
          </p>
          {destino.actividades && (
            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
              {destino.actividades.map(a => (
                <span key={a} style={{ background: 'var(--crema)', border: '1px solid #c9e4d5', color: 'var(--verde-selva)', padding: '.35rem .9rem', borderRadius: '50px', fontSize: '.82rem', fontWeight: 600 }}>
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CÓMO LLEGAR */}
      {tab === 'comoLlegar' && (
        <div className="tab-contenido seccion-blanca">
          <p className="etiqueta-seccion">Cómo llegar</p>
          <h2 className="titulo-seccion" style={{ marginBottom: '1.5rem' }}>Tu ruta a {destino.nombre}</h2>
          <div className="como-llegar-box">
            <p>{destino.comoLlegar}</p>
            <div className="tip-box">
              <p>💡 <strong>Consejo:</strong> Reserva con anticipación. Las rutas al Chocó tienen capacidad limitada y se agotan rápido en temporada alta.</p>
            </div>
          </div>
          <div className="mapa-wrap">
            <iframe src={destino.mapaEmbed} title={`Mapa de ${destino.nombre}`} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      )}

      {/* ACTIVIDADES */}
      {tab === 'actividades' && (
        <div className="tab-contenido seccion-clara">
          <p className="etiqueta-seccion">Qué hacer</p>
          <h2 className="titulo-seccion" style={{ marginBottom: '.5rem' }}>Actividades en {destino.nombre}</h2>
          <p className="desc-seccion" style={{ marginBottom: '1.5rem' }}>Experiencias que conectan con la naturaleza y las comunidades del Chocó.</p>
          <div className="grid-actividades">
            {destino.actividades?.map(a => (
              <div key={a} className="card-actividad">{a}</div>
            ))}
          </div>
        </div>
      )}

      {/* HOTELES */}
      {tab === 'hoteles' && (
        <div className="tab-contenido seccion-clara">
          <p className="etiqueta-seccion">Dónde hospedarse</p>
          <h2 className="titulo-seccion" style={{ marginBottom: '.5rem' }}>Hoteles en {destino.nombre}</h2>
          <p className="desc-seccion" style={{ marginBottom: '2rem' }}>Alojamientos recomendados con buenas reseñas en Google Maps.</p>
          <div className="grid-hoteles">
            {destino.hoteles?.map(h => (
              <div key={h.nombre} className="card-hotel">
                <img src={h.imagen} alt={h.nombre} loading="lazy" />
                <div className="card-hotel-cuerpo">
                  <h5 className="hotel-nombre">{h.nombre}</h5>
                  <div>
                    <Estrellas n={h.calificacion} />
                    <span className="hotel-reseñas">({h.reseñas} reseñas)</span>
                  </div>
                  <p className="hotel-desc">{h.descripcion}</p>
                  <p className="hotel-precio">{h.precio}</p>
                  <a href={h.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-hotel">
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OTROS DESTINOS */}
      <section className="seccion seccion-blanca">
        <p className="etiqueta-seccion">Sigue explorando</p>
        <h2 className="titulo-seccion" style={{ marginBottom: '1.5rem' }}>Otros destinos del Chocó</h2>
        <div className="grid-otros">
          {Object.values(FALLBACK)
            .filter(d => d.slug !== slug)
            .slice(0, 3)
            .map(d => (
              <Link key={d.slug} to={`/destino/${d.slug}`} className="card-dest" style={{ minHeight: '250px' }}>
                <img src={d.imagen} alt={d.nombre} loading="lazy" />
                <div className="card-dest-overlay" />
                <div className="card-dest-cuerpo">
                  <p className="card-dest-region">{d.region}</p>
                  <h3 className="card-dest-nombre" style={{ fontSize: '1.4rem' }}>{d.nombre}</h3>
                </div>
                <div className="card-dest-flecha">→</div>
              </Link>
            ))}
        </div>
      </section>
    </>
  )
}

// ── Datos locales (fallback si el backend no corre) ──────────
const FALLBACK = {
  'nuqui':        { slug:'nuqui', nombre:'Nuquí', region:'Chocó Pacífico', tagline:'Ballenas jorobadas, selva virgen y playas salvajes', descripcion:'Nuquí es uno de los santuarios de naturaleza más puros de Colombia. Avistamiento de ballenas, surf, senderismo y comunidades afrocolombianas que preservan sus tradiciones.', imagen:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', galeria:['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200','https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200','https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200'], temperatura:'26–32°C', mejorEpoca:'Julio – Octubre', comoLlegar:'Vuelo desde Medellín o Bogotá al aeropuerto Los Milanes. Satena, Sarpa. 45 min.', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63572.62!2d-77.2708!3d5.6972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e498f7e1a2b3c4d%3A0x1234567890abcdef!2sNuqu%C3%AD%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000000', actividades:['🐋 Avistamiento de ballenas','🏄 Surf','🥾 Senderismo','🎣 Pesca artesanal','🦜 Aves'], hoteles:[{nombre:'El Cantil Ecolodge',calificacion:4.8,reseñas:312,descripcion:'Lodge ecológico a orillas del Pacífico.',precio:'Desde $280.000/noche',imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',mapsLink:'https://maps.google.com/?q=El+Cantil+Ecolodge+Nuqui'}] },
  'bahia-solano': { slug:'bahia-solano', nombre:'Bahía Solano', region:'Chocó Pacífico', tagline:'El paraíso escondido del Pacífico colombiano', descripcion:'Bahía Solano es puerta de entrada al PNN Utría y uno de los mejores destinos de pesca deportiva del mundo.', imagen:'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200', galeria:['https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200','https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200'], temperatura:'27–33°C', mejorEpoca:'Diciembre – Abril', comoLlegar:'Vuelo desde Medellín al aeropuerto José Celestino Mutis. Satena.', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63572.62!2d-77.3934!3d6.2338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e499b05bd6b2f51%3A0xabcdef1234567890!2sBah%C3%ADa%20Solano%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000001', actividades:['🎣 Pesca deportiva','🤿 Buceo','🐢 Tortugas','🥾 PNN Utría'], hoteles:[{nombre:'Playa de Oro Lodge',calificacion:4.7,reseñas:163,descripcion:'Lodge boutique a pie de playa.',precio:'Desde $320.000/noche',imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600',mapsLink:'https://maps.google.com/?q=Playa+de+Oro+Lodge'}] },
  'quibdo':       { slug:'quibdo', nombre:'Quibdó', region:'Capital del Chocó', tagline:'Cultura, música y puerta a la selva del Atrato', descripcion:'Quibdó es el corazón cultural del Chocó. Festival de San Pacho (UNESCO), chirimía y cocina tradicional junto al río Atrato.', imagen:'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200', galeria:['https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200','https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200','https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=1200'], temperatura:'28–35°C', mejorEpoca:'Todo el año (Festival: Sep–Oct)', comoLlegar:'Vuelo desde Bogotá o Medellín al Aeropuerto El Caraño. Avianca, Latam, Satena.', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63345.66!2d-76.6589!3d5.6919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4a0c2bcde12345%3A0xfedcba9876543210!2sQuibd%C3%B3%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000002', actividades:['🎭 Festival San Pacho','🎵 Chirimía','🍜 Gastronomía','🚣 Río Atrato'], hoteles:[{nombre:'Hotel Ciudadela',calificacion:4.3,reseñas:412,descripcion:'Hotel céntrico con piscina y restaurante.',precio:'Desde $150.000/noche',imagen:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600',mapsLink:'https://maps.google.com/?q=Hotel+Ciudadela+Quibdo'}] },
  'tado':         { slug:'tado', nombre:'Tadó', region:'Chocó Interior', tagline:'Ríos cristalinos, cascadas y tradición minera ancestral', descripcion:'Tadó, bañado por el río San Juan, ofrece rafting, cascadas escondidas y una historia de minería ancestral única.', imagen:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200', galeria:['https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200','https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200'], temperatura:'24–30°C', mejorEpoca:'Enero – Marzo', comoLlegar:'Desde Quibdó en bus por la vía Quibdó–Pereira. Aprox. 2 horas.', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-76.5656!3d5.2628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e499c0a1b2d3e4f%3A0x0fedcba987654321!2sTad%C3%B3%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000003', actividades:['🌊 Rafting','💧 Cascadas','🎣 Pesca artesanal','⛏️ Minería ancestral'], hoteles:[{nombre:'Hostal Río Tadó',calificacion:4.2,reseñas:56,descripcion:'Hostal familiar a orillas del río.',precio:'Desde $70.000/noche',imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600',mapsLink:'https://maps.google.com/?q=Hostal+Rio+Tado'}] },
  'acandi':       { slug:'acandi', nombre:'Acandí', region:'Chocó Caribe', tagline:'Tortugas marinas, coral y el Caribe más salvaje', descripcion:'Acandí, en el golfo de Urabá, tiene playas nido de tortugas. Desde Capurganá puedes caminar a Panamá y bucear en arrecifes vírgenes.', imagen:'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200', galeria:['https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200','https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200'], temperatura:'28–35°C', mejorEpoca:'Diciembre – Abril', comoLlegar:'Vuelo desde Medellín o lancha desde Turbo (1 hora aprox).', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-77.2891!3d8.5113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e498a1b2c3d4e5f%3A0x123456789abcdef0!2sAcand%C3%AD%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000004', actividades:['🐢 Tortugas marinas','🤿 Buceo','🐠 Snorkel','🥾 Trekking a Panamá'], hoteles:[{nombre:'Hotel Playa Sapzurro',calificacion:4.7,reseñas:203,descripcion:'Hotel boutique a pie de playa.',precio:'Desde $250.000/noche',imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',mapsLink:'https://maps.google.com/?q=Hotel+Playa+Sapzurro'}] },
  'medio-atrato': { slug:'medio-atrato', nombre:'Medio Atrato', region:'Chocó Interior', tagline:'El corazón fluvial del Chocó: selva, ríos y comunidades', descripcion:'El Medio Atrato, atravesado por el gran río Atrato, alberga comunidades afrocolombianas que preservan sus tradiciones, música y gastronomía. Ideal para turismo comunitario, observación de aves y ecoturismo fluvial.', imagen:'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200', galeria:['https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200','https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200','https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200'], temperatura:'27–34°C', mejorEpoca:'Enero – Abril', comoLlegar:'Desde Quibdó en lancha por el río Atrato. Tiempo aprox: 2–4 horas según el municipio de destino.', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.19!2d-76.8!3d6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4a1234abcdef00%3A0xabcdef1234567890!2sMedio%20Atrato%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000005', actividades:['🛶 Turismo fluvial','🦜 Observación de aves','🎣 Pesca artesanal','🌿 Turismo comunitario','🎵 Música folclórica','🍜 Gastronomía afrocolombiana'], hoteles:[{nombre:'Posada Comunitaria Bojayá',calificacion:4.3,reseñas:42,descripcion:'Posada administrada por la comunidad local.',precio:'Desde $65.000/noche',imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600',mapsLink:'https://maps.google.com/?q=Bojaya+Choco'},{nombre:'Ecolodge Río Atrato',calificacion:4.1,reseñas:28,descripcion:'Alojamiento ecológico a orillas del Atrato.',precio:'Desde $80.000/noche',imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',mapsLink:'https://maps.google.com/?q=Medio+Atrato+Choco'}] },
  'unguia':       { slug:'unguia', nombre:'Unguía', region:'Chocó Caribe', tagline:'Manglar, Darién y la frontera más salvaje de Colombia', descripcion:'Unguía es puerta de entrada al PNN Los Katíos (UNESCO). Manglares, selva húmeda y ríos cristalinos. Las comunidades Emberá y Wounaan ofrecen experiencias únicas y su avifauna (600+ especies) es paraíso para el aviturismo.', imagen:'https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200', galeria:['https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200','https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200','https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200'], temperatura:'27–34°C', mejorEpoca:'Diciembre – Marzo', comoLlegar:'Lancha desde Turbo (Antioquia) — 1.5 horas. Vuelo chárter desde Medellín o lancha desde Acandí (30 min).', mapaEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-77.0854!3d8.0432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4980abcdef1234%3A0xfedcba0987654321!2sUngu%C3%ADa%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000006', actividades:['🦜 Aviturismo (600+ especies)','🌿 PNN Los Katíos (UNESCO)','🛶 Recorridos en manglar','🏘️ Cultura Emberá y Wounaan','🤿 Snorkel','🥾 Senderismo Darién'], hoteles:[{nombre:'Hotel Unguía Plaza',calificacion:4.0,reseñas:63,descripcion:'Hotel céntrico con restaurante chocoano.',precio:'Desde $110.000/noche',imagen:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600',mapsLink:'https://maps.google.com/?q=Hotel+Unguia+Choco'},{nombre:'Posada Los Katíos',calificacion:4.4,reseñas:89,descripcion:'Posada ecológica especializada en aviturismo y PNN Los Katíos.',precio:'Desde $140.000/noche',imagen:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600',mapsLink:'https://maps.google.com/?q=Posada+Los+Katios+Unguia'},{nombre:'Ecohotel Darién',calificacion:4.2,reseñas:51,descripcion:'Alojamiento sostenible con paquetes de manglar y cultura indígena.',precio:'Desde $120.000/noche',imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',mapsLink:'https://maps.google.com/?q=Ecohotel+Darien+Unguia'}] },
}
