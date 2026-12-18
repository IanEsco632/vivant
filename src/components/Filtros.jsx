import estilos from './Filtros.module.css'

export default function Filtros({ activo, opciones, onChange }) {
  return (
    <div className={estilos.filtros} role="group" aria-label="Categorías de bebidas">
      {Object.entries(opciones).map(([id, nombre]) => (
        <button key={id} type="button" aria-pressed={activo === id} onClick={() => onChange(id)}>
          {id === 'pack' ? 'Packs' : nombre}
        </button>
      ))}
    </div>
  )
}
