# Vivant · Tienda de bebidas

**Taller de React · Unidad 2 · Borrador de trabajo**

## 1. Datos

| Campo | Valor |
|---|---|
| Equipo | Número pendiente. Ian Escobar, Josema-53 y DiegoAlcaciega10. |
| Emprendimiento | Venta de agua natural, minerales saborizadas y té frío por unidad o pack. La compra es una simulación para clientes de la tienda. |
| Diseño | [Inicio de Vivant en Figma](https://www.figma.com/design/6bGLqbcCDFRimZ1cUWFeP6?node-id=2-402) |
| Repositorio | [IanEsco632/vivant](https://github.com/IanEsco632/vivant) · Privado |
| Código revisado | [1297024](https://github.com/IanEsco632/vivant/commit/1297024) · Repetir la revisión tras fusionar los PR del equipo. |
| Verificación | npm run lint y npm run build sin errores. |

## 2. Reparto

| Responsable | Componentes principales | Rama prevista |
|---|---|---|
| Ian Escobar · IanEsco632 | Productos y TarjetaBebida | taller/tarjeta-bebida |
| Josema-53 | Filtros y Buscar | taller/filtros |
| DiegoAlcaciega10 | Header y Carrito | taller/header-carrito |

## 3. La app del emprendimiento

El inicio adapta el diseño de escritorio y móvil. Las seis opciones se muestran juntas y los packs llevan una insignia de seis unidades. La ficha, el carrito y la compra permiten comprobar el recorrido. El prototipo de Figma usa una ficha compartida y un pedido fijo. React obtiene la información de cada selección. Los precios son de demostración.

| Requisito | Comportamiento y archivo en src/ | Commit |
|---|---|---|
| R1 · Diseño | Inicio y seis artículos en data/bebidas.js | [7812b30](https://github.com/IanEsco632/vivant/commit/7812b30) |
| R2 · Marca | DM Sans y variables en index.css, módulos por componente | [5c62480](https://github.com/IanEsco632/vivant/commit/5c62480) |
| R3 · Catálogo | Seccion.jsx usa useId y children. Productos.jsx usa map y bebida.id | [7812b30](https://github.com/IanEsco632/vivant/commit/7812b30) |
| R4 · Pedido | TarjetaBebida.jsx envía el id a App.jsx. Header.jsx refleja la cantidad | [e796c0d](https://github.com/IanEsco632/vivant/commit/e796c0d) |
| R5 · Vistas | Productos.jsx avisa si la búsqueda queda vacía | [7812b30](https://github.com/IanEsco632/vivant/commit/7812b30) |
| R6 · Filtros | Filtros.jsx señala la opción con aria-pressed. Inicio.jsx deriva la lista | [86390c2](https://github.com/IanEsco632/vivant/commit/86390c2) |
| R7 · Efecto | App.jsx guarda el estado en localStorage mediante tienda.js | [5c62480](https://github.com/IanEsco632/vivant/commit/5c62480) |

## 4. Aporte por integrante

La siguiente tabla indica las revisiones asignadas. Los commits técnicos de la base se realizaron desde la cuenta de Ian con asistencia de Codex. Los aportes de Josema y Diego ya se integraron en main. El de Ian cuenta con aprobación de Josema.

| Integrante | Requisitos | Revisión asignada | Commit individual |
|---|---|---|---|
| IanEsco632 | R1, R3, R4 | Productos y TarjetaBebida muestran la cantidad persistente por id | [2c8867e](https://github.com/IanEsco632/vivant/commit/2c8867e) |
| Josema-53 | R2, R5, R6 | Foco, selección, búsqueda sin resultados, limpiar búsqueda y contador de resultados | [bce5ecc](https://github.com/IanEsco632/vivant/commit/bce5ecc) |
| DiegoAlcaciega10 | R4, R7 | Cantidad, vaciado con confirmación, persistencia y título dinámico | [b76ef06](https://github.com/IanEsco632/vivant/commit/b76ef06), [f6dbaa1](https://github.com/IanEsco632/vivant/commit/f6dbaa1), [58703c1](https://github.com/IanEsco632/vivant/commit/58703c1), [0788724](https://github.com/IanEsco632/vivant/commit/0788724), [a671111](https://github.com/IanEsco632/vivant/commit/a671111) |

El carrito debe conservar el resto de bebidas al cambiar una cantidad. El actualizador parte del estado anterior y modifica exclusivamente su copia.

~~~jsx
setCarrito((anterior) => {
  const siguiente = { ...anterior }
  if (valor > 0) siguiente[id] = Math.min(99, valor)
  else delete siguiente[id]
  return siguiente
})
~~~

## 5. Accesibilidad

Lighthouse obtuvo 100/100 en el inicio (CLI, Chrome aislado, sin extensiones). [Captura preliminar](Vivant_accesibilidad_preliminar.png). Pruebas de la base con axe-core, navegación de teclado automatizada y árbol de accesibilidad. En el inicio de escritorio se pasó de una infracción de región a cero. La versión revisada obtuvo cero infracciones en 320, 390, 768 y 1440 px. Los hallazgos manuales de cada integrante se registrarán en su PR.

| Área | Antes | Después y evidencia |
|---|---|---|
| TarjetaBebida | Dos enlaces al mismo destino y botón genérico | Un enlace y botón «Agregar al pedido: Natural Spring Water». Enter agrega una unidad. [e796c0d](https://github.com/IanEsco632/vivant/commit/e796c0d) |
| Filtros | Foco blanco sobre fondo claro | Contorno oscuro de 3 px. Tab y Mayús+Tab recorren las opciones. Espacio selecciona Agua mineral. [86390c2](https://github.com/IanEsco632/vivant/commit/86390c2) |
| Header | El aviso quedaba fuera de una región | El encabezado incluye el aviso. El enlace anuncia «Carrito, 1 unidad». [6d53b5c](https://github.com/IanEsco632/vivant/commit/6d53b5c) |
| Carrito | axe detectó un salto de h1 a h3 | Cada bebida tiene h2. Cero infracciones al repetir en ambos tamaños. [1297024](https://github.com/IanEsco632/vivant/commit/1297024) |
| Header y Carrito (DiegoAlcaciega10) | Carrito sin opción de vaciado; área táctil móvil de 24×24 px en carrito; clases globales en texto en Carrito.jsx; pestaña sin contador | Vaciar carrito enmarcado con confirmación accesible (Cancelar / Sí, vaciar carrito), foco al estado vacío y anuncio único en `role="status"` ([b76ef06](https://github.com/IanEsco632/vivant/commit/b76ef06), [a671111](https://github.com/IanEsco632/vivant/commit/a671111)); área táctil de 44×44 px en móvil ([f6dbaa1](https://github.com/IanEsco632/vivant/commit/f6dbaa1)); CSS Modules con `composes` ([58703c1](https://github.com/IanEsco632/vivant/commit/58703c1)); contador en `document.title` ([0788724](https://github.com/IanEsco632/vivant/commit/0788724)). Verificado con teclado (`Tab`, `Shift+Tab`, `Enter`, `Espacio`) y nombres accesibles en 390 y 1440 px. |
| Buscar y Filtros (Josema-53) | Para borrar la consulta había que vaciar el campo a mano y no se indicaba cuántas bebidas coincidían | Botón «Limpiar búsqueda» que vacía la consulta y devuelve el foco al campo. Contador «N bebidas encontradas» con `aria-live="polite"`, calculado desde la lista filtrada y enlazado al campo con `aria-describedby`. «limon» muestra 3, «toronja» 1, «xyz» 0 y limpiar recupera las 6. En Inicio, Tab recorre las categorías y Espacio en Agua mineral deja dos tarjetas con un solo `aria-pressed="true"`. Sin errores en consola. [bce5ecc](https://github.com/IanEsco632/vivant/commit/bce5ecc) |

**Ian Escobar · Productos y TarjetaBebida.** Con Edge a 320 y 1440 px, axe-core registró 0 infracciones antes y 0 después. En ambas versiones Tab y Mayús+Tab permitieron volver al botón «Agregar al pedido: Mineral toronja», y Enter y Espacio sumaron dos unidades. [Antes](evidencias/ian/antes.png), al recargar se perdía el texto de la tarjeta. [Después](evidencias/ian/despues.png), el botón conserva su nombre y queda asociado a «2 en el carrito». La cantidad también se actualizó al reducir y desapareció al eliminar. [Corrección](https://github.com/IanEsco632/vivant/commit/2c8867e).

## 6. Pull requests y dificultades

| Autor previsto | Revisor propuesto | PR, comentario, aprobación y fusión |
|---|---|---|
| IanEsco632 | Josema-53 | [PR 1](https://github.com/IanEsco632/vivant/pull/1) · Josema verificó el contador y sugirió un valor por defecto para el carrito. Aprobado y fusionado por Josema-53. |
| Josema-53 | DiegoAlcaciega10 | [PR #2](https://github.com/IanEsco632/vivant/pull/2) · Diego verificó el foco y el contador, dejó dos comentarios en Conversation y fusionó el PR. GitHub no registra una aprobación formal en Reviews. |
| DiegoAlcaciega10 | IanEsco632 | [PR #3](https://github.com/IanEsco632/vivant/pull/3) · [Revisión aprobada](https://github.com/IanEsco632/vivant/pull/3#pullrequestreview-6419844150) y fusionada. Cancelar mantuvo las dos bebidas y el total. Al vaciar, el foco pasó al estado vacío. |

**Filas del carrito.** La altura fija de 100 px dejaba contenido fuera de las tarjetas en Figma. Con el alto automático se obtuvieron 176 px en escritorio y 134 px en móvil. La nueva revisión no detectó desbordes de las filas.

**Prueba de compra.** A 390 y 1440 px se buscó «limon» sin tilde y se comprobó el estado sin resultados. Un pack natural de $3,30 y dos minerales de toronja de $0,85 sumaron $5,00. Con $1,50 de entrega, la confirmación mostró $6,50 y el carrito se vació. No se procesó ningún pago real.

## 7. Uso de IA

| Herramienta | Usuario | Uso y cambios |
|---|---|---|
| Codex | Ian Escobar | Análisis de la consigna, adaptación de la tienda React existente, cambios en Figma, depuración, implementación del contador por bebida, pruebas automatizadas, revisión asistida del carrito, resolución de conflictos y redacción del borrador. |
| Claude Code | Josema-53 | Revisión y corrección del código de Buscar y Filtros, manejo de los PR y del versionamiento en Git y GitHub. |
| Antigravity | DiegoAlcaciega10 | Se utilizó para identificar y corregir errores, completar funcionalidades pendientes, mejorar el diseño y la accesibilidad de la interfaz, optimizar la organización del código y recibir recomendaciones para el desarrollo y la documentación del proyecto. |

**Antes de entregar** · Completar el número y nombres, documentar aportes propios y enlazar los PR revisados. Actualizar el commit final y adjuntar las capturas de React DevTools con App y su estado, y de accesibilidad después de las fusiones. Comprobar los permisos del docente.

