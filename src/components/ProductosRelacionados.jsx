import ProductoCard from './ProductoCard.jsx'
import useProductos from '../hooks/useProductos.js'

export default function ProductosRelacionados({
  producto, categorias, agregar, carrito
}) {
  const { productos } = useProductos()

  const relacionados = productos.filter(p =>
    Number(p.idCategoria) === Number(producto.idCategoria) &&
    p.idProducto !== producto.idProducto
  )

  if (relacionados.length === 0) return null

  return (
    <section className="ferre-relacionados">
      <h2>Productos relacionados</h2>

      <div className="ferre-products">
        {relacionados.map(p => (
          <ProductoCard
            key={p.idProducto}
            producto={p}
            categorias={categorias}
            agregar={agregar}
            carrito={carrito}
          />
        ))}
      </div>
    </section>
  )
}