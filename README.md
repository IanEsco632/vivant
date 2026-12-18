# Vivant · Tienda de bebidas

[Diseño en Figma](https://www.figma.com/design/6bGLqbcCDFRimZ1cUWFeP6?node-id=2-402) · [Mapa de componentes](MAPA_FIGMA.md) · [Informe en preparación](Plantilla_informe.md)

Con Node.js 24 y npm instalados, clona el repositorio privado con una cuenta que tenga acceso.

~~~sh
git clone https://github.com/IanEsco632/vivant.git
cd vivant
npm ci
npm run dev
~~~

Abre la dirección que imprime Vite. Para verificar el proyecto ejecuta también `npm run lint` y `npm run build`. Los precios son ilustrativos. La compra se procesa en el navegador sin enviar datos ni cobrar.

## Recorrido para probar

1. En Inicio, elige Agua mineral con el teclado. Se muestran limón y toronja.
2. Agrega una bebida y recarga. El contador conserva las unidades. Cambia el filtro a Todas.
3. Prueba una búsqueda por «limon» y otra sin coincidencias. Vuelve al inicio.
4. Con el carrito vacío, agrega un pack de agua natural y dos minerales de toronja. El subtotal debe ser $5,00 y el total con entrega $6,50.
5. En el carrito modifica cantidades, elimina un producto o continúa con datos ficticios. La confirmación debe vaciar el carrito.

## Trabajo en equipo

Cada integrante actualiza main, crea su propia rama y verifica sus componentes con teclado y herramientas de accesibilidad. Documenten lo que encuentren en su versión, sin atribuirse las correcciones de la base. Cada integrante debe aportar sus propios cambios y abrir su PR. Otro integrante comenta en Files changed, aprueba y fusiona.

| Responsable | Componentes principales | Rama sugerida | Revisión propuesta |
|---|---|---|---|
| Ian Escobar | Productos y TarjetaBebida | taller/tarjeta-bebida | Josema-53 |
| Josema-53 | Filtros y Buscar | taller/filtros | DiegoAlcaciega10 |
| DiegoAlcaciega10 | Header y Carrito | taller/carrito | Ian |

Tras las fusiones, actualicen los enlaces y evidencias del informe. Verifiquen que el docente pueda abrir el repositorio privado y el diseño.
