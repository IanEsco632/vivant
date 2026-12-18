import { useState } from 'react'
import Cantidad from './Cantidad.jsx'
import Miga from './Miga.jsx'
import { bebidas, buscarBebida, categorias, detalleFormato, foto, moneda } from '../data/bebidas.js'
import e from './Detalle.module.css'

export default function Detalle({ bebida, onAgregar }) {
  const [seleccion, setSeleccion] = useState(bebida)
  const [cantidad, setCantidad] = useState(1)
  const base = buscarBebida(bebida.base) || bebida
  const pack = bebidas.find((opcion) => opcion.base === base.id)

  return (
    <div className={e.contenedorPagina}>
      <Miga enlaces={ [['Productos', '#productos'], [base.nombre]] } />
      <div className={e['detalle-columnas']}>
        <div className={e['detalle-foto']}><img src={foto(base)} alt={base.nombre} /></div>
        <div className={e['detalle-info']}>
          <p className={e.sobre}>{categorias[base.categoria]}</p>
          <h1>{base.id === 'natural' ? <>Natural<br />Spring Water</> : base.nombre}</h1>
          <p className={e.bajada}>{base.id === 'natural'
            ? <>Frescura para acompañar tus planes, tus pausas<br className={e.soloDesktop} /> y cada momento de tu día.</>
            : base.texto}</p>
          <div className={e.acciones}><span className={e.chip}>{base.ml} ml</span><span className={e.chip}>{base.tipo}</span></div>
          <hr />
          <div className={e['detalle-presentaciones']}>
            <strong>Elige tu presentación</strong>
            <div className={e.acciones}>
              {[base, pack].filter(Boolean).map((opcion) => (
                <button key={opcion.id} type="button"
                  className={`boton ${e['detalle-opcion']} ${opcion.id !== seleccion.id ? 'segundo' : ''}`}
                  aria-pressed={opcion.id === seleccion.id} onClick={() => setSeleccion(opcion)}>
                  {opcion.base ? 'Pack de 6' : 'Individual'} · {moneda(opcion.precio)}
                </button>
              ))}
            </div>
          </div>
          <strong className={e['detalle-precio']}>{moneda(seleccion.precio)}</strong>
          <p className={e.mutedPequeno}>{detalleFormato(seleccion)}</p>
          <div className={e['detalle-compra']}>
            <Cantidad producto={seleccion.nombre} valor={cantidad} onChange={setCantidad} />
            <button type="button" className={e.boton} onClick={() => onAgregar(seleccion.id, cantidad)}>Agregar al carrito</button>
          </div>
          <p className={e.mutedAyudaNota}>Consulta disponibilidad y entrega al ingresar tu dirección.</p>
          <hr />
          <div className={e['detalle-descripcion']}>
            <h2>Información del producto</h2>
            <p>{base.info}<br />Presentación: botella de {base.ml} ml.<br />Conservar en un lugar fresco y seco.</p>
          </div>
        </div>
      </div>
      <div className={e['detalle-consejos']}>
        <div className={e.panelSuave}><h2>Para llevar contigo</h2><p>Un formato práctico para tus planes.</p></div>
        <div className={e.panelSuave}><h2>También para compartir</h2><p>Elige un pack para tu hogar u oficina.</p></div>
        <div className={e.panelSuave}><h2><a href="#ayuda">¿Necesitas ayuda?</a></h2><p>Te acompañamos durante tu compra.</p></div>
      </div>
    </div>
  )
}
