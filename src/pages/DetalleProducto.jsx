import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import useDetalleProducto from '../hooks/useDetalleProducto.js'
import useCategorias from '../hooks/useCategorias.js'
import SelectorCantidad from '../components/SelectorCantidad.jsx'
import Carrito from '../components/Carrito.jsx'
import ProductosRelacionados from '../components/ProductosRelacionados.jsx'
import ImagenProducto from '../components/ImagenProducto.jsx'
import ProductoDescripcion from '../components/ProductoDescripcion.jsx'

export default function DetalleProducto({
  carrito, agregar, aumentar, disminuir, eliminar, vaciar
}) {
  const { id } = useParams()
  const { producto, error } = useDetalleProducto(id)
  const categorias = useCategorias()
  const [cantidad, setCantidad] = useState(1)

  if (error) return <p>{error}</p>
  if (!producto) return <p>Cargando producto...</p>

  const categoria = categorias.find(c =>
    Number(c.idCategoria) === Number(producto.idCategoria)
  )

  const productoEnCarrito = carrito.find(p =>
    p.idProducto === producto.idProducto
  )

  const disponibles = Math.max(0,
    producto.stock - (productoEnCarrito?.cantidad || 0)
  )

  const cantidadValida = Math.min(cantidad, disponibles)

  return (
    <main className="container">
      <Link to="/catalogo">← Volver al catálogo</Link>

      <div className="ferre-shop">
        <section className="card ferre-detail">
          <ImagenProducto
            producto={producto}
            className="ferre-product-image"
          />

          <div>
            <span className="ferre-product-tag">
              {categoria?.nombre || 'Sin categoría'}
            </span>

            <h1>{producto.nombre}</h1>

            <p className="ferre-detalle-resumen">
              {producto.descripcion}
            </p>

            <a className="ferre-ver-detalles"
              href="#descripcion-producto">
              Leer descripción completa ↓
            </a>

            <p className="ferre-price">
              ${Number(producto.precio).toLocaleString('es-CO')}
            </p>

            <p>Stock disponible: {disponibles}</p>

            <SelectorCantidad
              cantidad={cantidadValida}
              setCantidad={setCantidad}
              stock={disponibles}
            />

            <p>
              Subtotal: ${(producto.precio * cantidadValida).toLocaleString('es-CO')}
            </p>

            <button className="btn btn-primary" type="button"
              onClick={() => {
                agregar(producto, cantidadValida)
                setCantidad(1)
              }}
              disabled={cantidadValida <= 0}>
              Agregar al carrito
            </button>
          </div>
        </section>

        <Carrito
          productos={carrito}
          onAumentar={aumentar}
          onDisminuir={disminuir}
          onEliminar={eliminar}
          onVaciar={vaciar}
          permitirCompra={false}
        />
      </div>

     <ProductoDescripcion producto={producto} />

      <ProductosRelacionados
        producto={producto}
        categorias={categorias}
        agregar={agregar}
        carrito={carrito}
      />
    </main>
  )
}