import { getApiUrl } from '../Config/environment'

const API = `${getApiUrl()}/api/factura/`

export async function listarFacturas() {
  const respuesta = await fetch(API)

  if (!respuesta.ok)
    throw new Error('No se pudieron consultar las facturas')

  return respuesta.json()
}

export async function registrarFactura(productos, idUsuario, cliente) {
  const compra = {
    idUsuario,
    cliente,
    productos: productos.map(p => ({
      idProducto: p.idProducto,
      cantidad: p.cantidad
    }))
  }

  const respuesta = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(compra)
  })

  if (!respuesta.ok) {
    const error = await respuesta.json()
    throw new Error(
      error.message || 'No se pudo registrar la compra'
    )
  }

  return respuesta.json()
}

export async function consultarDetalleFactura(id) {
  const respuesta = await fetch(`${API}${id}/detalle`)

  if (!respuesta.ok)
    throw new Error('No se pudo consultar la factura')

  return respuesta.json()
}

export async function listarFacturasPaginadas(pagina) {
  const respuesta = await fetch(
    `${API}paginadas?pagina=${pagina}`
  )

  if (!respuesta.ok)
    throw new Error('No se pudieron consultar las facturas')

  return respuesta.json()
}