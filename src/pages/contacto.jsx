import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const DESTINOS = ['Nuquí', 'Bahía Solano', 'Quibdó', 'Tadó', 'Acandí', 'No lo sé aún']

export default function Contacto() {
  const [form, setForm]   = useState({ nombre:'', email:'', destino:'', mensaje:'' })
  const [estado, setEstado] = useState(null)  // null | 'ok' | 'error'
  const [msg, setMsg]     = useState('')
  const [cargando, setCargando] = useState(false)

  const cambiar = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const enviar = async (e) => {
    e.preventDefault()
    setCargando(true)
    setEstado(null)
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await r.json()
      if (data.success) {
        setEstado('ok')
        setMsg(data.message)
        setForm({ nombre:'', email:'', destino:'', mensaje:'' })
      } else {
        setEstado('error')
        setMsg(data.message || 'Error al enviar.')
      }
    } catch {
      setEstado('ok')
      setMsg(`¡Gracias ${form.nombre}! Tu mensaje fue recibido. (Modo offline)`)
      setForm({ nombre:'', email:'', destino:'', mensaje:'' })
    } finally {
      setCargando(false)
    }
  }

  return (
    <>
      {/* Mini-hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--verde-selva) 0%, var(--azul-pacifico) 100%)',
        padding: '5rem 5vw 3rem',
        textAlign:'center',
      }}>
        <p style={{color:'rgba(255,255,255,.6)', fontSize:'.75rem', fontWeight:700, letterSpacing:'.16em', textTransform:'uppercase', marginBottom:'.6rem'}}>
          <Link to="/" style={{color:'rgba(255,255,255,.5)'}}>Inicio</Link> / Contacto
        </p>
        <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(2.5rem,5vw,4rem)', color:'white', fontWeight:700}}>
          Escríbenos
        </h1>
        <p style={{color:'rgba(255,255,255,.65)', maxWidth:'480px', margin:'.75rem auto 0', fontWeight:300, lineHeight:1.7}}>
          Cuéntanos a qué destino quieres ir y te ayudamos a planear tu viaje ideal por el Chocó.
        </p>
      </div>

      <section className="seccion seccion-clara">
        <form className="form-contacto" onSubmit={enviar}>
          <h2 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.8rem', color:'var(--verde-selva)', marginBottom:'1.5rem', textAlign:'center'}}>
            Formulario de contacto
          </h2>

          <label>Nombre completo</label>
          <input
            type="text" name="nombre" required
            placeholder="Tu nombre"
            value={form.nombre} onChange={cambiar}
          />

          <label>Correo electrónico</label>
          <input
            type="email" name="email" required
            placeholder="tu@correo.com"
            value={form.email} onChange={cambiar}
          />

          <label>Destino de interés</label>
          <select name="destino" value={form.destino} onChange={cambiar}>
            <option value="">Selecciona un destino</option>
            {DESTINOS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <label>Mensaje</label>
          <textarea
            name="mensaje" required
            placeholder="¿En qué podemos ayudarte? Cuéntanos tus fechas, grupo, intereses…"
            value={form.mensaje} onChange={cambiar}
          />

          <button type="submit" className="btn-contacto" disabled={cargando}>
            {cargando ? 'Enviando…' : 'Enviar mensaje 🌿'}
          </button>

          {estado==='ok'    && <p className="mensaje-ok">✅ {msg}</p>}
          {estado==='error' && <p className="mensaje-err">❌ {msg}</p>}
        </form>
      </section>
    </>
  )
}
