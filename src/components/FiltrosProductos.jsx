export default function FiltrosProductos({ precio, setPrecio }) {
  return (
    <aside className="card ferre-filters">
      <h2>Filtros</h2>

      <h3>Precio</h3>

      <select value={precio}
        onChange={e => setPrecio(e.target.value)}>
        <option value="todos">Todos los precios</option>
        <option value="bajo">Menos de $50.000</option>
        <option value="medio">$50.000 a $100.000</option>
        <option value="alto">Más de $100.000</option>
      </select>

      <button type="button" className="btn btn-secondary"
        onClick={() => setPrecio('todos')}>
        Limpiar filtros
      </button>
    </aside>
  )
}