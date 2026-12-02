export default function ProductoDescripcion({ producto }) {
  return (
    <section className="card ferre-descripcion-completa"
      id="descripcion-producto">

      <h2>Descripción del producto</h2>

      <p>{producto.descripcion || 'Sin descripción disponible.'}</p>

      <div className="ferre-producto-especificaciones">
        <p>
          <strong>Referencia:</strong> {producto.idProducto}
        </p>
        <p>
          <strong>Disponibilidad:</strong> {
            producto.stock > 0 ? 'En inventario' : 'Agotado'
          }
        </p>
      </div>
    </section>
  )
}