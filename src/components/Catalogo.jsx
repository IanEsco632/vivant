import { useState } from 'react'
import Filtros from './Filtros.jsx'
import Productos from './Productos.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'
import { categorias, filtrarBebidas } from '../data/bebidas.js'
import e from './Catalogo.module.css'

const compras = [['todas', 'Todas las presentaciones'], ['unidad', 'Por unidad'], ['pack', 'Packs']]
const volumenes = [['hasta', 'Hasta 625 ml'], ['mas', 'Más de 625 ml']]

export default function Catalogo({ carrito, categoriaInicial, onAgregar }) {
  const [categoria, setCategoria] = useState(categoriaInicial)
  const [compra, setCompra] = useState('todas')
  const [tamanos, setTamanos] = useState([])
  const [orden, setOrden] = useState('destacados')
  const lista = filtrarBebidas({ categoria, compra, tamanos, orden })

  function limpiar(evento) {
    evento.preventDefault()
    setCategoria('todas')
    setCompra('todas')
    setTamanos([])
  }

  return (
    <div className={e.contenedorPagina}>
      <Miga enlaces={ [['Productos']] } />
      <Titulo sobre="NUESTRO CATÁLOGO" encabezado="Tu favorita está aquí.">Encuentra la bebida que acompaña tu ritmo.</Titulo>
      <Filtros opciones={categorias} activo={categoria} onChange={setCategoria} />
      <div className={e['catalogo-barra']}>
        <strong role="status">{lista.length} {lista.length === 1 ? 'producto' : 'productos'}</strong>
        <label className={e.orden}>
          <span>Ordenar:</span>
          <select value={orden} onChange={(evento) => setOrden(evento.target.value)} aria-label="Ordenar productos">
            <option value="destacados">destacados</option>
            <option value="menor">menor precio</option>
            <option value="mayor">mayor precio</option>
            <option value="nombre">nombre</option>
          </select>
        </label>
      </div>
      <div className={e['catalogo-cuerpo']}>
        <details className={e['catalogo-filtros']} open>
          <summary>Filtrar productos</summary>
          <form onReset={limpiar}>
            <fieldset>
              <legend>TIPO DE COMPRA</legend>
              {compras.map(([id, texto]) => (
                <label key={id}><input type="radio" name="compra" value={id} checked={compra === id} onChange={() => setCompra(id)} />{texto}</label>
              ))}
            </fieldset>
            <fieldset>
              <legend>TAMAÑO</legend>
              {volumenes.map(([id, texto]) => (
                <label key={id}>
                  <input type="checkbox" name="tamano" value={id} checked={tamanos.includes(id)}
                    onChange={(evento) => setTamanos(evento.target.checked ? [...tamanos, id] : tamanos.filter((valor) => valor !== id))} />
                  {texto}
                </label>
              ))}
            </fieldset>
            <button className={e.sutil} type="reset">Limpiar filtros</button>
          </form>
        </details>
        <Productos carrito={carrito} lista={lista} onAgregar={onAgregar} />
      </div>
    </div>
  )
}
