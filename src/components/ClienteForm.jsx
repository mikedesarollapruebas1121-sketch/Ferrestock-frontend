import { useState } from 'react'

const inicial = { nombre: '', documento: '', telefono: '' }

export default function ClienteForm({ cliente, guardar, cancelar }) {
  const [datos, setDatos] = useState(cliente || inicial)

  function cambiar(e) {
  const { name, value } = e.target

  if (name === 'documento' || name === 'telefono') {
    if (!/^\d*$/.test(value)) return
  }

  setDatos({ ...datos, [name]: value })
}

  async function enviar(e) {
    e.preventDefault()
    if (await guardar(datos, cliente?.idCliente)) {
      setDatos(inicial)
      cancelar()
    }
  }

  return (
    <form onSubmit={enviar} className="form-grid">
      <div className="form-group">
        <label>Nombre completo</label>
        <input name="nombre" required
          value={datos.nombre} onChange={cambiar} />
      </div>

      <div className="form-group">
        <label>Documento</label>
        <input name="documento" required
          value={datos.documento} onChange={cambiar} />
      </div>

      <div className="form-group">
        <label>Teléfono</label>
        <input name="telefono" type="tel" required
          value={datos.telefono ?? ''} onChange={cambiar} />
      </div>

      <div className="actions">
        <button className="btn btn-primary" type="submit">
          {cliente ? 'Actualizar cliente' : 'Registrar cliente'}
        </button>
        <button className="btn btn-secondary" type="button"
          onClick={() => { setDatos(inicial); cancelar() }}>
          Cancelar
        </button>
      </div>
    </form>
  )
}