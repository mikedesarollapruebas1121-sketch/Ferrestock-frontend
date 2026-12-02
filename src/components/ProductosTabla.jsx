import ProductoFila from './ProductoFila.jsx'

export default function ProductosTabla({
  productos, categorias, editar, eliminar
}) {
  return (
    <div className="ferre-admin-lista">
      <table className="ferre-tabla">
        <thead>
          <tr>
            <th>Referencia</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map(producto => (
            <ProductoFila key={producto.idProducto}
              producto={producto}
              categorias={categorias}
              editar={editar}
              eliminar={eliminar} />
          ))}
        </tbody>
      </table>

      {productos.length === 0 &&
        <p className="ferre-sin-productos">
          No se encontraron productos.
        </p>}
    </div>
  )
}