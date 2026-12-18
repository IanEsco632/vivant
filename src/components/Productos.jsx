import Menu from './Menu.jsx'
import MenuItem from './MenuItem.jsx'
import estilos from './Menu.module.css'

export default function Productos({ lista, onAgregar, amplia = false, vitrina = false }) {
  return (
    <Menu amplia={amplia} vitrina={vitrina}>
      {lista.length
        ? lista.map((bebida) => <MenuItem key={bebida.id} menuItem={bebida} onAgregar={onAgregar} />)
        : <p className={estilos['sin-resultados']}>No encontramos bebidas con esos filtros.</p>}
    </Menu>
  )
}
