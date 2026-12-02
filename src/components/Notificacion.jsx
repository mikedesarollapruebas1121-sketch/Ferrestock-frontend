import { useEffect } from 'react'

export default function Notificacion({ mensaje, cerrar }) {
  useEffect(() => {
    if (!mensaje) return

    const tiempo = setTimeout(cerrar, 3000)
    return () => clearTimeout(tiempo)
  }, [mensaje, cerrar])

  if (!mensaje) return null

  const esError = mensaje.tipo === 'error'

  return (
    <div
      className={`ferre-notificacion ${esError ? 'ferre-notificacion-error' : ''}`}
      role={esError ? 'alert' : 'status'}
    >
      <strong>
        {esError ? '✕' : '✓'} {mensaje.titulo || 'Producto agregado al carrito'}
      </strong>

      <span>{mensaje.texto || mensaje.producto}</span>
    </div>
  )
}