import { useState } from 'react'
import Filtros from './Filtros.jsx'
import Productos from './Productos.jsx'
import Compacto from './Compacto.jsx'
import Enlace from './Enlace.jsx'
import Seccion from './Seccion.jsx'
import { categorias } from '../data/bebidas.js'
import e from './Inicio.module.css'

export default function Inicio({ bebidas, onAgregar }) {
  const [categoria, setCategoria] = useState('todas')
  const lista = bebidas.filter(bebida => categoria === 'todas' || bebida.categoria === categoria)

  return (
    <div className={`contenedor ${e.inicio}`}>
      <section className={e.hero}>
        <div className={e['hero-texto']}>
          <p className="sobre">TU MOMENTO. TU VIVANT.</p>
          <h1>Dale frescura<br />a tu día.</h1>
          <p className="bajada">
            <Compacto escritorio={<>Tus bebidas favoritas, en un solo lugar.<br />Elige, pide y disfruta a tu manera.</>}>
              Elige tus favoritas y disfruta<br />cada momento.
            </Compacto>
          </p>
          <div className="acciones solo-desktop">
            <Enlace destino="#productos" clase="ancho-210">Explorar bebidas</Enlace>
            <Enlace destino="#productos/pack" clase="segundo ancho-160">Ver packs</Enlace>
          </div>
          <p className={`${e['hero-nota']} solo-desktop`}>Compra por unidad o arma tu próximo pack.</p>
        </div>
        <div className={e['hero-fotos']} aria-hidden="true">
          <div className={e.circulo} />
          <img className={e.limon} src="/images/limon.png" alt="" />
          <img className={e.natural} src="/images/natural.png" alt="" />
          <img className={e.toronja} src="/images/toronja.png" alt="" />
          <span className={`${e['hero-etiqueta']} solo-desktop`}>Encuentra tu favorita</span>
        </div>
        <Enlace destino="#inicio/explorar" clase={e['hero-cta']}>Ver productos</Enlace>
      </section>
      <section className={`${e['pasos-inicio']} solo-desktop`} aria-label="Cómo comprar">
        <div><h2>01&nbsp; Elige tu bebida</h2><p>Agua, mineral o té para tu día.</p></div>
        <div><h2>02&nbsp; Compra a tu manera</h2><p>Por unidad o en packs para compartir.</p></div>
        <div><h2>03&nbsp; Recíbela y disfruta</h2><p>Consulta la entrega en tu dirección.</p></div>
      </section>
      <div id="vitrina" tabIndex={-1}>
      <Seccion
        title="Encuentra tu frescura"
        descripcion="Un favorito para cada momento."
        accion={<Enlace destino="#productos" clase="segundo ancho-160">Ver todos</Enlace>}
      >
        <Filtros opciones={categorias} activo={categoria} onChange={setCategoria} />
        <Productos lista={lista} onAgregar={onAgregar} amplia vitrina />
      </Seccion>
      </div>
      <Seccion
        promocion
        title="Tu semana, bien acompañada."
        descripcion="Descubre los packs y ten tu bebida favorita a mano."
        accion={<Enlace destino="#productos/pack">Explorar packs</Enlace>}
      >
        <p className={e.etiqueta}>Más momentos para compartir</p>
      </Seccion>
    </div>
  )
}
