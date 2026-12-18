import estilos from './Cantidad.module.css'

export default function Cantidad({ valor, onChange }) {
  return (
    <div className={estilos.cantidad} role="group" aria-label="Cantidad">
      <button type="button" aria-label="Reducir cantidad" disabled={valor <= 1} onClick={() => onChange(valor - 1)}>−</button>
      <output aria-live="polite">{valor}</output>
      <button type="button" aria-label="Aumentar cantidad" disabled={valor >= 99} onClick={() => onChange(valor + 1)}>+</button>
    </div>
  )
}
