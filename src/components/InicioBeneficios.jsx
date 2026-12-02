export default function InicioBeneficios() {
  const beneficios = [
    { titulo: 'Variedad de productos', texto: 'Todo en un solo lugar' },
    { titulo: 'Inventario actualizado', texto: 'Consulta la disponibilidad' },
    { titulo: 'Compra fácil', texto: 'Realiza tus pedidos en línea' }
  ]

  return (
    <section className="ferre-beneficios">
      {beneficios.map(b => (
        <article className="card" key={b.titulo}>
          <h3>{b.titulo}</h3>
          <p>{b.texto}</p>
        </article>
      ))}
    </section>
  )
}