import styles from './Enlace.module.css'
export default function Enlace({ children, destino, clase = '' }) {
  return <a className={`boton ${styles.enlace} ${clase}`} href={destino}>{children}</a>
}
