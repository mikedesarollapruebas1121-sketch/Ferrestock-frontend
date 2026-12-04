import { getApiUrl } from '../Config/environment'

const API = `${getApiUrl()}/api/producto/`

async function peticion(ruta = '', metodo = 'GET', datos) {
  const respuesta = await fetch(API + ruta, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    ...(datos && { body: JSON.stringify(datos) })
  })
  if (!respuesta.ok) throw new Error('Error en productos')
  return respuesta.status === 204 ? null : respuesta.json()
}

export const listarProductos = () => peticion()
export const obtenerProducto = (id) => peticion(id)
export const crearProducto = (datos) => peticion('', 'POST', datos)
export const actualizarProducto = (id, datos) =>
  peticion(id, 'PUT', datos)
export const eliminarProducto = (id) => peticion(id, 'DELETE')

export async function subirImagen(id, archivo) {
  const datos = new FormData()
  datos.append('archivo', archivo)

  const respuesta = await fetch(`${API}${id}/imagen`, {
    method: 'POST',
    body: datos
  })

  if (!respuesta.ok) throw new Error('No se pudo subir la imagen')
}

export const obtenerImagen = (id) => `${API}${id}/imagen`

export function listarProductosPaginados(
  pagina = 0, busqueda = '', categoria = '', estado = 'todos'
) {
  const parametros = new URLSearchParams({
    pagina, busqueda, estado
  })

  if (categoria) parametros.set('categoria', categoria)

  return peticion(`paginados?${parametros}`)
}