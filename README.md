# Vivant

Tienda de bebidas de demostración hecha con React y Vite. Incluye catálogo, búsqueda, detalle de producto, carrito y una compra simulada como invitado.

## Ejecutar

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Usa `npm run build` para compilar, `npm run preview` para revisar la compilación y `npm run lint` para comprobar el código.

## Estructura

- `public/images` contiene las fotos y el ícono de carrito. `public/fonts` contiene la fuente DM Sans.
- `src/components` contiene las vistas y los componentes reutilizables con sus CSS Modules. `Menu` agrupa las tarjetas `MenuItem`.
- `src/App.jsx` conecta las vistas con las rutas hash y el estado de la tienda.
- `src/bebidas.js` reúne las bebidas, sus precios de demostración y la lógica de filtros.
- `src/tienda.js` conserva el carrito en `localStorage` y la confirmación en `sessionStorage`.

La compra utiliza precios y entregas de ejemplo. Los datos de contacto permanecen en el formulario durante la simulación.
