import { Link } from 'react-router-dom'

export default function DashboardAcciones() {
  const acciones = [
    { nombre: 'Gestionar productos', ruta: '/productos' },
    { nombre: 'Gestionar clientes', ruta: '/clientes' },
    { nombre: 'Gestionar categorías', ruta: '/categorias' },
    { nombre: 'Consultar facturas', ruta: '/facturas' }
  ]

  return (
    <section className="card">
      <h2>Acciones rápidas</h2>
      <p>Selecciona la sección que deseas gestionar.</p>

      <div className="ferre-dashboard-acciones">
        {acciones.map(accion => (
          <Link className="ferre-dashboard-enlace"
            key={accion.ruta} to={accion.ruta}>
            {accion.nombre}
            <span>→</span>
          </Link>
        ))}
      </div>
    </section>
  )
}