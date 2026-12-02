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
import CarritoCompras from './pages/CarritoCompras.jsx'
import Notificacion from './components/Notificacion.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import useSesion from './hooks/useSesion.js'
import Facturas from './pages/Facturas.jsx'
import ErrorPagina from './pages/ErrorPagina.jsx'
import ConfirmacionCarrito from './components/ConfirmacionCarrito.jsx'

export default function App() {
  const carrito = useCarrito()
  const sesion = useSesion()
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
          esVendedor={sesion.esVendedor}
          animacion={carrito.animacion}
        />
      )}

      {!esPublica && location.pathname !== '/login' && sesion.esVendedor && (
        <Navbar cerrarSesion={sesion.cerrarSesion} />
      )}

      <Routes>
            <Route path="/" element={
        <Inicio
          agregar={carrito.agregar}
          carrito={carrito.carrito}
          seleccionar={seleccionar}
        />
        } />

        <Route path="/login" element={
          <Login iniciarSesion={sesion.iniciarSesion} />
        } />

        <Route path="/dashboard" element={
          <RutaProtegida autorizado={sesion.esVendedor}>
            <Dashboard />
          </RutaProtegida>
        } />

        <Route path="/productos" element={
        <RutaProtegida autorizado={sesion.esVendedor}>
          <Productos />
        </RutaProtegida>
        } />

        <Route path="/clientes" element={
          <RutaProtegida autorizado={sesion.esVendedor}>
            <Clientes />
          </RutaProtegida>
        } />

        <Route path="/categorias" element={
          <RutaProtegida autorizado={sesion.esVendedor}>
            <Categorias />
          </RutaProtegida>
        } />

        <Route path="/productos/:id" element={
          <DetalleProducto {...carrito} />
        } />
          <Route path="/carrito" element={
            <CarritoCompras {...carrito} usuario={sesion.usuario} />
            } />

        <Route path="/catalogo" element={
          <Catalogo
            agregar={carrito.agregar}
            carrito={carrito.carrito}
            busqueda={busqueda}
            seleccionada={seleccionada}
            seleccionar={seleccionar}
          />
        } />

        <Route path="/facturas" element={
            <RutaProtegida autorizado={sesion.esVendedor}>
            <Facturas />
            </RutaProtegida>
          } />

          <Route path="*" element={<ErrorPagina />} />
      </Routes>

      {carrito.confirmacion && (
        <ConfirmacionCarrito
          producto={carrito.confirmacion}
          cerrar={carrito.cerrarConfirmacion}
        />
      )}

      

      <Notificacion
        mensaje={carrito.mensaje}
        cerrar={() => carrito.setMensaje(null)}
      />
    </>
  )
}