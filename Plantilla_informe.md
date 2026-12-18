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
| DiegoAlcaciega10 | Header y Carrito | taller/carrito |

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

La siguiente tabla indica las revisiones asignadas. Los commits técnicos de la base se realizaron desde la cuenta de Ian con asistencia de Codex. El aporte de Ian está en revisión. Faltan los aportes de Josema y Diego.

| Integrante | Requisitos | Revisión asignada | Commit individual |
|---|---|---|---|
| IanEsco632 | R1, R3, R4 | Productos y TarjetaBebida muestran la cantidad persistente por id | [2c8867e](https://github.com/IanEsco632/vivant/commit/2c8867e) |
| Josema-53 | R2, R5, R6 | Foco, selección y búsqueda sin resultados | Pendiente |
| DiegoAlcaciega10 | R4, R7 | Cantidad, persistencia y eliminación | Pendiente |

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

**Ian Escobar · Productos y TarjetaBebida.** Con Edge a 320 y 1440 px, axe-core registró 0 infracciones antes y 0 después. En ambas versiones Tab y Mayús+Tab permitieron volver al botón «Agregar al pedido: Mineral toronja», y Enter y Espacio sumaron dos unidades. [Antes](evidencias/ian/antes.png), al recargar se perdía el texto de la tarjeta. [Después](evidencias/ian/despues.png), el botón conserva su nombre y queda asociado a «2 en el carrito». La cantidad también se actualizó al reducir y desapareció al eliminar. [Corrección](https://github.com/IanEsco632/vivant/commit/2c8867e).

## 6. Pull requests y dificultades

| Autor previsto | Revisor propuesto | PR, comentario, aprobación y fusión |
|---|---|---|
| IanEsco632 | Josema-53 | [PR 1](https://github.com/IanEsco632/vivant/pull/1) abierto. Pendientes comentario, aprobación y fusión. |
| Josema-53 | DiegoAlcaciega10 | Pendiente |
| DiegoAlcaciega10 | IanEsco632 | Pendiente |

**Filas del carrito.** La altura fija de 100 px dejaba contenido fuera de las tarjetas en Figma. Con el alto automático se obtuvieron 176 px en escritorio y 134 px en móvil. La nueva revisión no detectó desbordes de las filas.

**Prueba de compra.** A 390 y 1440 px se buscó «limon» sin tilde y se comprobó el estado sin resultados. Un pack natural de $3,30 y dos minerales de toronja de $0,85 sumaron $5,00. Con $1,50 de entrega, la confirmación mostró $6,50 y el carrito se vació. No se procesó ningún pago real.

## 7. Uso de IA

| Herramienta | Usuario | Uso y cambios |
|---|---|---|
| Codex | Ian Escobar | Análisis de la consigna, adaptación de la tienda React existente, cambios en Figma, depuración, implementación del contador por bebida, pruebas automatizadas y redacción del borrador. |

**Antes de entregar** · Completar el número y nombres, documentar aportes propios y enlazar los PR revisados. Actualizar el commit final y adjuntar las capturas de React DevTools con App y su estado, y de accesibilidad después de las fusiones. Comprobar los permisos del docente.

