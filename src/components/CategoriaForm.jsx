import { useState } from 'react'

export default function CategoriaForm({ categoria, guardar, cancelar }) {
  const [nombre, setNombre] = useState(categoria?.nombre || '')

  async function enviar(e) {
    e.preventDefault()

    if (await guardar({ nombre: nombre.trim() }, categoria?.idCategoria)) {
      setNombre('')
      cancelar()
    }
  }

  return (
    <form onSubmit={enviar} className="form-grid">
      <div className="form-group">
        <label>Nombre de la categoría</label>
        <input required value={nombre}
          onChange={e => setNombre(e.target.value)} />
      </div>

      <div className="actions">
        <button className="btn btn-primary" type="submit">
          {categoria ? 'Actualizar' : 'Registrar categoría'}
        </button>
        <button className="btn btn-secondary" type="button"
          onClick={() => { setNombre(''); cancelar() }}>
          Cancelar
        </button>
      </div>
    </form>
  )
}