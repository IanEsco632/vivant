import styles from './Compacto.module.css'
export default function Compacto({ escritorio, children }) {
  return <><span className={styles.soloDesktop}>{escritorio}</span><span className={styles.soloMovil}>{children}</span></>
}
