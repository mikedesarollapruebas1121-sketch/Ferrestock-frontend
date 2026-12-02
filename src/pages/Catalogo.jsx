import { useState } from 'react'
import ProductoCard from '../components/ProductoCard.jsx'
import CategoriasCarrusel from '../components/CategoriasCarrusel.jsx'
import FiltrosProductos from '../components/FiltrosProductos.jsx'
import useProductos from '../hooks/useProductos.js'
import useCategorias from '../hooks/useCategorias.js'

export default function Catalogo({
  agregar, carrito, busqueda, seleccionada, seleccionar
}) {
  const { productos, error } = useProductos()
  const categorias = useCategorias()
  const [precio, setPrecio] = useState('todos')

  const filtrados = productos.filter(p =>
    (seleccionada === null ||
      Number(p.idCategoria) === Number(seleccionada)) &&
    p.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()) &&
    (precio === 'todos' ||
      (precio === 'bajo' && p.precio < 50000) ||
      (precio === 'medio' && p.precio >= 50000 && p.precio <= 100000) ||
      (precio === 'alto' && p.precio > 100000))
  )

  return (
    <main className="container ferre-main">
      <CategoriasCarrusel
        categorias={categorias}
        seleccionada={seleccionada}
        seleccionar={seleccionar}
      />

      <div className="ferre-catalogo">
        <FiltrosProductos
          precio={precio}
          setPrecio={setPrecio}
        />

        <section>
          <h2>Catálogo de productos</h2>

          {error && <p className="ferre-error">{error}</p>}

          <div className="ferre-products">
            {filtrados.map(producto => (
              <ProductoCard
                key={producto.idProducto}
                producto={producto}
                categorias={categorias}
                agregar={agregar}
                carrito={carrito}
              />
            ))}
          </div>

          {filtrados.length === 0 &&
            <p>No se encontraron productos.</p>}
        </section>
      </div>
    </main>
  )
}