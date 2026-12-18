import estilos from './Cantidad.module.css'

export default function Cantidad({ valor, producto, onChange }) {
  return (
    <div className={estilos.cantidad} role="group" aria-label="Cantidad">
      <button type="button" aria-label={`Reducir cantidad de ${producto}`} disabled={valor <= 1} onClick={() => onChange(valor - 1)}>−</button>
      <output aria-live="polite">{valor}</output>
      <button type="button" aria-label={`Aumentar cantidad de ${producto}`} disabled={valor >= 99} onClick={() => onChange(valor + 1)}>+</button>
    </div>
  )
}
