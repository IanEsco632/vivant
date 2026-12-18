import { useState } from 'react'
import Productos from './Productos.jsx'
import Campo from './Campo.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'
import { filtrarBebidas } from '../data/bebidas.js'
import e from './Buscar.module.css'

export default function Buscar({ carrito, onAgregar }) {
  const [buscar, setBuscar] = useState('')
  return (
    <div className={e.contenedorPagina}>
      <Miga enlaces={ [['Buscar bebidas']] } />
      <Titulo encabezado="Buscar bebidas">Encuentra tu favorita por nombre o categoría.</Titulo>
      <div className={e['buscar-campo']}>
        <Campo id="buscar-bebida" type="search" placeholder="Por ejemplo, limón" value={buscar}
          onChange={(evento) => setBuscar(evento.target.value)}>Bebida</Campo>
      </div>
      <Productos carrito={carrito} lista={filtrarBebidas({ buscar })} onAgregar={onAgregar} amplia />
    </div>
  )
}
