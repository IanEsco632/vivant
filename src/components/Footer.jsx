import estilos from './Footer.module.css'

export default function Footer() {
  return (
    <div className={estilos.pie}>
      <footer>
        <div className={estilos.principal}>
          <a className={estilos.marca} href="#inicio" aria-label="Vivant, inicio">vivant</a>
          <p>Frescura para cada momento.</p>
          <nav aria-label="Enlaces de la tienda">
            <a href="#productos">Productos</a><a href="#ayuda/entregas">Entregas</a><a href="#ayuda">Ayuda</a>
            <a className={estilos.privacidad} href="#ayuda/privacidad">Privacidad</a>
          </nav>
        </div>
        <small className={estilos.soloDesktop}>Proyecto de tienda · Precios, packs, disponibilidad y condiciones de entrega de demostración.</small>
        <small className={estilos.soloMovil}>Proyecto de tienda. Precios y entregas<br />de demostración.</small>
      </footer>
    </div>
  )
}
