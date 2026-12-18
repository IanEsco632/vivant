import { useRef, useState } from 'react'
import Productos from './Productos.jsx'
import Campo from './Campo.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'
import { filtrarBebidas } from '../data/bebidas.js'
import e from './Buscar.module.css'

export default function Buscar({ carrito, onAgregar }) {
  const [buscar, setBuscar] = useState('')
  const campo = useRef(null)
  const lista = filtrarBebidas({ buscar })
  const total = lista.length

  function limpiar() {
    setBuscar('')
    campo.current.focus()
  }

  return (
    <div className={e.contenedorPagina}>
      <Miga enlaces={ [['Buscar bebidas']] } />
      <Titulo encabezado="Buscar bebidas">Encuentra tu favorita por nombre o categoría.</Titulo>
      <div className={e['buscar-campo']}>
        <Campo id="buscar-bebida" type="search" placeholder="Por ejemplo, limón" value={buscar} ref={campo}
          aria-describedby="buscar-total" onChange={(evento) => setBuscar(evento.target.value)}>Bebida</Campo>
        {buscar && <button type="button" className={e.limpiar} onClick={limpiar}>Limpiar búsqueda</button>}
      </div>
      <p id="buscar-total" className={e.total} aria-live="polite" aria-atomic="true">
        {total === 1 ? '1 bebida encontrada' : total + ' bebidas encontradas'}
      </p>
      <Productos carrito={carrito} lista={lista} onAgregar={onAgregar} amplia />
    </div>
  )
}
