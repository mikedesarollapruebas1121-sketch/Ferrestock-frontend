import { getApiUrl } from '../Config/environment'

const API = `${getApiUrl()}/api/dashboard/`

export async function consultarDashboard() {
  const respuesta = await fetch(API)

  if (!respuesta.ok)
    throw new Error('No se pudo consultar el dashboard')

  return respuesta.json()
}