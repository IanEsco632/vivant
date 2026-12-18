import { Fragment } from 'react'

export default function Miga({ enlaces }) {
  return (
    <nav className="miga" aria-label="Ruta de navegación">
      <a href="#inicio">Inicio</a>
      {enlaces.map(([texto, destino]) => (
        <Fragment key={texto}>
          {' / '}{destino ? <a href={destino}>{texto}</a> : <span aria-current="page">{texto}</span>}
        </Fragment>
      ))}
    </nav>
  )
}
