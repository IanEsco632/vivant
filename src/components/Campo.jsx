export default function Campo({ children, ...atributos }) {
  return <label className="campo">{children}<input {...atributos} /></label>
}
