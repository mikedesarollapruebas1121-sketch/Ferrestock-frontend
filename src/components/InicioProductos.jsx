import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductoCard from './ProductoCard.jsx'

export default function InicioProductos({
  productos, categorias, agregar, carrito
}) {
  const carrusel = useRef(null)
  const destacados = productos.filter(p => p.stock > 0)

  function mover(direccion) {
    const lista = carrusel.current
    const tarjeta = lista?.firstElementChild

    if (!tarjeta) return

    lista.scrollBy({
      left: direccion * (tarjeta.offsetWidth + 20),
      behavior: 'smooth'
    })
  }

  useEffect(() => {
    const intervalo = setInterval(() => {
      const lista = carrusel.current

      if (!lista || lista.matches(':hover')) return

      const final = lista.scrollLeft + lista.clientWidth
        >= lista.scrollWidth - 5

      if (final) {
        lista.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        mover(1)
      }
    }, 5000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <section className="card">
      <div className="ferre-inicio-heading">
        <h2>Productos destacados</h2>
        <Link className="btn btn-secondary" to="/catalogo">
          Ver todos →
        </Link>
      </div>

      <div className="ferre-productos-carrusel">
        <button className="ferre-flecha"
          aria-label="Productos anteriores"
          onClick={() => mover(-1)}>❮</button>

        <div className="ferre-inicio-productos" ref={carrusel}>
          {destacados.map(p => (
            <ProductoCard
              key={p.idProducto}
              producto={p}
              categorias={categorias}
              agregar={agregar}
              carrito={carrito}
            />
          ))}
        </div>

        <button className="ferre-flecha"
          aria-label="Productos siguientes"
          onClick={() => mover(1)}>❯</button>
      </div>
    </section>
  )
}