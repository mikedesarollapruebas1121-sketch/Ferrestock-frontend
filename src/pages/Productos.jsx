import ProductoForm from '../components/ProductoForm.jsx'
import ProductosTabla from '../components/ProductosTabla.jsx'
import FiltrosAdminProductos from '../components/FiltrosAdminProductos.jsx'
import Paginacion from '../components/Paginacion.jsx'
import Notificacion from '../components/Notificacion.jsx'
import useProductosAdmin from '../hooks/useProductosAdmin.js'
import useCategorias from '../hooks/useCategorias.js'
import useFormularioProducto from '../hooks/useFormularioProducto.js'

export default function Productos() {
  const admin = useProductosAdmin()
  const categorias = useCategorias()
  const formulario = useFormularioProducto(admin.guardar)

  function editarProducto(producto) {
    formulario.editar(producto)

    document.getElementById('formulario-producto')
      .scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="container ferre-main">
      <h1>Administración de productos</h1>

      <section className="card" id="formulario-producto">
        <ProductoForm {...formulario} categorias={categorias} />
      </section>

      <section className="card">
        <h2>Productos registrados</h2>

        <FiltrosAdminProductos {...admin} categorias={categorias} />

        <p>Productos encontrados: {admin.totalProductos}</p>

        {admin.error && <p className="ferre-error">{admin.error}</p>}

        {admin.cargando ? <p>Cargando productos...</p> : (
          <ProductosTabla
            productos={admin.productos}
            categorias={categorias}
            editar={editarProducto}
            eliminar={admin.eliminar}
          />
        )}

        {admin.totalPaginas > 1 && (
          <Paginacion
            pagina={admin.pagina}
            totalPaginas={admin.totalPaginas}
            cambiarPagina={admin.setPagina}
          />
        )}
        
      </section>

      <Notificacion
        mensaje={admin.mensaje}
        cerrar={() => admin.setMensaje(null)}
      />
    </main>
  )
}