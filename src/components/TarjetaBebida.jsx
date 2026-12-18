import { useId, useState } from 'react'
import { categorias, detalle, foto, moneda, presentacion } from '../data/bebidas.js'
import Compacto from './Compacto.jsx'
import estilos from './TarjetaBebida.module.css'

export default function TarjetaBebida({ bebida, onAgregar }) {
  const titulo = useId()
  const [confirmacion, setConfirmacion] = useState('')
  const { id, nombre, corto, categoria, base, ml, precio } = bebida

  function handleAgregar() {
    const mensaje = onAgregar(id)
    setConfirmacion(mensaje)
  }

  return (
    <article className={estilos.tarjeta} aria-labelledby={titulo}>
      <div className={estilos.foto}>
        <img src={foto(bebida)} alt="" />
        {base && <span className={estilos.pack}>× 6</span>}
      </div>
      <p className={estilos.categoria}>{categorias[categoria]}</p>
      <h2 className={estilos.nombre} id={titulo}>
        <a href={detalle(bebida)}><Compacto escritorio={nombre}>{corto || nombre}</Compacto></a>
      </h2>
      <p className={estilos.descripcion}>
        <Compacto escritorio={presentacion(bebida)}>{base ? '6 × ' : ''}{ml} ml</Compacto>
      </p>
      <div className={estilos.compra}>
        <span className={estilos.precio}>{moneda(precio)}</span>
        <button type="button" aria-label={`Agregar al pedido: ${nombre}`} onClick={handleAgregar}>Agregar</button>
      </div>
      <div className={estilos.mensaje} aria-live="polite" aria-atomic="true">{confirmacion}</div>
    </article>
  )
}
