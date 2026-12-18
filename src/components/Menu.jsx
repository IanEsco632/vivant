import estilos from './Menu.module.css'

export default function Menu({ amplia = false, vitrina = false, children }) {
  const clase = [estilos.productos, amplia && estilos['cuadrilla-inicio'], vitrina && estilos.vitrina].filter(Boolean).join(' ')
  return <div className={clase}>{children}</div>
}
