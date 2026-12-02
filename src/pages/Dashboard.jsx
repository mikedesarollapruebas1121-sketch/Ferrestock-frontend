import { Link } from 'react-router-dom'
import useDashboard from '../hooks/useDashboard.js'
import DashboardIndicadores from '../components/DashboardIndicadores.jsx'
import DashboardAcciones from '../components/DashboardAcciones.jsx'

export default function Dashboard() {
  const { resumen, error } = useDashboard()

  return (
    <main className="container ferre-main">
      <section className="ferre-dashboard-titulo">
        <h1>Panel administrativo</h1>
        <p>Bienvenido al sistema de gestión de Ferrestock.</p>
      </section>

      {error && <p className="ferre-error">{error}</p>}

      {!resumen && !error && <p>Cargando información...</p>}

      {resumen && <DashboardIndicadores resumen={resumen} />}

      <DashboardAcciones />

      <section className="card ferre-dashboard-tienda">
        <h2>Visita tu tienda</h2>
        <p>Consulta el catálogo público de Ferrestock.</p>
        <Link className="btn btn-primary" to="/">
          Ver tienda
        </Link>
      </section>
    </main>
  )
}