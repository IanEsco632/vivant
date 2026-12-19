# Mapa del diseño de Vivant a React

Equipo de tres integrantes · Número por confirmar · [Inicio en Figma](https://www.figma.com/design/6bGLqbcCDFRimZ1cUWFeP6?node-id=2-402)

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente |
|---|---|---|
| 01 · Inicio / Desktop y adaptación móvil | App | Elige entre botellas y packs, filtra y agrega al carrito. El contador y el mensaje de la tarjeta reflejan el pedido. |

## 2. Componentes

Responsables del taller por cuenta de GitHub. La tabla cubre el inicio y los controles de búsqueda. Las vistas secundarias de la tienda se conservan como apoyo.

| Capa o función | Componente | Props | children | Se repite | Responsable |
|---|---|---|---|---|---|
| Tienda | App | ninguna | no | no | DiegoAlcaciega10 |
| Cabecera web | Header | cantidad: number | no | no | DiegoAlcaciega10 |
| Inicio | Inicio | carrito: object, onAgregar: function, bebidas: array | no | no | Josema-53 |
| Vitrina y promoción | Seccion | id opcional: string, title: string, descripcion: string, accion: ReactNode, promocion: boolean | sí | dos | IanEsco632 |
| Categorías | Filtros | activo: string, onChange: function, opciones: object | no | sí | Josema-53 |
| Cuadrícula | Productos | carrito: object, lista: array, onAgregar: function, amplia y vitrina: boolean | no | sí | IanEsco632 |
| Tarjeta de bebida | TarjetaBebida | bebida: object, cantidad: number, onAgregar: function | no | sí | IanEsco632 |
| Texto adaptable | Compacto | escritorio: ReactNode | sí | sí | Josema-53 |
| Acción de navegación | Enlace | destino: string, clase: string | sí | sí | DiegoAlcaciega10 |
| Pie | Footer | ninguna | no | no | DiegoAlcaciega10 |
| Buscador | Buscar | carrito: object, onAgregar: function | no | no | Josema-53 |
| Entrada | Campo | atributos de input | sí | sí | Josema-53 |
| Título | Titulo | encabezado y sobre: string | sí | sí | Josema-53 |
| Navegación | Miga | enlaces: array | no | sí | DiegoAlcaciega10 |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| Oferta y origen | Cuatro bebidas y dos packs del proyecto original en src/data/bebidas.js. Importes de demostración en centavos. |
| Clave | bebida.id, estable aunque cambie el orden. |
| Acción | Agregar al pedido desde una tarjeta. |
| Dueño y resultado | App crea una copia del carrito con la nueva cantidad. Header muestra la suma y la tarjeta anuncia el resultado. |
| Evento | onAgregar(id) actualiza el carrito en App. Productos lee carrito[bebida.id] y pasa cantidad a TarjetaBebida. |
| Condiciones | Lista vacía en búsqueda, carrito vacío y límite de 99 unidades. |
| Filtro | Botones con aria-pressed. Inicio deriva la lista con filter durante el render. |
| Efecto | useState(cargarCarrito) lee al iniciar, useEffect con [carrito] escribe en localStorage y useEffect con [cantidad, titulo] actualiza document.title con el contador. El listener de hashchange se retira al desmontar. |

## 4. Estilos de la marca

| Pregunta | Respuesta |
|---|---|
| Identidad | DM Sans local, --ink #12353a, --paper #fcfdfb, --mint #e3f3e8, --lime #e5f374 y --margen clamp(24px, 4.445vw, 64px). |
| Auto Layout | Flex para cabecera, controles y precio. Grid para portada y tarjetas. |
| Módulos | Cada componente importa su archivo homónimo .module.css. Productos usa .productos y TarjetaBebida usa .tarjeta. |
| Contraste | 12,90:1 entre #12353a y #fcfdfb según luminancia relativa WCAG. |

## 5. Revisión con los 8 criterios

Base de comparación [c8632e7](https://github.com/IanEsco632/vivant/commit/c8632e7). Revisión técnica inicial. Cada integrante debe añadir su propia revisión y su commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres | TarjetaBebida | MenuItem | TarjetaBebida · 7812b30 |
| 2 | Props | TarjetaBebida | menuItem: bebida | bebida, onAgregar · 7812b30 |
| 3 | Pureza | Inicio | filtrarBebidas({ categoria, inicio: true }) | El catálogo llega por la prop bebidas · 7812b30 |
| 4 | Contenedores y listas | Seccion y Productos | Dos section independientes, Menu envolvía las tarjetas | Seccion usa title y children dos veces. Se conserva bebida.id en cada li · 7812b30 |
| 5 | Semántica | Header | El aviso precedía a header | header incluye el aviso · 6d53b5c |
| 6 | ARIA e imágenes | TarjetaBebida | Agregar al pedido, enlace de foto duplicado | Nombre con bebida, foto decorativa y único enlace de detalle · e796c0d |
| 7 | Estado y efectos | App | useState(cargarCarrito), clave vivant-carrito-v1 | Se conserva la actualización por copia y el efecto [carrito]. Clave aislada vivant-taller-carrito-v1 · 5c62480 |
| 8 | Archivos | Datos y estilos | src/bebidas.js, App.css | src/data/bebidas.js, comunes.css y módulos por componente · 7812b30 y 5c62480 |

### Revisión individual · Josema-53 (`taller/filtros`)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 3 | Pureza | Buscar | `filtrarBebidas({ buscar })` se llamaba dentro del JSX de Productos | La lista se deriva una vez durante el render y de ella sale el contador `lista.length` · `bce5ecc` |
| 6 | ARIA y accesibilidad | Buscar | Sin forma rápida de borrar la consulta ni anuncio del número de resultados | Botón «Limpiar búsqueda» que devuelve el foco al campo con `useRef` y contador con `aria-live="polite"` y `aria-describedby` · `bce5ecc` |
| 6 | ARIA y accesibilidad | Filtros | Revisión de la base | Tab recorre las cinco categorías con contorno visible y Espacio en Agua mineral deja un solo `aria-pressed="true"` y dos tarjetas. Sin cambios necesarios |

### Revisión individual · DiegoAlcaciega10 (`taller/header-carrito`)

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 6 | ARIA y accesibilidad | Header y Carrito | En móvil el enlace de carrito tenía área táctil de 24×24 px y el botón de vaciar necesitaba mayor contraste visual | Área táctil mínima de 44×44 px en buscar y carrito móvil (`f6dbaa1`) y botón/confirmación enmarcados con borde `--ink` (`a671111`) |
| 7 | Estado y efectos | App y Carrito | No existía vaciado del carrito desde el dueño del estado y `document.title` no mostraba el contador | `vaciarCarrito` en `App.jsx` reemplazando por `{}` vía `onVaciar` con confirmación accesible y foco al estado vacío (`b76ef06`), y `useEffect([cantidad, titulo])` en `document.title` (`0788724`) |
| 8 | Archivos | Carrito | `Carrito.jsx` usaba clases globales en texto (`contenedor pagina`, `solo-desktop`, `panel`) | Migradas a `composes` dentro de `Carrito.module.css` (`58703c1`) |

### Vistas auxiliares conservadas

| Componente | Props | Responsable |
|---|---|---|
| Catalogo | carrito: object, categoriaInicial: string, onAgregar: function | Josema-53 |
| Detalle | bebida: object, onAgregar: function | IanEsco632 |
| Cantidad | valor: number, producto: string, onChange: function | DiegoAlcaciega10 |
| Carrito | lineas: array, onCantidad, onEliminar y onVaciar: function | DiegoAlcaciega10 |
| LineaCarrito | linea: object, onCantidad, onEliminar y refEliminar: function | DiegoAlcaciega10 |
| Resumen | lineas: array, compra: boolean | DiegoAlcaciega10 |
| Compra | lineas: array, onConfirmar: function | DiegoAlcaciega10 |
| Confirmacion | pedido: object | DiegoAlcaciega10 |
| Cuenta | ninguna | Josema-53 |
| Ayuda | seccion: string | Josema-53 |

### Revisión de Ian Escobar · [PR 1](https://github.com/IanEsco632/vivant/pull/1)

En Productos y TarjetaBebida se conservaron los nombres, la lista por id, la semántica y los módulos CSS. Se revisaron las props, la pureza, las regiones de anuncio y el dueño del estado. Antes, `const [confirmacion, setConfirmacion] = useState('')` se reiniciaba al desmontar la tarjeta. Ahora `cantidad={carrito[bebida.id] ?? 0}` refleja el estado de App. El botón queda asociado a la cantidad mediante aria-describedby cuando hay unidades. [Corrección 2c8867e](https://github.com/IanEsco632/vivant/commit/2c8867e).
