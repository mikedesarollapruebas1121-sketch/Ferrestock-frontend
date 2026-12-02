import { useState, useEffect, useRef } from 'react'
import useCategorias from '../hooks/useCategorias.js'

export default function MenuCategorias({ seleccionar }) {
  const [cerrado, setCerrado] = useState(true)
  const categorias = useCategorias()
  const menuRef = useRef(null)

  useEffect(() => {
    function cerrarFuera(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setCerrado(true)
      }
    }

    document.addEventListener('click', cerrarFuera)
    return () => document.removeEventListener('click', cerrarFuera)
  }, [])

  function elegir(id) {
    seleccionar(id)
    setCerrado(true)
  }

  return (
    <div className="ferre-menu-categorias" ref={menuRef}>
      <button type="button" className="ferre-category-button"
        onClick={() => setCerrado(!cerrado)}>
        ☰ Categorías
      </button>

      {!cerrado && (
        <div className="ferre-dropdown">
          <button onClick={() => elegir(null)}>Todas las categorías</button>
          {categorias.map(c => (
            <button key={c.idCategoria}
              onClick={() => elegir(c.idCategoria)}>
              {c.nombre}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}