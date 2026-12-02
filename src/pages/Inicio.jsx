import { useNavigate } from 'react-router-dom'
import InicioCarrusel from '../components/InicioCarrusel.jsx'
import InicioBeneficios from '../components/InicioBeneficios.jsx'
import InicioProductos from '../components/InicioProductos.jsx'
import CategoriasCarrusel from '../components/CategoriasCarrusel.jsx'
import useProductos from '../hooks/useProductos.js'
import useCategorias from '../hooks/useCategorias.js'

export default function Inicio({ agregar, carrito, seleccionar }) {
  const { productos } = useProductos()
  const categorias = useCategorias()
  const navigate = useNavigate()

  function elegirCategoria(id) {
    seleccionar(id)
    navigate('/catalogo')
  }

  return (
    <main className="container ferre-main">

      <InicioCarrusel productos={productos} />

      <InicioBeneficios />

      <CategoriasCarrusel
        categorias={categorias}
        seleccionada={null}
        seleccionar={elegirCategoria}
        automatico={true}
      />

      <InicioProductos
        productos={productos}
        categorias={categorias}
        agregar={agregar}
        carrito={carrito}
      />

      <footer className="ferre-inicio-footer">
        <h2>FerreStock</h2>
        <p>Herramientas y materiales para tus proyectos.</p>
      </footer>
    </main>
  )
}