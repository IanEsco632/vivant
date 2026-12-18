import { useId } from 'react'
import estilos from './Seccion.module.css'

export default function Seccion({ id, title, descripcion, accion, promocion = false, children }) {
  const titulo = useId()

  return (
    <section id={id} tabIndex={id ? -1 : undefined} className={promocion ? estilos.promocion : estilos.vitrina} aria-labelledby={titulo}>
      <div className={estilos.encabezado}>
        <div>
          {promocion && children}
          <h2 id={titulo}>{title}</h2>
          <p className={estilos.descripcion}>{descripcion}</p>
        </div>
        {accion}
      </div>
      {!promocion && children}
    </section>
  )
}
