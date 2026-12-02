import { useState } from 'react'
import useCrud from '../hooks/useCrud.js'
import categoriaService from '../services/categoriaService.js'
import CategoriaForm from '../components/CategoriaForm.jsx'

export default function Categorias() {
  const { registros, error, guardar, eliminar } = useCrud(categoriaService)
  const [categoria, setCategoria] = useState(null)

  return (
    <main className="container ferre-main">
      <section className="card">
        <h1>Administración de categorías</h1>
        <p>Total de categorías: <strong>{registros.length}</strong></p>
        {error && <p className="ferre-error">{error}</p>}

        <CategoriaForm key={categoria?.idCategoria ?? 'nuevo'}
          categoria={categoria} guardar={guardar}
          cancelar={() => setCategoria(null)} />
      </section>

      <section className="card ferre-admin-lista">
        <h2>Categorías registradas</h2>
        <table className="ferre-tabla">
          <thead>
            <tr><th>ID</th><th>Nombre</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {registros.map(c => (
              <tr key={c.idCategoria}>
                <td>{c.idCategoria}</td>
                <td>{c.nombre}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-secondary"
                      onClick={() => setCategoria(c)}>Editar</button>
                    <button className="btn btn-danger"
                      onClick={() => eliminar(c.idCategoria)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}