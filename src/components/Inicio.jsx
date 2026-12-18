import { useState } from 'react'
import Filtros from './Filtros.jsx'
import Productos from './Productos.jsx'
import Compacto from './Compacto.jsx'
import Enlace from './Enlace.jsx'
import { filtrarBebidas } from '../bebidas.js'
import e from './Inicio.module.css'

export default function Inicio({ onAgregar }) {
  const [categoria, setCategoria] = useState('todas')
  const lista = filtrarBebidas({ categoria, inicio: true })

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
      <section className={e.vitrina} id="vitrina" tabIndex={-1}>
        <div className={e['vitrina-encabezado']}>
          <div>
            <h2><Compacto escritorio="Encuentra tu frescura">Encuentra tu favorita</Compacto></h2>
            <p><Compacto escritorio="Un favorito para cada momento.">Una bebida para cada plan.</Compacto></p>
          </div>
          <Enlace destino="#productos" clase="segundo ancho-160 solo-desktop">Ver todos</Enlace>
        </div>
        <Filtros inicio activo={categoria} onChange={setCategoria} />
        <Productos lista={lista} onAgregar={onAgregar} amplia vitrina />
      </section>
      <section className={e.promocion}>
        <div>
          <p className="sobre solo-desktop">MÁS MOMENTOS PARA COMPARTIR</p>
          <h2><Compacto escritorio="Tu semana, bien acompañada.">Comparte la frescura.</Compacto></h2>
          <p className="muted"><Compacto escritorio="Descubre los packs y ten tu bebida favorita a mano.">Packs para tu hogar o tu próxima reunión.</Compacto></p>
        </div>
        <Enlace destino="#productos/pack" clase="ancho-210"><Compacto escritorio="Explorar packs">Ver packs</Compacto></Enlace>
      </section>
    </div>
  )
}
