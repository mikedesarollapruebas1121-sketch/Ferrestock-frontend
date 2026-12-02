import { useState } from 'react'
import { registrarFactura } from '../services/facturaService'
import CarritoItem from './CarritoItem.jsx'
import FormularioCompra from './FormularioCompra.jsx'
import { Link } from 'react-router-dom'

export default function Carrito({
  productos,
  onAumentar,
  onDisminuir,
  onEliminar,
  onVaciar,
  permitirCompra = true,
  idUsuario = 1
}) {
  const [comprando, setComprando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [esError, setEsError] = useState(false)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const total = productos.reduce((suma, p) => suma + Number(p.precio) * p.cantidad, 0)
  const cantidad = productos.reduce((suma, p) => suma + p.cantidad, 0)

  async function finalizarCompra(cliente) {
    setComprando(true)
    setMensaje('')
    setEsError(false)

    try {
      const factura = await registrarFactura(productos, idUsuario, cliente)

      setMensaje(`Compra registrada. Factura #${factura.idFactura}`)
      setMostrarFormulario(false)
      onVaciar()

    } catch (error) {
      setEsError(true)
      setMensaje(error.message)

    } finally {
      setComprando(false)
    }
  }

  return (
    <section className="card ferre-cart">
      <div className="ferre-cart-heading">
        <h2>Carrito</h2>
        <span>{cantidad} items</span>
      </div>

      {productos.length === 0 &&
        <p className="ferre-cart-empty">El carrito está vacío.</p>}

      <ul className="ferre-cart-list">
        {productos.map(p => (
          <CarritoItem key={p.idProducto} producto={p}
            aumentar={onAumentar} disminuir={onDisminuir}
            eliminar={onEliminar} comprando={comprando} />
        ))}
      </ul>

      <div className="ferre-total">
        <strong>Total</strong>
        <strong>${total.toLocaleString('es-CO')}</strong>
      </div>

      {productos.length > 0 && !mostrarFormulario && (
        <div className="actions">
          {permitirCompra && (
            <button className="btn btn-primary" type="button"
              onClick={() => {
                setMensaje('')
                setMostrarFormulario(true)
              }}>
              Realizar pedido
            </button>
          )}
          
          
          {!permitirCompra && (
          <Link className="btn btn-primary" to="/carrito">
            Finalizar compra
          </Link>
        )}

          <button className="btn btn-secondary" type="button"
            onClick={onVaciar}>
            Vaciar carrito
          </button>
        </div>
      )}

      {permitirCompra && mostrarFormulario && productos.length > 0 && (
        <FormularioCompra
          confirmar={finalizarCompra}
          cancelar={() => {
            setMostrarFormulario(false)
            setMensaje('')
          }}
          comprando={comprando}
        />
      )}

      {mensaje && (
        <p className={`ferre-note ${esError ? 'ferre-error' : 'ferre-exito'}`}
          role={esError ? 'alert' : 'status'}>
          {mensaje}
        </p>
      )}
    </section>
  )
}