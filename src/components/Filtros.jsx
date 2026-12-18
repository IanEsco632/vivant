import { categorias } from '../bebidas.js'
import estilos from './Filtros.module.css'

export default function Filtros({ activo, inicio = false, onChange }) {
  return (
    <div className={estilos.filtros} data-inicio={inicio} data-activo={activo} role="group" aria-label="Categorías de bebidas">
      {Object.entries(categorias).map(([id, nombre]) => (
        <button key={id} type="button" aria-pressed={activo === id} onClick={() => onChange(id)}>
          {id === 'pack' ? 'Packs' : nombre}
        </button>
      ))}
    </div>
  )
}
