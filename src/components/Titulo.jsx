export default function Titulo({ sobre, encabezado, children }) {
  return (
    <div className="titulo">
      {sobre && <p className="sobre">{sobre}</p>}
      <h1>{encabezado}</h1>
      <p className="bajada">{children}</p>
    </div>
  )
}
