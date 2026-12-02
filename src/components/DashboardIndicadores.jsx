export default function DashboardIndicadores({ resumen }) {
  const indicadores = [
    {
      titulo: 'Ventas registradas',
      valor: `$${Number(resumen.totalVentas).toLocaleString('es-CO')}`
    },
    {
      titulo: 'Facturas registradas',
      valor: resumen.totalFacturas
    },
    {
      titulo: 'Productos registrados',
      valor: resumen.totalProductos
    },
    {
      titulo: 'Clientes registrados',
      valor: resumen.totalClientes
    }
  ]

  return (
    <div className="ferre-indicadores">
      {indicadores.map(indicador => (
        <article className="card ferre-indicador" key={indicador.titulo}>
          <p>{indicador.titulo}</p>
          <strong>{indicador.valor}</strong>
        </article>
      ))}
    </div>
  )
}