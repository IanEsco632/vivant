# Vivant · Tienda de bebidas

[Diseño en Figma](https://www.figma.com/design/6bGLqbcCDFRimZ1cUWFeP6?node-id=2-402) · [Mapa de componentes](MAPA_FIGMA.md) · [Informe en preparación](Plantilla_informe.md)

**Empieza por tu tarea** · [Ian](#ianesco632) · [Josema](#josema-53) · [Diego](#diegoalcaciega10) · [Cómo entregar tu aporte](#pasos-para-cada-integrante)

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

### IanEsco632

**Productos y TarjetaBebida** · Rama `taller/tarjeta-bebida` · Solicita revisión a Josema-53 y revisa el PR de DiegoAlcaciega10.

- [ ] Muestra cuántas unidades hay en el carrito por bebida a partir del estado de App.
- [ ] Agrega dos minerales de toronja. Cambia de filtro y recarga. La tarjeta debe seguir indicando dos.
- [ ] Reduce a una unidad y luego elimina la bebida. Verifica que el contador cambie y desaparezca al quedar en cero.

### Josema-53

**Filtros y Buscar** · Rama `taller/filtros` · Solicita revisión a DiegoAlcaciega10 y revisa el PR de IanEsco632.

Trabaja en [Buscar.jsx](src/components/Buscar.jsx), [Filtros.jsx](src/components/Filtros.jsx) y sus módulos CSS. La búsqueda por texto y las categorías ya funcionan.

- [ ] Añade un botón «Limpiar búsqueda» que borre la consulta y devuelva el foco al campo. Incluye un contador de resultados con anuncio accesible. Calcula la cantidad a partir de la lista filtrada.
- [ ] Comprueba que «limon» encuentre tres productos, «xyz» muestre cero y limpiar recupere los seis. Prueba también una consulta con un solo resultado.
- [ ] En Inicio, recorre las categorías con Tab. Selecciona Agua mineral con Espacio. Deben aparecer dos tarjetas y solo el filtro elegido debe tener `aria-pressed="true"`.
- [ ] En el PR de Ian, verifica que la cantidad de una bebida se mantenga al cambiar de filtro y volver.

### DiegoAlcaciega10

**Header y Carrito** · Rama `taller/carrito` · Solicita revisión a IanEsco632 y revisa el PR de Josema-53.

Trabaja en [Header.jsx](src/components/Header.jsx), [Carrito.jsx](src/components/Carrito.jsx) y sus módulos CSS. El pedido ya vive en [App.jsx](src/App.jsx). Agrega allí el manejador y pásalo al carrito por props.

- [ ] Añade «Vaciar carrito» cuando haya productos. Permite cancelar antes de borrar. Al confirmar, sustituye el carrito por un objeto vacío y anuncia el resultado sin duplicar mensajes.
- [ ] Con dos bebidas diferentes, comprueba que cancelar conserve cantidades y total. Al confirmar, el contador debe quedar en cero, el foco debe llegar al estado vacío y la recarga debe conservarlo.
- [ ] Verifica con Tab, Enter y Espacio que todos los controles tengan foco visible y nombre comprensible en móvil y escritorio.
- [ ] En el PR de Josema, verifica que limpiar restaure los seis artículos y el foco vuelva al buscador.

## Pasos para cada integrante

1. Acepta la invitación al repositorio privado. Usa tu propia cuenta de GitHub. Si ya clonaste el proyecto, abre la terminal en la carpeta vivant. Con tus cambios previos guardados, ejecuta lo siguiente.

~~~sh
git switch main
git pull --ff-only origin main
npm ci
~~~

2. Ejecuta **solo** la línea correspondiente a tu usuario si todavía no existe tu rama.

~~~sh
git switch -c taller/tarjeta-bebida  # Ian
git switch -c taller/filtros         # Josema
git switch -c taller/carrito         # Diego
~~~

3. Ejecuta `npm run dev`. Antes de cambiar código, registra la prueba de tu sección, el resultado de Lighthouse o axe, la navegación con teclado y el nombre y rol de cada control en Accessibility. Guarda una captura. Si no hay infracciones automáticas, anota cero y describe lo que comprobaste manualmente.
4. Implementa tu mejora. Repite la misma prueba. Haz un commit por corrección con un mensaje concreto. Revisa `git diff` y selecciona solo tus archivos con `git add`. Usa `git log -1 --oneline` para consultar el identificador.
5. Completa tu fila en las secciones 4 y 5 del [informe](Plantilla_informe.md) y tu revisión en [el mapa](MAPA_FIGMA.md). Incluye antes, después y enlaces a tus commits. Declara cualquier uso de IA en la sección 7. Guarda también estos cambios en un commit.
6. Ejecuta `npm run lint` y `npm run build`. Comprueba la consola del navegador. Si todo funciona, ejecuta `git push -u origin HEAD`. En GitHub abre **Compare & pull request** hacia main. Pide revisión a la persona indicada y añade el enlace del PR en la sección 6 del informe.
7. Como revisor, prueba la rama del compañero, comenta una línea concreta en **Files changed** y solicita cambios si hacen falta. Cuando esté correcto, usa **Review changes → Approve** y fusiona el PR. El autor debe ser distinto del revisor.

Tras las fusiones, actualicen el informe y las capturas de React DevTools y accesibilidad desde main. Verifiquen que el docente pueda abrir el repositorio privado y el diseño.
