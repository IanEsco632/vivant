import styles from './Campo.module.css'
import { useId } from 'react'

export default function Campo({ children, id, ...atributos }) {
  const generado = useId()
  const identificador = id ?? generado
  return <label className={styles.campo} htmlFor={identificador}>{children}<input id={identificador} {...atributos} /></label>
}
