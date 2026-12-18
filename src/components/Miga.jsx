import styles from './Miga.module.css'
import { Fragment } from 'react'

export default function Miga({ enlaces }) {
  return (
    <nav className={styles.miga} aria-label="Ruta de navegación">
      <a href="#inicio">Inicio</a>
      {enlaces.map(([texto, destino]) => (
        <Fragment key={texto}>
          {' / '}{destino ? <a href={destino}>{texto}</a> : <span aria-current="page">{texto}</span>}
        </Fragment>
      ))}
    </nav>
  )
}
