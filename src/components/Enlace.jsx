export default function Enlace({ children, destino, clase = '' }) {
  return <a className={`boton ${clase}`} href={destino}>{children}</a>
}
