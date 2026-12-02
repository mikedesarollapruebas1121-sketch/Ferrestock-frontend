const API = 'http://localhost:8080/api/dashboard/'

export async function consultarDashboard() {
  const respuesta = await fetch(API)

  if (!respuesta.ok)
    throw new Error('No se pudo consultar el dashboard')

  return respuesta.json()
}