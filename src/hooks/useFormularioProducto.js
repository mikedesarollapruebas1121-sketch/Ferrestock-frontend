import { useState } from 'react'

const inicial = {
  nombre: '', descripcion: '', precio: '',
  stock: '', idCategoria: ''
}

export default function useFormularioProducto(guardarProducto) {
  const [datos, setDatos] = useState(inicial)
  const [imagen, setImagen] = useState(null)

  function cambio(evento) {
    const { name, value } = evento.target
    setDatos(actual => ({ ...actual, [name]: value }))
  }

  function editar(producto) {
    setDatos(producto)
    setImagen(null)
  }

  async function guardar(evento) {
    evento.preventDefault()

    const producto = {
      ...datos,
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      idCategoria: Number(datos.idCategoria)
    }

    const resultado = await guardarProducto(producto, imagen)

    if (resultado?.imagenGuardada) cancelar()
    else if (resultado) setDatos(resultado.producto)
  }

  function cancelar() {
    setDatos(inicial)
    setImagen(null)
  }

  return {
    datos, cambio, editar, guardar,
    cancelar, imagen, setImagen
  }
}