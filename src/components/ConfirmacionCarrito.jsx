import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'

export default function ConfirmacionCarrito({ producto, cerrar }) {
  const subtotal = Number(producto.precio) * producto.cantidad

  return (
    <div className="ferre-modal-fondo" onClick={cerrar}>
      <section className="ferre-modal-carrito"
        role="dialog" aria-modal="true"
        aria-labelledby="titulo-confirmacion"
        onClick={e => e.stopPropagation()}>

        <button className="ferre-modal-cerrar"
          aria-label="Cerrar" onClick={cerrar}>×</button>

        <h2 id="titulo-confirmacion">✓ Producto agregado al carrito</h2>

        <div className="ferre-modal-producto">
          <ImagenProducto producto={producto} />

          <div>
            <h3>{producto.nombre}</h3>
            <p>{producto.descripcion}</p>
            <p>Cantidad: {producto.cantidad}</p>
            <strong>${subtotal.toLocaleString('es-CO')}</strong>
          </div>
        </div>

        <div className="ferre-modal-acciones">
          <Link className="btn btn-primary" to="/carrito" onClick={cerrar}>
            Finalizar compra →
          </Link>

          <button className="btn btn-secondary" onClick={cerrar}>
            Seguir comprando
          </button>
        </div>
      </section>
    </div>
  )
}