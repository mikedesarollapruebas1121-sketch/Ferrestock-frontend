import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'

export default function ProductoCard({
  producto, categorias, editar, eliminar, agregar,
  administrar = false, carrito = []
}) {
  const idCategoria = producto.categoria?.idCategoria ?? producto.idCategoria
  const categoria = categorias.find(c =>
    Number(c.idCategoria) === Number(idCategoria)
  )

  const productoEnCarrito = carrito.find(p =>
    p.idProducto === producto.idProducto
  )

  const disponibles = Math.max(0,
    producto.stock - (productoEnCarrito?.cantidad || 0)
  )

  return (
    <article className="card ferre-product">
      <div className="ferre-product-media">
        <span className="ferre-product-tag">
          {categoria?.nombre || 'Sin categoría'}
        </span>

        <Link to={`/productos/${producto.idProducto}`}>
          <ImagenProducto
            producto={producto}
            className="ferre-product-image"
          />
        </Link>
      </div>

      <Link to={`/productos/${producto.idProducto}`}>
        <h3>{producto.nombre}</h3>
      </Link>

      <p className="ferre-producto-descripcion">
        {producto.descripcion}
      </p>

      <Link className="ferre-ver-detalles"
        to={`/productos/${producto.idProducto}`}>
        Ver detalles →
      </Link>

      <p className="ferre-price">
        ${Number(producto.precio).toLocaleString('es-CO')}
      </p>

      <p>Stock disponible: {administrar ? producto.stock : disponibles}</p>

      {!administrar && (
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => agregar(producto)}
          disabled={disponibles <= 0}
        >
          {disponibles > 0
            ? 'Agregar al carrito'
            : 'Sin unidades disponibles'}
        </button>
      )}

      {administrar && (
        <div className="actions">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => editar(producto)}
          >
            Editar
          </button>

          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => eliminar(producto.idProducto)}
          >
            Eliminar
          </button>
        </div>
      )}
    </article>
  )
}