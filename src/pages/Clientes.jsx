import { useState } from 'react'
import useCrud from '../hooks/useCrud.js'
import clienteService from '../services/clienteService.js'
import ClienteForm from '../components/ClienteForm.jsx'

export default function Clientes() {
  const { registros, error, guardar, eliminar } = useCrud(clienteService)
  const [cliente, setCliente] = useState(null)

  async function guardarCliente(datos, id) {
  const existe = registros.some(c =>
    String(c.documento).trim() === String(datos.documento).trim()
    && c.idCliente !== id
  )

  if (existe) {
    alert('Ya existe un cliente registrado con este número de documento')
    return false
  }

  return await guardar(datos, id)
}

  return (
    <main className="container ferre-main">
      <section className="card">
        <h1>Administración de clientes</h1>
        <p>Total de clientes: <strong>{registros.length}</strong></p>
        {error && <p className="ferre-error">{error}</p>}

        <ClienteForm key={cliente?.idCliente ?? 'nuevo'}
          cliente={cliente}
          guardar={guardarCliente}
          cancelar={() => setCliente(null)} />
      </section>

      <section className="card ferre-admin-lista">
        <h2>Clientes registrados</h2>
        <table className="ferre-tabla">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.map(c => (
              <tr key={c.idCliente}>
                <td>{c.idCliente}</td>
                <td>{c.nombre}</td>
                <td>{c.documento}</td>
                <td>{c.telefono}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-secondary"
                      onClick={() => setCliente(c)}>Editar</button>
                    <button className="btn btn-danger"
                      onClick={() => eliminar(c.idCliente)}>Eliminar</button>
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