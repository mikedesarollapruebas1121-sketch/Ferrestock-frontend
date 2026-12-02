import { useState, useEffect } from 'react'
import InicioBanner from './InicioBanner.jsx'
import InicioTemporada from './InicioTemporada.jsx'

export default function InicioCarrusel({ productos }) {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const total = productos.some(p => p.stock > 0) ? 2 : 1

  function mover(direccion) {
    setActual(a => (a + direccion + total) % total)
  }

  useEffect(() => {
    if (pausado || total === 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalo = setInterval(() => {
      setActual(a => (a + 1) % total)
    }, 2900)

    return () => clearInterval(intervalo)
  }, [pausado, total])

  return (
    <div className="ferre-banner-carrusel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPausado(false)
      }}>

      <div className="ferre-banner-slide" key={actual % total}>
        {actual % total === 0
          ? <InicioBanner />
          : <InicioTemporada productos={productos} />}
      </div>

      {total > 1 && (
        <>
          <button className="ferre-banner-flecha anterior"
            aria-label="Banner anterior"
            onClick={() => mover(-1)}>❮</button>

          <button className="ferre-banner-flecha siguiente"
            aria-label="Banner siguiente"
            onClick={() => mover(1)}>❯</button>

          <div className="ferre-banner-indicadores">
            {[0, 1].map(i => (
              <button key={i}
                aria-label={`Mostrar banner ${i + 1}`}
                className={actual === i ? 'active' : ''}
                onClick={() => setActual(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}