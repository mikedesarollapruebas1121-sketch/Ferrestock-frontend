import { useState, useEffect } from 'react'
import { obtenerProducto } from '../services/productoService.js'

export default function useDetalleProducto(id) {
  const [producto, setProducto] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerProducto(id)
      .then(setProducto)
      .catch(error => setError(error.message))
  }, [id])

  return { producto, error }
}