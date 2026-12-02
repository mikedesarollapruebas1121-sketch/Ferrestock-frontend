import { Link } from 'react-router-dom'

export default function ErrorPagina({
  codigo = '404',
  titulo = 'Página no encontrada',
  mensaje = 'La página solicitada no está disponible.'
}) {
  return (
    <main className="container ferre-error-pagina">
      <section className="card">
        <span className="ferre-error-codigo">{codigo}</span>
        <h1>{titulo}</h1>
        <p>{mensaje}</p>

        <Link className="btn btn-primary" to="/">
          Volver al inicio
        </Link>
      </section>
    </main>
  )
}