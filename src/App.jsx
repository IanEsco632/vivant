import styles from './App.module.css'
import { useEffect, useRef, useState } from 'react'
import './comunes.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './components/Inicio.jsx'
import Catalogo from './components/Catalogo.jsx'
import Detalle from './components/Detalle.jsx'
import Carrito from './components/Carrito.jsx'
import Compra from './components/Compra.jsx'
import Confirmacion from './components/Confirmacion.jsx'
import Buscar from './components/Buscar.jsx'
import Cuenta from './components/Cuenta.jsx'
import Ayuda from './components/Ayuda.jsx'
import { bebidas, buscarBebida, categorias } from './data/bebidas.js'
import { cargarCarrito, cargarPedido, guardarCarrito, guardarPedido, obtenerLineas } from './tienda.js'

const nombresPagina = {
  inicio: 'Tienda de bebidas',
  productos: 'Catálogo',
  carrito: 'Carrito',
  compra: 'Finalizar compra',
  confirmacion: 'Pedido confirmado',
  buscar: 'Buscar bebidas',
  cuenta: 'Mi cuenta',
  ayuda: 'Ayuda',
}

function leerRuta(hash) {
  const [pagina, seccion = ''] = hash.slice(1).split('/')
  if (pagina === 'producto' || Object.hasOwn(nombresPagina, pagina)) return { pagina, seccion }
  return { pagina: 'inicio', seccion: '' }
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const [carrito, setCarrito] = useState(cargarCarrito)
  const [pedido, setPedido] = useState(cargarPedido)
  const [estado, setEstado] = useState('')
  const principal = useRef(null)
  const lineas = obtenerLineas(carrito)
  const cantidad = Object.values(carrito).reduce((suma, valor) => suma + valor, 0)

  const { pagina, seccion } = leerRuta(hash)
  const bebida = pagina === 'producto' ? buscarBebida(seccion) : null
  const destino = pagina === 'producto' && !bebida ? '#productos'
    : pagina === 'compra' && !lineas.length ? '#carrito' : ''
  const titulo = bebida?.nombre ?? nombresPagina[pagina]

  useEffect(() => {
    const actualizarRuta = () => setHash(window.location.hash)
    window.addEventListener('hashchange', actualizarRuta)
    return () => window.removeEventListener('hashchange', actualizarRuta)
  }, [])

  useEffect(() => {
    document.title = cantidad > 0 ? `Vivant | ${titulo} (${cantidad})` : `Vivant | ${titulo}`
  }, [cantidad, titulo])

  useEffect(() => {
    if (destino) {
      window.location.replace(destino)
      return
    }

    if (pagina === 'inicio' && seccion === 'explorar') {
      const vitrina = document.getElementById('vitrina')
      vitrina?.focus({ preventScroll: true })
      vitrina?.scrollIntoView()
    } else {
      const foco = pagina === 'buscar' ? document.getElementById('buscar-bebida') : principal.current
      foco?.focus({ preventScroll: true })
      window.scrollTo({ top: 0 })
    }
  }, [destino, hash, pagina, seccion])

  useEffect(() => guardarCarrito(carrito), [carrito])

  function modificarCantidad(id, valor) {
    setCarrito((anterior) => {
      const siguiente = { ...anterior }
      if (valor > 0) siguiente[id] = Math.min(99, valor)
      else delete siguiente[id]
      return siguiente
    })
  }

  function agregar(id, unidades = 1) {
    const producto = buscarBebida(id)
    const anterior = carrito[id] ?? 0
    const siguiente = Math.min(99, anterior + unidades)
    modificarCantidad(id, siguiente)
    const mensaje = siguiente === anterior
      ? `Ya tienes la cantidad máxima de ${producto.nombre}.`
      : `${producto.nombre}: ${siguiente} ${siguiente === 1 ? 'unidad' : 'unidades'} en tu carrito.`
    return mensaje
  }

  function agregarDesdeDetalle(id, unidades) {
    setEstado(agregar(id, unidades))
    window.location.hash = '#carrito'
    setHash('#carrito')
  }

  function cambiarCantidad(id, valor) {
    modificarCantidad(id, valor)
    setEstado(`${buscarBebida(id).nombre}: cantidad actualizada a ${valor}.`)
  }

  function eliminar(id) {
    modificarCantidad(id, 0)
    setEstado(`${buscarBebida(id).nombre} se eliminó del carrito.`)
  }

  function vaciarCarrito() {
    setCarrito({})
    setEstado('Se vació el carrito.')
  }

  function confirmar(evento) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    const nuevoPedido = guardarPedido(carrito, datos.get('pago'))
    setPedido(nuevoPedido)
    setCarrito({})
    window.location.hash = '#confirmacion'
    setHash('#confirmacion')
  }

  function mostrarPagina() {
    if (destino) return null

    switch (pagina) {
      case 'productos':
        return <Catalogo carrito={carrito} key={hash} categoriaInicial={Object.hasOwn(categorias, seccion) ? seccion : 'todas'} onAgregar={agregar} />
      case 'producto':
        return <Detalle key={hash} bebida={bebida} onAgregar={agregarDesdeDetalle} />
      case 'carrito':
        return <Carrito lineas={lineas} onCantidad={cambiarCantidad} onEliminar={eliminar} onVaciar={vaciarCarrito} />
      case 'compra':
        return <Compra lineas={lineas} onConfirmar={confirmar} />
      case 'confirmacion':
        return <Confirmacion pedido={pedido} />
      case 'buscar':
        return <Buscar carrito={carrito} key={hash} onAgregar={agregar} />
      case 'cuenta':
        return <Cuenta />
      case 'ayuda':
        return <Ayuda key={hash} seccion={seccion} />
      default:
        return <Inicio carrito={carrito} bebidas={bebidas} key={hash} onAgregar={agregar} />
    }
  }

  return (
    <>
      <a className={styles.salto} href="#contenido" onClick={(evento) => {
        evento.preventDefault()
        principal.current.focus()
        principal.current.scrollIntoView()
      }}>Saltar al contenido</a>
      <Header cantidad={cantidad} />
      <main id="contenido" ref={principal} tabIndex={-1}>{mostrarPagina()}</main>
      <Footer />
      <p className={styles.soloLectores} role="status">{estado}</p>
    </>
  )
}
