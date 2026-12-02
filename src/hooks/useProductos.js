import { useEffect, useState } from 'react'
import * as api from '../services/productoService.js'

export default function useProductos(cargaCompleta = true) {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState(null)

  async function cargar() {
    if (!cargaCompleta) return

    try {
      setProductos(await api.listarProductos())
      setError('')
    } catch {
      setError('No se pudieron cargar los productos')
    }
  }

  useEffect(() => { cargar() }, [cargaCompleta])

  async function guardar(datos, imagen) {
    let producto

    try {
      producto = datos.idProducto
        ? await api.actualizarProducto(datos.idProducto, datos)
        : await api.crearProducto(datos)
    } catch {
      setMensaje({
        tipo: 'error',
        titulo: 'Error al guardar',
        texto: 'No se pudo guardar el producto'
      })

      return null
    }

    try {
      if (imagen) await api.subirImagen(producto.idProducto, imagen)

      await cargar()

      setMensaje({
        tipo: 'exito',
        titulo: datos.idProducto
          ? 'Producto actualizado'
          : 'Producto registrado',
        texto: producto.nombre
      })

      return { producto, imagenGuardada: true }
    } catch {
      await cargar()

      setMensaje({
        tipo: 'error',
        titulo: 'Error al subir imagen',
        texto: 'Producto guardado, pero no se pudo subir la imagen'
      })

      return { producto, imagenGuardada: false }
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Eliminar producto?')) return false

    try {
      await api.eliminarProducto(id)
      await cargar()

      setMensaje({
        tipo: 'exito',
        titulo: 'Producto eliminado',
        texto: 'El producto se eliminó correctamente'
      })

      return true
    } catch {
      setMensaje({
        tipo: 'error',
        titulo: 'Error al eliminar',
        texto: 'No se pudo eliminar el producto'
      })

      return false
    }
  }

  return {
    productos, error, guardar, eliminar,
    mensaje, setMensaje
  }
}