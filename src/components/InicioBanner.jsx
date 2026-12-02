import { Link } from 'react-router-dom'

export default function InicioBanner() {
  return (
    <section className="ferre-inicio-banner">
      <div className="ferre-banner-contenido">
        <span>TODO PARA TUS PROYECTOS</span>

        <h1>Construye grandes ideas con FerreStock</h1>

        <p>
          Encuentra herramientas, materiales y productos
          para tus proyectos de construcción y hogar.
        </p>

        <Link className="btn btn-primary" to="/catalogo">
          Explorar catálogo →
        </Link>
      </div>
    </section>
  )
}