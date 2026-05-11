import React from 'react'
import { Link } from 'react-router-dom'

const DESTINOS = [
  { slug: 'nuqui',        nombre: 'Nuquí' },
  { slug: 'bahia-solano', nombre: 'Bahía Solano' },
  { slug: 'quibdo',       nombre: 'Quibdó' },
  { slug: 'tado',         nombre: 'Tadó' },
  { slug: 'acandi',       nombre: 'Acandí' },
  { slug: 'medio-atrato', nombre: 'Medio Atrato' },
  { slug: 'unguia',       nombre: 'Unguía' },
]

export default function Footer() {
  return (
    <footer className="footer-eco">
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '2.5rem', flexWrap: 'wrap' }}>
        <div>
          <div className="footer-logo">Destiny<span>Choco</span></div>
          <p className="footer-desc">
            El departamento más biodiverso del planeta te espera. Turismo responsable
            que cuida la selva y beneficia a las comunidades locales del Chocó.
          </p>
        </div>

        <div>
          <p className="footer-titulo">Destinos</p>
          {DESTINOS.map(d => (
            <Link key={d.slug} to={`/destino/${d.slug}`} className="footer-link">{d.nombre}</Link>
          ))}
        </div>

        <div>
          <p className="footer-titulo">Información</p>
          <span className="footer-link">Cómo llegar</span>
          <span className="footer-link">Clima y temporadas</span>
          <span className="footer-link">Salud y seguridad</span>
          <span className="footer-link">Documentos</span>
        </div>

        <div>
          <p className="footer-titulo">Contacto</p>
          <Link to="/contacto" className="footer-link">Formulario de contacto</Link>
          <span className="footer-link">📧 info@destinychoco.com.co</span>
          <span className="footer-link">📞 +57 300 000 0000</span>
          <span className="footer-link">📍 Quibdó, Chocó, Colombia</span>
        </div>
      </div>

      <hr className="footer-divider" />
      <p className="footer-copy">
        © 2025 DestinyChoco — Turismo responsable con el Chocó y sus comunidades.
      </p>
    </footer>
  )
}
