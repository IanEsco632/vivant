# Mapa del diseño de Vivant a React

Equipo de tres integrantes · Número y nombres por confirmar · [Inicio en Figma](https://www.figma.com/design/6bGLqbcCDFRimZ1cUWFeP6?node-id=2-402)

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente |
|---|---|---|
| 01 · Inicio / Desktop y adaptación móvil | App | Elige entre botellas y packs, filtra y agrega al carrito. El contador y el mensaje de la tarjeta reflejan el pedido. |

## 2. Componentes

Reparto propuesto. A corresponde a Ian Escobar, B y C a sus compañeros. La tabla cubre el inicio y los controles de búsqueda. Las vistas secundarias de la tienda se conservan como apoyo.

| Capa o función | Componente | Props | children | Se repite | Responsable |
|---|---|---|---|---|---|
| Tienda | App | ninguna | no | no | C |
| Cabecera web | Header | cantidad: number | no | no | C |
| Inicio | Inicio | onAgregar: function, bebidas: array | no | no | B |
| Vitrina y promoción | Seccion | title: string, descripcion: string, accion: ReactNode, promocion: boolean | sí | dos | A |
| Categorías | Filtros | activo: string, onChange: function, opciones: object | no | sí | B |
| Cuadrícula | Productos | lista: array, onAgregar: function, amplia y vitrina: boolean | no | sí | A |
| Tarjeta de bebida | TarjetaBebida | bebida: object, onAgregar: function | no | sí | A |
| Texto adaptable | Compacto | escritorio: ReactNode | sí | sí | B |
| Acción de navegación | Enlace | destino: string, clase: string | sí | sí | C |
| Pie | Footer | ninguna | no | no | C |
| Buscador | Buscar | onAgregar: function | no | no | B |
| Entrada | Campo | atributos de input | sí | sí | B |
| Título | Titulo | encabezado y sobre: string | sí | sí | B |
| Navegación | Miga | enlaces: array | no | sí | C |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| Oferta y origen | Cuatro bebidas y dos packs del proyecto original en src/data/bebidas.js. Importes de demostración en centavos. |
| Clave | bebida.id, estable aunque cambie el orden. |
| Acción | Agregar al pedido desde una tarjeta. |
| Dueño y resultado | App crea una copia del carrito con la nueva cantidad. Header muestra la suma y la tarjeta anuncia el resultado. |
| Evento | onAgregar(id) llama a agregar en App y devuelve el mensaje. |
| Condiciones | Lista vacía en búsqueda, carrito vacío y límite de 99 unidades. |
| Filtro | Botones con aria-pressed. Inicio deriva la lista con filter durante el render. |
| Efecto | useState(cargarCarrito) lee al iniciar y useEffect con [carrito] escribe en localStorage. La escritura es síncrona. El listener de hashchange sí se retira al desmontar. |

## 4. Estilos de la marca

| Pregunta | Respuesta |
|---|---|
| Identidad | DM Sans local, --ink #12353a, --paper #fcfdfb, --mint #e3f3e8, --lime #e5f374 y --margen clamp(24px, 4.445vw, 64px). |
| Auto Layout | Flex para cabecera, controles y precio. Grid para portada y tarjetas. |
| Módulos | Cada componente importa su archivo homónimo .module.css. Productos usa .productos y TarjetaBebida usa .tarjeta. |
| Contraste | Se comprobará sobre el fondo del inicio. |

## 5. Revisión con los 8 criterios

Se completará con las diferencias respecto de la tienda base y los commits correspondientes.
