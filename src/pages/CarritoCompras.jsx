import { Link } from 'react-router-dom'
import Carrito from '../components/Carrito.jsx'

export default function CarritoCompras({
  carrito, aumentar, disminuir, eliminar, vaciar, usuario
}) {
  return (
    <main className="container">
      <Link to="/catalogo">← Continuar comprando</Link>
      <h1>Mi carrito de compras</h1>

      <div className="ferre-carrito-pagina">
        <Carrito
          productos={carrito}
          onAumentar={aumentar}
          onDisminuir={disminuir}
          onEliminar={eliminar}
          onVaciar={vaciar}
          idUsuario={usuario?.idUsuario ?? 1}
        />
      </div>
    </main>
  )
}