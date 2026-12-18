import styles from './Titulo.module.css'
export default function Titulo({ sobre, encabezado, children }) {
  return (
    <div className={styles.titulo}>
      {sobre && <p className={styles.sobre}>{sobre}</p>}
      <h1>{encabezado}</h1>
      <p className={styles.bajada}>{children}</p>
    </div>
  )
}
