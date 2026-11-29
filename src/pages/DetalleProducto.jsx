import { useParams } from 'react-router-dom'
import useDetalleProducto from '../hooks/useDetalleProducto.js'

export default function DetalleProducto() {
  const { id } = useParams()
  const { producto, error } = useDetalleProducto(id)

  if (error) return <p>{error}</p>
  if (!producto) return <p>Cargando producto...</p>

  return (
    <main className="container">
      <section className="card ferre-detail">
        <img
          src={`/${producto.idProducto}.jpg`}
          alt={producto.nombre}
        />

        <div>
          <h1>{producto.nombre}</h1>
          <p>{producto.descripcion}</p>
          <p className="ferre-price">
            ${Number(producto.precio).toLocaleString('es-CO')}
          </p>
          <p>Stock disponible: {producto.stock}</p>
        </div>
      </section>
    </main>
  )
}