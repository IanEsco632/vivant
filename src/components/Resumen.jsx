import Compacto from './Compacto.jsx'
import Enlace from './Enlace.jsx'
import { entregar, moneda } from '../data/bebidas.js'
import e from './Resumen.module.css'

export default function Resumen({ lineas, compra = false }) {
  const subtotal = lineas.reduce((suma, linea) => suma + linea.total, 0)
  const entrega = subtotal > 0 ? entregar : 0

  return (
    <section className={e.resumen}>
      <h2>{compra ? 'Tu pedido' : <Compacto escritorio="Resumen de tu pedido">Resumen del pedido</Compacto>}</h2>
      {compra && (
        <div className={e['resumen-productos']}>
          {lineas.map(({ bebida, cantidad }) => <p key={bebida.id}>{bebida.nombre}&nbsp; × {cantidad}</p>)}
          <hr />
        </div>
      )}
      <div className={e.fila}><span>{compra ? 'Productos' : `Productos (${lineas.length})`}</span><strong>{moneda(subtotal)}</strong></div>
      <div className={e.fila}><span>Entrega estimada</span><strong>{moneda(entrega)}</strong></div>
      <hr />
      <div className={`${e.fila} ${e.total}`}><strong>Total</strong><strong>{moneda(subtotal + entrega)}</strong></div>
      <small>{compra ? 'Precios de demostración en USD.' : 'Importes de demostración en USD.'}</small>
      {compra
        ? <button className="boton a-lo-ancho" type="submit" form="datos-entrega">Confirmar pedido</button>
        : <Enlace destino="#compra" clase="a-lo-ancho"><Compacto escritorio="Continuar con la compra">Continuar compra</Compacto></Enlace>}
      {compra
        ? <p className="solo-desktop">Revisa tus datos antes de confirmar.</p>
        : <p><Compacto escritorio={<>El costo final de entrega se confirma<br />con tu dirección.</>}>Compra sin crear una cuenta.</Compacto></p>}
    </section>
  )
}
