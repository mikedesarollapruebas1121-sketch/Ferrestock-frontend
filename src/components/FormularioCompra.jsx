import { useState } from 'react'

export default function FormularioCompra({ confirmar, cancelar, comprando }) {
  const [cliente, setCliente] = useState({
    nombre: '', documento: '', telefono: ''
  })

        function cambiar(e) {
        const { name, value } = e.target

        if (name === 'documento' || name === 'telefono') {
            if (!/^\d*$/.test(value)) return
        }

        setCliente({ ...cliente, [name]: value })
        }

        function enviar(e) {
            e.preventDefault()
            confirmar(cliente)
        }

  return (
    <form className="ferre-formulario-compra" onSubmit={enviar}>
      <h3>Datos del comprador</h3>

      {['nombre', 'documento', 'telefono'].map(campo => (
        <div className="form-group" key={campo}>
          <label htmlFor={`compra-${campo}`}>{campo}</label>
          <input id={`compra-${campo}`} name={campo}
            value={cliente[campo]} onChange={cambiar}
            disabled={comprando} required />
        </div>
      ))}

      <div className="actions">
        <button className="btn btn-primary" disabled={comprando}>
          {comprando ? 'Registrando...' : 'Confirmar pedido'}
        </button>
        <button className="btn btn-secondary" type="button"
          onClick={cancelar} disabled={comprando}>Cancelar</button>
      </div>
    </form>
  )
}