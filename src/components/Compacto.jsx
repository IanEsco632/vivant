export default function Compacto({ escritorio, children }) {
  return <><span className="solo-desktop">{escritorio}</span><span className="solo-movil">{children}</span></>
}
