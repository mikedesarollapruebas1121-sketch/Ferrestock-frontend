import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'

export default function InicioTemporada({ productos }) {
  const producto = productos.find(p =>
    p.nombre.toLowerCase().includes('taladro') && p.stock > 0
  ) || productos.find(p => p.stock > 0)

  if (!producto) return null

  return (
    <section className="ferre-temporada">
      <div className="ferre-temporada-contenido">
        <span>PRODUCTO DE TEMPORADA</span>
        <h2>Potencia para tus proyectos</h2>
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>
        <strong>${Number(producto.precio).toLocaleString('es-CO')}</strong>

        <Link className="btn ferre-temporada-btn"
          to={`/productos/${producto.idProducto}`}>
          Ver producto →
        </Link>
      </div>

      <div className="ferre-temporada-imagen">
        <ImagenProducto producto={producto} />
      </div>
    </section>
  )
}