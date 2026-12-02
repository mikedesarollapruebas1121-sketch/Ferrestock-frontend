import { useEffect, useState } from 'react'

export default function ImagenProductoForm({ imagen, setImagen }) {
  const [vistaPrevia, setVistaPrevia] = useState('')

  useEffect(() => {
    if (!imagen) {
      setVistaPrevia('')
      return
    }

    const url = URL.createObjectURL(imagen)
    setVistaPrevia(url)

    return () => URL.revokeObjectURL(url)
  }, [imagen])

  function seleccionar(evento) {
    const archivo = evento.target.files[0]

    if (archivo && archivo.size > 5 * 1024 * 1024) {
      alert('La imagen no puede superar los 5 MB')
      evento.target.value = ''
      setImagen(null)
      return
    }

    setImagen(archivo || null)
  }

  return (
    <div className="form-group full">
      <label htmlFor="imagen">Imagen del producto</label>
      <input id="imagen" type="file"
        accept="image/jpeg,image/png"
        onChange={seleccionar} />
      {vistaPrevia && (
        <img src={vistaPrevia} alt="Vista previa"
          className="ferre-imagen-previa" />
      )}
    </div>
  )
}