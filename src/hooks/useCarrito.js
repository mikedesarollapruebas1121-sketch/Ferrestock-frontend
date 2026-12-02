import { useState } from 'react'

export default function useCarrito() {
  const [carrito, setCarrito] = useState([])
  const [mensaje, setMensaje] = useState(null)
  const [confirmacion, setConfirmacion] = useState(null)
  const [animacion, setAnimacion] = useState(0)

  function agregar(producto, cantidad = 1) {
    const existe = carrito.find(p => p.idProducto === producto.idProducto)
    const cantidadActual = existe ? existe.cantidad : 0

    if (cantidad <= 0 || cantidadActual + cantidad > producto.stock)
      return

    setCarrito(actual => existe
      ? actual.map(p => p.idProducto === producto.idProducto
        ? { ...p, cantidad: p.cantidad + cantidad } : p)
      : [...actual, { ...producto, cantidad }])

    if (carrito.length === 0) {
      setMensaje(null)
      setConfirmacion({ ...producto, cantidad })
    } else {
      setMensaje({ producto: producto.nombre })
    }

    setAnimacion(actual => actual + 1)
  }

  function aumentar(id) {
    setCarrito(actual => actual.map(p =>
      p.idProducto === id && p.cantidad < p.stock
        ? { ...p, cantidad: p.cantidad + 1 } : p))
  }

  function disminuir(id) {
    setCarrito(actual => actual
      .map(p => p.idProducto === id
        ? { ...p, cantidad: p.cantidad - 1 } : p)
      .filter(p => p.cantidad > 0))
  }

  function eliminar(id) {
    setCarrito(actual => actual.filter(p => p.idProducto !== id))
  }

  function vaciar() {
    setCarrito([])
    setConfirmacion(null)
    setMensaje(null)
  }

  function cerrarConfirmacion() {
    setConfirmacion(null)
  }

  return {
    carrito, agregar, aumentar, disminuir,
    eliminar, vaciar, mensaje, setMensaje,
    confirmacion, cerrarConfirmacion, animacion
  }
}