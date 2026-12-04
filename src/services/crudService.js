import { getApiUrl } from '../Config/environment'

export default function crudService(recurso) {
  const API = `${getApiUrl()}/api/${recurso}/`

  async function peticion(ruta = '', metodo = 'GET', datos) {
    const respuesta = await fetch(API + ruta, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: datos ? JSON.stringify(datos) : undefined
    })

    if (!respuesta.ok)
      throw new Error(`No se pudo completar la operación de ${recurso}`)

    if (respuesta.status === 204) return null

    return respuesta.json()
  }

  return {
    listar: () => peticion(),
    crear: datos => peticion('', 'POST', datos),
    actualizar: (id, datos) => peticion(id, 'PUT', datos),
    eliminar: id => peticion(id, 'DELETE')
  }
}