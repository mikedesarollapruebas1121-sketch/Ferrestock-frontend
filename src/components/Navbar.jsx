import { NavLink } from 'react-router-dom'

export default function Navbar({ cerrarSesion }) {
  return (
    <header className="ferre-header">
      <NavLink to="/dashboard" className="ferre-brand">
        FerreStock
      </NavLink>

      <nav className="ferre-nav">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/clientes">Clientes</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/categorias">Categorías</NavLink>
        <NavLink to="/facturas">Facturas</NavLink>
        <NavLink to="/catalogo">Ver tienda</NavLink>
        <NavLink to="/" onClick={cerrarSesion}>
          Cerrar sesión
        </NavLink>
      </nav>
    </header>
  )
}