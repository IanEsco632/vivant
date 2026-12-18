export const bebidas = [
  { id: "natural", nombre: "Natural Spring Water", corto: "Agua natural", categoria: "natural", ml: 625, precio: 60, foto: "natural",
    tipo: "Sin gas", texto: "Frescura para acompañar tus planes, tus pausas y cada momento de tu día.", info: "Agua natural sin gas." },
  { id: "mineral-limon", nombre: "Mineral limón", categoria: "mineral", ml: 395, precio: 75, foto: "limon",
    tipo: "Con gas", texto: "Agua mineral con un toque de limón para refrescar tus pausas.", info: "Agua mineral sabor limón." },
  { id: "mineral-toronja", nombre: "Mineral toronja", categoria: "mineral", ml: 625, precio: 85, foto: "toronja",
    tipo: "Con gas", texto: "El toque de toronja que acompaña tus planes y tus pausas.", info: "Agua mineral sabor toronja." },
  { id: "nicetea-limon", nombre: "Nicetea limón", categoria: "te", ml: 330, precio: 65, foto: "nicetea",
    tipo: "Té frío", texto: "Té helado sabor limón para disfrutar bien frío.", info: "Té helado sabor limón." },
  { id: "pack-natural", nombre: "Pack de agua natural", base: "natural", categoria: "pack", ml: 625, precio: 330, foto: "natural" },
  { id: "pack-mineral-limon", nombre: "Pack mineral limón", base: "mineral-limon", categoria: "pack", ml: 395, precio: 420, foto: "limon" },
];

export const categorias = {
  todas: "Todas",
  natural: "Agua natural",
  mineral: "Agua mineral",
  te: "Té helado",
  pack: "Packs para compartir",
};
export const entregar = 150;
export const buscarBebida = (id) => bebidas.find((bebida) => bebida.id === id);
export const moneda = (centavos) => "$" + (centavos / 100).toFixed(2).replace(".", ",");
export const foto = (bebida) => "/images/" + bebida.foto + ".png";
export const detalle = (bebida) => "#producto/" + bebida.id;
export const presentacion = (bebida) => bebida.base ? "6 × " + bebida.ml + " ml · Pack" : bebida.ml + " ml · Botella individual";


const normalizarTexto = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const ordenar = {
  mayor: (a, b) => b.precio - a.precio,
  menor: (a, b) => a.precio - b.precio,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
}

export function filtrarBebidas({
  categoria = 'todas', inicio = false, compra = 'todas', tamanos = [], buscar = '', orden = 'destacados',
} = {}) {
  const consulta = normalizarTexto(buscar.trim())
  const lista = bebidas.filter((bebida) => {
    const volumen = bebida.ml * (bebida.base ? 6 : 1)
    return (categoria === 'todas' || bebida.categoria === categoria)
      && (!inicio || categoria !== 'todas' || !bebida.base)
      && (compra === 'todas' || (compra === 'pack') === Boolean(bebida.base))
      && (!tamanos.length || tamanos.includes(volumen <= 625 ? 'hasta' : 'mas'))
      && normalizarTexto(bebida.nombre + ' ' + categorias[bebida.categoria]).includes(consulta)
  })

  return ordenar[orden] ? lista.sort(ordenar[orden]) : lista
}

export function detalleFormato(bebida) {
  const formato = bebida.base ? '6 botellas de ' + bebida.ml + ' ml' : presentacion(bebida)
  return formato + ' · Precio de ejemplo'
}
