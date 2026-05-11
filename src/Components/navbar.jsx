import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const DESTINOS_NAV = [
  { slug: 'nuqui',        nombre: 'Nuquí' },
  { slug: 'bahia-solano', nombre: 'Bahía Solano' },
  { slug: 'quibdo',       nombre: 'Quibdó' },
  { slug: 'tado',         nombre: 'Tadó' },
  { slug: 'acandi',       nombre: 'Acandí' },
  { slug: 'medio-atrato', nombre: 'Medio Atrato' },
  { slug: 'unguia',       nombre: 'Unguía' },
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => { setAbierto(false) }, [pathname])

  return (
    <nav className="nav-destinychoco" style={scrolled ? { padding: '.5rem 2.5rem' } : {}}>
      <Link to="/" className="nav-logo">Destiny<span>Choco</span></Link>

      <button className="nav-toggle" onClick={() => setAbierto(a => !a)} aria-label="Menú">
        {abierto ? '✕' : '☰'}
      </button>

      <ul className={`nav-links${abierto ? ' abierto' : ''}`}>
        <li><Link to="/" className={pathname === '/' ? 'activo' : ''}>Inicio</Link></li>
        {DESTINOS_NAV.map(d => (
          <li key={d.slug}>
            <Link
              to={`/destino/${d.slug}`}
              className={pathname === `/destino/${d.slug}` ? 'activo' : ''}
            >
              {d.nombre}
            </Link>
          </li>
        ))}
        <li><Link to="/contacto" className={pathname === '/contacto' ? 'activo' : ''}>Contacto</Link></li>
      </ul>
    </nav>
  )
}
