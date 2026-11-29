import { Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Productos from './pages/Productos.jsx'
import Clientes from './pages/Clientes.jsx'
import Categorias from './pages/Categorias.jsx'
import Navbar from './components/Navbar.jsx'
import useCarrito from './hooks/useCarrito.js'
import DetalleProducto from './pages/DetalleProducto.jsx'
import Inicio from './pages/Inicio.jsx'
import NavbarPublico from './components/NavbarPublico.jsx'
import Catalogo from './pages/Catalogo.jsx'

export default function App() {
  const carrito = useCarrito()
  const [busqueda, setBusqueda] = useState('')
  const [seleccionada, seleccionar] = useState(null)

  const location = useLocation()
  const rutasPublicas = ['/', '/catalogo', '/carrito']
  const esPublica = rutasPublicas.includes(location.pathname)
    || location.pathname.startsWith('/productos/')

  return (
    <>
      {esPublica && (
        <NavbarPublico
          carrito={carrito.carrito}
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          seleccionar={seleccionar}
        />
      )}

      {!esPublica && location.pathname !== '/login' && <Navbar />}

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/productos" element={<Productos {...carrito} />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/categorias" element={<Categorias />} />

        <Route path="/catalogo" element={
          <Catalogo
            agregar={carrito.agregar}
            busqueda={busqueda}
            seleccionada={seleccionada}
            seleccionar={seleccionar}
          />
        } />
      </Routes>
    </>
  )
}