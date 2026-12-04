
import { useEffect, useState } from 'react'
import { getApiUrl } from '../Config/environment'

export default function useCategorias() {
  const [categorias, setCategorias] = useState([])

  useEffect(() => {
    fetch(`${getApiUrl()}/api/categoria/`)
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error('Error de categorías')
        return respuesta.json()
      })
      .then(setCategorias)
      .catch(console.error)
  }, [])

  return categorias
}
