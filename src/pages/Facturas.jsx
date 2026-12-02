import useFacturas from '../hooks/useFacturas.js'
import FacturaDetalle from '../components/FacturaDetalle.jsx'
import Paginacion from '../components/Paginacion.jsx'

export default function Facturas() {
  const {
    facturas, detalle, error,
    consultarDetalle, cerrarDetalle,
    pagina, setPagina, totalPaginas, totalFacturas
  } = useFacturas()

  return (
    <main className="container">
      <section className="card">
        <h1>Facturas registradas</h1>

        <p className="ferre-note">
          Total: {totalFacturas.toLocaleString('es-CO')} facturas
        </p>

        {error && <p className="ferre-error">{error}</p>}

        <div className="ferre-admin-lista">
          <table className="ferre-tabla">
            <thead>
              <tr>
                <th>Factura</th>
                <th>Fecha</th>
                <th>Usuario</th>
                <th>Cliente</th>
                <th>Documento</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {facturas.map(f => (
                <tr key={f.idFactura}>
                  <td>#{f.idFactura}</td>
                  <td>{f.fecha}</td>
                  <td>{f.idUsuario}</td>
                  <td>{f.nombreCliente}</td>
                  <td>{f.documento}</td>
                  <td>${Number(f.total).toLocaleString('es-CO')}</td>
                  <td>
                    <button className="btn btn-secondary"
                      onClick={() => consultarDetalle(f.idFactura)}>
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Paginacion
          pagina={pagina}
          totalPaginas={totalPaginas}
          cambiarPagina={setPagina}
        />
      </section>

      {detalle && (
        <FacturaDetalle
          detalle={detalle}
          cerrar={cerrarDetalle}
        />
      )}
    </main>
  )
}