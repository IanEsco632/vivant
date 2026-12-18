import Compacto from './Compacto.jsx'
import Enlace from './Enlace.jsx'
import Titulo from './Titulo.jsx'
import { entregar, moneda } from '../data/bebidas.js'
import e from './Confirmacion.module.css'

export default function Confirmacion({ pedido }) {
  if (!pedido) return (
    <div className={`contenedor pagina ${e.confirmacion}`}>
      <Titulo encabezado="Tu pedido aparecerá aquí.">Completa una compra de demostración para ver la confirmación.</Titulo>
      <Enlace destino="#inicio" clase="ancho-230">Volver a la tienda</Enlace>
    </div>
  )

  const { id, lineas, total, pago } = pedido
  const pagar = pago === 'transferencia' ? 'transferencia' : 'al recibir'

  return (
    <div className={`contenedor ${e.confirmacion}`}>
      <div className={e.sello}>¡Listo!</div>
      <h1><Compacto escritorio="Tu frescura está en camino.">Tu frescura está<br />en camino.</Compacto></h1>
      <p className={e.bajada}>Recibimos tu pedido de ejemplo. Te contactaremos para coordinar la entrega.</p>
      <div className={`panel ${e['confirmacion-detalle']}`}>
        <div className={e['confirmacion-pedido']}><h2>Pedido #{id}</h2><span className={e.chip}>Recibido</span></div>
        <hr className={e.soloDesktop} />
        {lineas.map((linea) => (
          <p className={e.dinero} key={linea.bebida.id}>
            <span>{linea.bebida.nombre}&nbsp; × {linea.cantidad}</span><strong className={e.soloDesktop}>{moneda(linea.total)}</strong>
          </p>
        ))}
        <p className={`${e.dinero} solo-desktop`}><span>Entrega estimada</span><strong>{moneda(entregar)}</strong></p>
        <hr />
        <p className={`${e.dinero} ${e.total}`}><strong>Total</strong><strong>{moneda(total)}</strong></p>
        <p><Compacto escritorio="Forma de pago: ">Pago: </Compacto>{pagar}</p>
        <p className={e.pequenoSoloDesktop}>Próximo paso: confirmar dirección y horario contigo.</p>
      </div>
      <div className={e.accionesSoloDesktop}>
        <Enlace destino="#productos" clase="ancho-230">Seguir explorando</Enlace>
        <Enlace destino="#inicio" clase="segundo ancho-210">Volver al inicio</Enlace>
      </div>
      <Enlace destino="#inicio" clase={`${e['confirmacion-volver']} a-lo-ancho`}>Volver a la tienda</Enlace>
      <p className={e.ayudaNota}><Compacto escritorio="Pantalla de demostración · No se ha realizado una compra real.">Demostración · No se realizó una compra real.</Compacto></p>
    </div>
  )
}
