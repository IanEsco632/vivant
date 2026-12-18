import { buscarBebida, entregar } from './data/bebidas.js'

const claveCarrito = 'vivant-taller-carrito-v1'
const clavePedido = 'vivant-taller-pedido-v1'

function leer(almacen, clave) {
  try {
    return JSON.parse(window[almacen].getItem(clave))
  } catch {
    return null
  }
}

function guardar(almacen, clave, datos) {
  try {
    window[almacen].setItem(clave, JSON.stringify(datos))
  } catch {
    // La tienda sigue funcionando si el navegador bloquea el almacenamiento.
  }
}

function normalizar(datos) {
  return Object.fromEntries(Object.entries(datos ?? {}).flatMap(([id, cantidad]) =>
    buscarBebida(id) && Number.isInteger(cantidad) && cantidad > 0
      ? [[id, Math.min(99, cantidad)]]
      : [],
  ))
}

export function obtenerLineas(productos) {
  return Object.entries(productos).map(([id, cantidad]) => {
    const bebida = buscarBebida(id)
    return { bebida, cantidad, total: bebida.precio * cantidad }
  })
}

function pedidoDesdeDatos(datos) {
  if (!datos || !/^VV-\d{4,6}$/.test(datos.id)) return null
  const lineas = obtenerLineas(normalizar(datos.productos))
  if (!lineas.length) return null
  const total = lineas.reduce((suma, linea) => suma + linea.total, entregar)
  return { id: datos.id, lineas, total, pago: datos.pago }
}

export function cargarCarrito() {
  return normalizar(leer('localStorage', claveCarrito))
}

export function guardarCarrito(carrito) {
  guardar('localStorage', claveCarrito, carrito)
}

export function cargarPedido() {
  return pedidoDesdeDatos(leer('sessionStorage', clavePedido))
}

export function guardarPedido(productos, pago) {
  const datos = { id: 'VV-' + String(Date.now()).slice(-6), productos, pago }
  guardar('sessionStorage', clavePedido, datos)
  return pedidoDesdeDatos(datos)
}
