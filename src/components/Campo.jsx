import styles from './Campo.module.css'
export default function Campo({ children, ...atributos }) {
  return <label className={styles.campo}>{children}<input {...atributos} /></label>
}
