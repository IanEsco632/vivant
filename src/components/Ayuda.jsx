import Enlace from './Enlace.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'
import e from './Ayuda.module.css'

const temas = [
  ['entregas', 'Entregas', 'Al confirmar tu pedido de ejemplo verás el importe estimado. La disponibilidad y el horario se coordinan con tu dirección.'],
  ['privacidad', 'Privacidad', 'La tienda usa tus datos para simular el formulario de entrega. Los datos de contacto y la dirección se quedan en este formulario.'],
  ['pago', 'Forma de pago', 'Puedes simular un pago al recibir o por transferencia. Esta tienda de demostración no recibe dinero.'],
]

export default function Ayuda({ seccion }) {
  return (
    <div className={`contenedor pagina ${e['vista-ayuda']}`}>
      <Miga enlaces={ [['Ayuda']] } />
      <Titulo encabezado="Ayuda con tu compra">Consulta cómo funcionan los pedidos, la entrega y el pago.</Titulo>
      {temas.map(([id, texto, contenido]) => (
        <details key={id} className={e.panel} open={id === seccion}><summary>{texto}</summary><p>{contenido}</p></details>
      ))}
      <Enlace destino="#productos" clase="ancho-210">Explorar bebidas</Enlace>
    </div>
  )
}
