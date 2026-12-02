export default function FiltrosAdminProductos({
  categorias, busqueda, categoria, estado,
  cambiarBusqueda, cambiarCategoria, cambiarEstado
}) {
  return (
    <div className="ferre-admin-filtros">
      <div className="form-group">
        <label>Buscar producto</label>
        <input type="search"
          placeholder="Buscar por nombre o referencia..."
          value={busqueda}
          onChange={e => cambiarBusqueda(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Categoría</label>
        <select value={categoria}
          onChange={e => cambiarCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map(c => (
            <option key={c.idCategoria} value={c.idCategoria}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Disponibilidad</label>
        <select value={estado}
          onChange={e => cambiarEstado(e.target.value)}>
          <option value="todos">Todos</option>
          <option value="disponible">Disponible</option>
          <option value="bajo">Stock bajo</option>
          <option value="agotado">Agotado</option>
        </select>
      </div>
    </div>
  )
}