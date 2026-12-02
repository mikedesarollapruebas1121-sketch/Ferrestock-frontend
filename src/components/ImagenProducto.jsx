import { obtenerImagen } from '../services/productoService.js'

export default function ImagenProducto({ producto, className }) {
  function respaldo(evento) {
    const imagen = evento.currentTarget
    const anterior = `/${producto.idProducto}.jpg`

    if (imagen.getAttribute('src') === '/default.jpg') return

    imagen.src = imagen.getAttribute('src') === anterior
      ? '/default.jpg'
      : anterior
  }

  return (
    <img
      src={obtenerImagen(producto.idProducto)}
      alt={producto.nombre}
      className={className}
      onError={respaldo}
    />
  )
}