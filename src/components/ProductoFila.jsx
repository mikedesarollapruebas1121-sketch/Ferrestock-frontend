import ImagenProducto from './ImagenProducto.jsx'

export default function ProductoFila({
  producto, categorias, editar, eliminar
}) {
  const categoria = categorias.find(c =>
    Number(c.idCategoria) === Number(producto.idCategoria)
  )

  const estado = producto.stock === 0
    ? 'agotado' : producto.stock <= 5 ? 'bajo' : 'disponible'

  return (
    <tr>
      <td>#{producto.idProducto}</td>
      <td>
        <div className="ferre-admin-producto">
          <ImagenProducto producto={producto} />
          <strong>{producto.nombre}</strong>
        </div>
      </td>
      <td>{categoria?.nombre || 'Sin categoría'}</td>
      <td>${Number(producto.precio).toLocaleString('es-CO')}</td>
      <td>
        <span className={`ferre-stock ${estado}`}>
          {producto.stock}
        </span>
      </td>
      <td>
        <div className="actions">
          <button className="btn btn-secondary"
            onClick={() => editar(producto)}>Editar</button>
          <button className="btn btn-danger"
            onClick={() => eliminar(producto.idProducto)}>
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  )
}