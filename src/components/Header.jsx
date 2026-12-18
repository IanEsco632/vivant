import estilos from './Header.module.css'

export default function Header({ cantidad }) {
  return (
    <header className={estilos.cabecera}>
      <div className={estilos.aviso}>Tu próxima pausa empieza con algo fresco.</div>
      <div className={estilos.barra}>
        <a href="#inicio" className={estilos.marca} aria-label="Vivant, inicio">vivant</a>
        <nav className={estilos.menu} aria-label="Principal">
          <a className={estilos.soloDesktop} href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a className={estilos.soloDesktop} href="#productos/pack">Packs</a>
          <a className={estilos.soloDesktop} href="#ayuda">Ayuda</a>
        </nav>
        <div className={estilos.utilidades}>
          <a className={estilos.buscar} href="#buscar" aria-label="Buscar bebidas"><span>Buscar bebidas</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></a>
          <a className={estilos.soloDesktop} href="#cuenta">Mi cuenta</a>
          <a className={estilos.carrito} href="#carrito"
            aria-label={`Carrito, ${cantidad} ${cantidad === 1 ? 'unidad' : 'unidades'}`}
            data-cantidad={cantidad} data-lleno={cantidad > 0 ? '' : undefined}>
            <img width="22" height="22" src="/images/carrito.svg" alt="" />
            <span>Carrito · {cantidad}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
