import { useState, useEffect } from 'react'
import {
  listarFacturasPaginadas,
  consultarDetalleFactura
} from '../services/facturaService.js'

export default function useFacturas() {
  const [facturas, setFacturas] = useState([])
  const [detalle, setDetalle] = useState(null)
  const [error, setError] = useState('')
  const [pagina, setPagina] = useState(0)
  const [totalPaginas, setTotalPaginas] = useState(0)
  const [totalFacturas, setTotalFacturas] = useState(0)

  useEffect(() => {
    setError('')
    setDetalle(null)

    listarFacturasPaginadas(pagina)
      .then(datos => {
        setFacturas(datos.content)
        setTotalPaginas(datos.totalPages)
        setTotalFacturas(datos.totalElements)
      })
      .catch(error => setError(error.message))
  }, [pagina])

  async function consultarDetalle(id) {
    setError('')
    setDetalle(null)

    try {
      setDetalle(await consultarDetalleFactura(id))
    } catch (error) {
      setError(error.message)
    }
  }

  function cerrarDetalle() {
    setDetalle(null)
  }

  return {
    facturas, detalle, error,
    consultarDetalle, cerrarDetalle,
    pagina, setPagina, totalPaginas, totalFacturas
  }
}