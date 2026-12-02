import { useRef, useEffect } from 'react'

export default function CategoriasCarrusel({
  categorias, seleccionada, seleccionar, automatico = false
}) {
  const carrusel = useRef(null)
  const arrastre = useRef({
    activo: false, inicio: 0, scroll: 0, movido: false
  })

  function mover(direccion) {
    const lista = carrusel.current
    const tarjeta = lista?.querySelector('.ferre-category')

    if (!tarjeta) return

    lista.scrollBy({
      left: direccion * (tarjeta.offsetWidth + 12),
      behavior: 'smooth'
    })
  }

  useEffect(() => {
    if (!automatico) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return

    const intervalo = setInterval(() => {
      const lista = carrusel.current

      if (!lista || lista.matches(':hover') ||
        lista.matches(':focus-within') || arrastre.current.activo)
        return

      const final = lista.scrollLeft + lista.clientWidth
        >= lista.scrollWidth - 5

      if (final) {
        lista.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        mover(1)
      }
    }, 4500)

    return () => clearInterval(intervalo)
  }, [automatico])

  function iniciarArrastre(e) {
    if (e.button !== 0) return

    arrastre.current = {
      activo: true,
      inicio: e.clientX,
      scroll: carrusel.current.scrollLeft,
      movido: false
    }
  }

  function arrastrar(e) {
    if (!arrastre.current.activo) return

    const distancia = e.clientX - arrastre.current.inicio

    if (Math.abs(distancia) > 5) {
      arrastre.current.movido = true
      carrusel.current.classList.add('arrastrando')
      carrusel.current.scrollLeft = arrastre.current.scroll - distancia
    }
  }

  function finalizarArrastre() {
    arrastre.current.activo = false
    carrusel.current.classList.remove('arrastrando')
  }

  function elegirCategoria(id) {
    if (!arrastre.current.movido) seleccionar(id)
  }

  function imagenRespaldo(evento, idCategoria) {
    const imagen = evento.currentTarget

    if (imagen.src.endsWith('/default.jpg')) return

    imagen.src = imagen.src.endsWith('.jpg')
      ? `/categorias/${idCategoria}.png`
      : '/default.jpg'
  }

  return (
    <section className="card ferre-categories">
      <h2>Categorías de Ferretería</h2>

      <div className="ferre-carrusel">
        <button className="ferre-flecha" type="button"
          aria-label="Categorías anteriores"
          onClick={() => mover(-1)}>
          ❮
        </button>

        <div className="ferre-category-list"
          ref={carrusel}
          onMouseDown={iniciarArrastre}
          onMouseMove={arrastrar}
          onMouseUp={finalizarArrastre}
          onMouseLeave={finalizarArrastre}>

          <button
            className={`ferre-category ${seleccionada === null ? 'active' : ''}`}
            onClick={() => elegirCategoria(null)}>
            <img src="/default.jpg" alt="Todas" draggable={false} />
            <span>Todas</span>
          </button>

          {categorias.map(categoria => (
            <button
              key={categoria.idCategoria}
              className={`ferre-category ${seleccionada === categoria.idCategoria ? 'active' : ''}`}
              onClick={() => elegirCategoria(categoria.idCategoria)}>

              <img
                src={`/categorias/${categoria.idCategoria}.jpg`}
                alt={categoria.nombre}
                draggable={false}
                onError={e => imagenRespaldo(e, categoria.idCategoria)}
              />

              <span>{categoria.nombre}</span>
            </button>
          ))}
        </div>

        <button className="ferre-flecha" type="button"
          aria-label="Categorías siguientes"
          onClick={() => mover(1)}>
          ❯
        </button>
      </div>
    </section>
  )
}