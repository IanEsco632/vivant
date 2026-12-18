import Enlace from './Enlace.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'

export default function Cuenta() {
  return (
    <div className="contenedor pagina">
      <Miga enlaces={ [['Mi cuenta']] } />
      <Titulo encabezado="Mi cuenta">Puedes completar tu compra como invitado.</Titulo>
      <Enlace destino="#carrito" clase="ancho-210">Ver mi carrito</Enlace>
    </div>
  )
}
