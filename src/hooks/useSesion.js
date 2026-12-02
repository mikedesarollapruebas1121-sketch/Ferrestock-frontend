import { useState } from 'react'

export default function useSesion() {
  const [usuario, setUsuario] = useState(() =>
    JSON.parse(sessionStorage.getItem('usuario') || 'null')
  )

  function iniciarSesion(usuario) {
    sessionStorage.setItem('usuario', JSON.stringify(usuario))
    setUsuario(usuario)
  }

  function cerrarSesion() {
    sessionStorage.removeItem('usuario')
    setUsuario(null)
  }

  const esVendedor = usuario?.rol === 'VENDEDOR'

  return { usuario, iniciarSesion, cerrarSesion, esVendedor }
}