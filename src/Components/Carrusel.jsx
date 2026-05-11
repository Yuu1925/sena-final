import React, { useState, useEffect, useCallback } from 'react'

export default function Carrusel({ imagenes = [], altBase = 'Imagen' }) {
  const [actual, setActual] = useState(0)

  const siguiente = useCallback(() => {
    setActual(i => (i + 1) % imagenes.length)
  }, [imagenes.length])

  const anterior = () => setActual(i => (i - 1 + imagenes.length) % imagenes.length)

  // Avance automático cada 4 segundos
  useEffect(() => {
    if (imagenes.length < 2) return
    const id = setInterval(siguiente, 4000)
    return () => clearInterval(id)
  }, [siguiente, imagenes.length])

  if (!imagenes.length) return null

  return (
    <div className="carrusel-wrap">
      <img
        src={imagenes[actual]}
        alt={`${altBase} ${actual + 1}`}
        className="carrusel-img"
        loading="lazy"
      />

      {imagenes.length > 1 && (
        <>
          <button className="carrusel-ctrl prev" onClick={anterior} aria-label="Anterior">‹</button>
          <button className="carrusel-ctrl next" onClick={siguiente} aria-label="Siguiente">›</button>

          <div className="carrusel-dots">
            {imagenes.map((_, i) => (
              <button
                key={i}
                className={`carrusel-dot${i === actual ? ' activo' : ''}`}
                onClick={() => setActual(i)}
                aria-label={`Ir a imagen ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
