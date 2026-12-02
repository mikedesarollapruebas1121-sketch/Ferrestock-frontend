export default function SelectorCantidad({ cantidad, setCantidad, stock }) {
  return (
    <div className="ferre-cantidad">
      <button type="button"
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad <= 1}>
        −
      </button>

      <span>{cantidad}</span>

      <button type="button"
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad >= stock}>
        +
      </button>
    </div>
  )
}