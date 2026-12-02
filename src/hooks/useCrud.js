import { useState, useEffect } from 'react'

export default function useCrud(servicio) {
  const [registros, setRegistros] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    servicio.listar()
      .then(setRegistros)
      .catch(error => setError(error.message))
  }, [servicio])

  async function guardar(datos, id) {
    setError('')
    try {
      if (id) await servicio.actualizar(id, datos)
      else await servicio.crear(datos)

      setRegistros(await servicio.listar())
      return true
    } catch (error) {
      setError(error.message)
      return false
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Deseas eliminar este registro?')) return

    setError('')
    try {
      await servicio.eliminar(id)
      setRegistros(await servicio.listar())
    } catch {
      setError('No se pudo eliminar el registro. Verifica si tiene datos asociados.')
    }
  }

  return { registros, error, guardar, eliminar }
}