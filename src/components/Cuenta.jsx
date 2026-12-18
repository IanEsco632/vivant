import styles from './Cuenta.module.css'
import Enlace from './Enlace.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'

export default function Cuenta() {
  return (
    <div className={styles.contenedorPagina}>
      <Miga enlaces={ [['Mi cuenta']] } />
      <Titulo encabezado="Mi cuenta">Puedes completar tu compra como invitado.</Titulo>
      <Enlace destino="#carrito" clase="ancho-210">Ver mi carrito</Enlace>
    </div>
  )
}
