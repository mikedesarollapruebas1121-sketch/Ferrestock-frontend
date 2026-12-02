import { useEffect, useState } from 'react'
import { listarProductosPaginados } from '../services/productoService.js'
import useProductos from './useProductos.js'

export default function useProductosAdmin() {
  const operaciones = useProductos(false)
  const [productos, setProductos] = useState([])
  const [pagina, setPagina] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('')
  const [estado, setEstado] = useState('todos')
  const [totalPaginas, setTotalPaginas] = useState(0)
  const [totalProductos, setTotalProductos] = useState(0)
  const [error, setError] = useState('')
  const [actualizacion, setActualizacion] = useState(0)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true
    setCargando(true)

    listarProductosPaginados(pagina, busqueda, categoria, estado)
      .then(datos => {
        if (!activo) return

        setProductos(datos.content)
        setTotalPaginas(datos.totalPages)
        setTotalProductos(datos.totalElements)
        setError('')

        if (pagina >= datos.totalPages && pagina > 0) {
          setPagina(Math.max(0, datos.totalPages - 1))
        }
      })
      .catch(() => {
        if (activo) setError('No se pudieron cargar los productos')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => { activo = false }
  }, [pagina, busqueda, categoria, estado, actualizacion])

  function cambiarFiltro(setFiltro, valor) {
    setFiltro(valor)
    setPagina(0)
  }

  async function guardar(datos, imagen) {
    const resultado = await operaciones.guardar(datos, imagen)

    if (resultado) setActualizacion(a => a + 1)

    return resultado
  }

  async function eliminar(id) {
    if (await operaciones.eliminar(id)) {
      setActualizacion(a => a + 1)
    }
  }

  return {
    productos, pagina, setPagina, totalPaginas, totalProductos,
    busqueda, categoria, estado, error, cargando,
    guardar, eliminar,
    mensaje: operaciones.mensaje,
    setMensaje: operaciones.setMensaje,
    cambiarBusqueda: valor => cambiarFiltro(setBusqueda, valor),
    cambiarCategoria: valor => cambiarFiltro(setCategoria, valor),
    cambiarEstado: valor => cambiarFiltro(setEstado, valor)
  }
}