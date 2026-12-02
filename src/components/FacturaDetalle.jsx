import { useEffect, useRef } from 'react'

export default function FacturaDetalle({ detalle, cerrar }) {
  const { factura, cliente, productos } = detalle
  const referencia = useRef(null)

  useEffect(() => {
    referencia.current.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }, [factura.idFactura])

  return (
    <section className="card ferre-factura-detalle" ref={referencia}>
      <div className="ferre-factura-heading">
        <h2>Factura #{factura.idFactura}</h2>
        <button className="btn btn-secondary" onClick={cerrar}>
          Cerrar detalle
        </button>
      </div>

      <p>Fecha: {factura.fecha}</p>

      <div className="ferre-factura-cliente">
        <h3>Datos del comprador</h3>
        <p><strong>Nombre:</strong> {cliente.nombre}</p>
        <p><strong>Documento:</strong> {cliente.documento}</p>
        <p><strong>Teléfono:</strong> {cliente.telefono}</p>
      </div>

      <table className="ferre-tabla">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio unitario</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p, i) => (
            <tr key={i}>
              <td>{p.nombre}</td>
              <td>{p.cantidad}</td>
              <td>${Number(p.precioUnitario).toLocaleString('es-CO')}</td>
              <td>${Number(p.subtotal).toLocaleString('es-CO')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ferre-total">
        <strong>Total factura</strong>
        <strong>${Number(factura.total).toLocaleString('es-CO')}</strong>
      </div>
    </section>
  )
}