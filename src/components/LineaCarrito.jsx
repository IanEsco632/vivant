import Cantidad from './Cantidad.jsx'
import { detalle, foto, moneda, presentacion } from '../data/bebidas.js'
import e from './LineaCarrito.module.css'

export default function LineaCarrito({ linea, onCantidad, onEliminar, refEliminar }) {
  const { bebida, cantidad, total } = linea
  const descripcion = bebida.base
    ? presentacion(bebida)
    : `${cantidad > 1 ? cantidad + ' × ' : ''}${bebida.ml} ml · ${moneda(bebida.precio)} por unidad`

  return (
    <article className={e.linea}>
      <div className={e.foto}><img src={foto(bebida)} alt="" /></div>
      <div className={e.datos}>
        <h3><a href={detalle(bebida)}>{bebida.nombre}</a></h3>
        <p className={e.descripcion}>{descripcion}</p>
        <div className={e.cantidad}>
          <span>Cantidad: <output>{cantidad}</output></span>
          <div className={e.control}><Cantidad valor={cantidad} onChange={(valor) => onCantidad(bebida.id, valor)} /></div>
        </div>
      </div>
      <div className={e.acciones}>
        <strong>{moneda(total)}</strong>
        <button ref={refEliminar} type="button" aria-label={`Eliminar ${bebida.nombre}`} onClick={() => onEliminar(bebida.id)}>Eliminar</button>
      </div>
    </article>
  )
}
