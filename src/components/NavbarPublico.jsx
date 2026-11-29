import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import MenuCategorias from './MenuCategorias.jsx'

export default function NavbarPublico({ carrito, busqueda, setBusqueda, seleccionar }) {
  const cantidad = carrito.reduce((suma, p) => suma + p.cantidad, 0)
  const navigate = useNavigate()
  const location = useLocation()

  function buscar(e) {
    e.preventDefault()
    navigate('/catalogo')
  }

  function elegirCategoria(id) {
    seleccionar(id)
    setBusqueda('')
    navigate('/catalogo')
  }

  return (
    <header className="ferre-header">
      <NavLink to="/" className="ferre-brand">Ferresasweb</NavLink>

      <MenuCategorias
        key={location.pathname}
        seleccionar={elegirCategoria}
      />

      <form className="ferre-search" onSubmit={buscar}>
        <input type="search" placeholder="Buscar productos..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)} />
        <button type="submit">Buscar</button>
      </form>

      <nav className="ferre-nav">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/catalogo">Catálogo</NavLink>
        <NavLink to="/carrito">Carrito ({cantidad})</NavLink>
        <NavLink to="/login">Iniciar sesión</NavLink>
      </nav>
    </header>
  )
}