import TarjetaBebida from './TarjetaBebida.jsx'
import estilos from './Productos.module.css'

export default function Productos({ lista, carrito = {}, onAgregar, amplia = false, vitrina = false }) {
  const clase = [estilos.productos, amplia && estilos['cuadrilla-inicio'], vitrina && estilos.vitrina].filter(Boolean).join(' ')
  if (!lista.length) return <p role="status" className={estilos['sin-resultados']}>No encontramos bebidas con esos filtros.</p>

  return (
    <ul className={clase}>
      {lista.map(bebida => (
        <li key={bebida.id}>
          <TarjetaBebida bebida={bebida} cantidad={carrito[bebida.id] ?? 0} onAgregar={onAgregar} />
        </li>
      ))}
    </ul>
  )
}
