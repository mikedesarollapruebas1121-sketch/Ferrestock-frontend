export default function Paginacion({
  pagina, totalPaginas, cambiarPagina
}) {
  if (totalPaginas <= 1) return null

  return (
    <div className="ferre-paginacion">
      <button className="btn btn-secondary"
        disabled={pagina === 0}
        onClick={() => cambiarPagina(pagina - 1)}>
        ← Anterior
      </button>

      <span>
        Página {pagina + 1} de {totalPaginas}
      </span>

      <button className="btn btn-secondary"
        disabled={pagina >= totalPaginas - 1}
        onClick={() => cambiarPagina(pagina + 1)}>
        Siguiente →
      </button>
    </div>
  )
}