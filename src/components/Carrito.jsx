import { useRef } from 'react'
import LineaCarrito from './LineaCarrito.jsx'
import Resumen from './Resumen.jsx'
import Compacto from './Compacto.jsx'
import Enlace from './Enlace.jsx'
import Miga from './Miga.jsx'
import Titulo from './Titulo.jsx'
import e from './Carrito.module.css'

export default function Carrito({ lineas, onCantidad, onEliminar }) {
  const botonesEliminar = useRef(new Map())
  const vacio = useRef(null)

  function eliminar(id) {
    const indice = lineas.findIndex(({ bebida }) => bebida.id === id)
    const vecina = lineas[indice + 1] ?? lineas[indice - 1]
    onEliminar(id)
    if (vecina) botonesEliminar.current.get(vecina.bebida.id)?.focus()
    else requestAnimationFrame(() => vacio.current?.focus())
  }

  return (
    <div className={`contenedor pagina ${e['pagina-carrito']}`}>
      <Miga enlaces={ [['Carrito']] } />
      <Titulo sobre="TU COMPRA" encabezado={<Compacto escritorio="Un paso más hacia la frescura.">Tu carrito</Compacto>}>
        <Compacto escritorio="Revisa tus productos antes de continuar.">Revisa tus productos.</Compacto>
      </Titulo>
      {lineas.length ? (
        <div className={e.compraColumnas}>
          <div className={e['carrito-lista']}>
            <div className={e.lineas}>
              {lineas.map((linea) => (
                <LineaCarrito key={linea.bebida.id} linea={linea} onCantidad={onCantidad} onEliminar={eliminar}
                  refEliminar={(nodo) => {
                    if (nodo) botonesEliminar.current.set(linea.bebida.id, nodo)
                    else botonesEliminar.current.delete(linea.bebida.id)
                  }} />
              ))}
            </div>
            <div className={`${e['carrito-continuar']} solo-desktop`}>
              <Enlace destino="#productos" clase="segundo ancho-230">Seguir comprando</Enlace>
              <span className={e.mutedPequeno}>{lineas.length} {lineas.length === 1 ? 'producto' : 'productos'} en tu carrito</span>
            </div>
            <div className={e.panelMentaSoloDesktop}>
              <h2>Una compra a tu medida.</h2>
              <p>Puedes comprar como invitado.<br />Solo necesitamos tus datos para coordinar la entrega.</p>
            </div>
          </div>
          <Resumen lineas={lineas} />
          <Enlace destino="#productos" clase={`segundo a-lo-ancho ${e['seguir-movil']}`}>Seguir comprando</Enlace>
        </div>
      ) : (
        <div className={`panel ${e.vacio}`} tabIndex={-1} ref={vacio}>
          <h2>Tu carrito está vacío.</h2>
          <p>Agrega tus bebidas favoritas para continuar.</p>
          <Enlace destino="#productos" clase="ancho-210">Explorar bebidas</Enlace>
        </div>
      )}
    </div>
  )
}
