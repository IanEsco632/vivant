import Resumen from './Resumen.jsx'
import Campo from './Campo.jsx'
import Compacto from './Compacto.jsx'
import Titulo from './Titulo.jsx'
import e from './Compra.module.css'

const ciudades = ['Guayaquil', 'Quito', 'Cuenca', 'Samborondón', 'Durán']

export default function Compra({ lineas, onConfirmar }) {
  return (
    <div className="contenedor pagina">
      <nav className={e['pasos-compra'] + ' solo-desktop'} aria-label="Pasos para comprar">
        <a href="#carrito">1&nbsp; Carrito</a><strong aria-current="step">2&nbsp; Datos y entrega</strong><span>3&nbsp; Confirmación</span>
      </nav>
      <Titulo sobre={<Compacto escritorio="COMPRA COMO INVITADO">PASO 2 DE 3 · DATOS Y ENTREGA</Compacto>} encabezado="¿Dónde llevamos tu pedido?">
        <Compacto escritorio="Completa tus datos y elige cómo prefieres pagar.">Compra como invitado.</Compacto>
      </Titulo>
      <div className={'compra-columnas ' + e['pagina-compra']}>
        <form className={e['form-compra']} id="datos-entrega" onSubmit={onConfirmar}>
          <section className="panel">
            <h2>01&nbsp; Tus datos</h2>
            <div className={e['par-campos']}>
              <Campo name="nombre" placeholder="Tu nombre y apellido" autoComplete="name" minLength={3} required>Nombre completo</Campo>
              <Campo name="telefono" placeholder="Tu número de contacto" type="tel" autoComplete="tel"
                pattern={String.raw`\+?(?:[ \(\)\-]*[0-9]){7,15}[ \(\)\-]*`} maxLength={26} required>Teléfono</Campo>
            </div>
            <Campo name="correo" placeholder="nombre@ejemplo.com" type="email" autoComplete="email" required>
              <Compacto escritorio="Correo electrónico">Correo</Compacto>
            </Campo>
          </section>
          <section className="panel">
            <h2>02&nbsp; <Compacto escritorio="Dirección de entrega">Tu dirección</Compacto></h2>
            <div className={e['par-campos']}>
              <Campo name="ciudad" placeholder="Selecciona tu ciudad" autoComplete="address-level2" list="ciudades" minLength={2} required>Ciudad</Campo>
              <datalist id="ciudades">{ciudades.map((ciudad) => <option key={ciudad} value={ciudad} />)}</datalist>
              <Campo name="sector" placeholder="Tu barrio o sector" autoComplete="address-level3" minLength={2} required>Sector</Campo>
            </div>
            <Campo name="direccion" placeholder="Calle, número y referencia" autoComplete="street-address" minLength={5} required>Dirección</Campo>
            <p className="ayuda-nota solo-desktop">Te confirmaremos la cobertura y el horario de entrega.</p>
          </section>
          <fieldset className={'panel ' + e['forma-pago']}>
            <div role="group" aria-labelledby="titulo-pago">
              <h2 id="titulo-pago">03&nbsp; Forma de pago</h2>
              <div className="acciones">
                <label><input type="radio" name="pago" value="recibir" defaultChecked /><span className="boton"><Compacto escritorio="Pago al recibir">Al recibir</Compacto></span></label>
                <label><input type="radio" name="pago" value="transferencia" /><span className="boton">Transferencia</span></label>
              </div>
              <p className="pequeno solo-desktop">Coordina el pago al confirmar tu pedido.</p>
            </div>
          </fieldset>
          <p className="ayuda-nota solo-desktop">Al confirmar aceptas las condiciones de compra y privacidad.</p>
        </form>
        <div className={e['compra-resumen']}>
          <Resumen lineas={lineas} compra />
          <div className="panel menta solo-desktop"><h2>¿Dudas con tu compra?</h2><p>Visita <a href="#ayuda">Ayuda</a> para conocer cómo<br />coordinamos tu entrega.</p></div>
        </div>
        <p className={'ayuda-nota solo-movil ' + e.condiciones}>Al confirmar aceptas las condiciones de compra y privacidad. La entrega se coordina contigo.</p>
      </div>
    </div>
  )
}
