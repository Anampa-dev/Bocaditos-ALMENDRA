# Postres Artesanales Almendra · Carta web con pedidos por WhatsApp

Carta digital de **Postres Artesanales Almendra**, una pastelería de Villa El Salvador (Lima). El cliente revisa los productos, arma su pedido con cantidades y fecha de entrega, y lo envía ya ordenado al WhatsApp del negocio.

**En vivo:** https://anampa-dev.github.io/Bocaditos-ALMENDRA/

## El problema

Los pedidos se tomaban a mano: el cliente preguntaba precios por mensaje, el negocio cotizaba cada vez desde cero y los detalles (cantidades, fecha, lugar de entrega) quedaban repartidos en conversaciones.

## Cómo evolucionó

1. **Pedidos manuales.** Precios y cotizaciones por mensaje, anotaciones en papel.
2. **v1 · App Android.** Un primer prototipo con catálogo, registro de pedidos y mapa de entregas sobre una API REST en PHP y MySQL. El código de esa versión no se conservó.
3. **v2 · Esta web.** Para el tamaño del negocio, una app con servidor propio era más de lo que hacía falta mantener. Esta versión es un sitio estático: sin servidor ni base de datos que mantener, y el pedido llega por el canal que el negocio ya usa a diario.

## Qué hace

- **Carta con filtros y búsqueda** (la búsqueda recorre toda la carta e ignora tildes: "tequeno" encuentra "Tequeños").
- **Armado del pedido**: cada producto tiene sus presentaciones (25, 50, 100 uds…); se suman al pedido y el total se calcula solo. El pedido se guarda en el navegador si el cliente cierra la página.
- **Envío por WhatsApp**: valida nombre y fecha (respetando los días mínimos de anticipación) y abre WhatsApp con un mensaje como este:

  ```
  Hola Almendra, quiero hacer este pedido:

  • 1 × Torta de chocolate (Unidad) — S/ 65
  • 2 × Mini pie de limón (25 uds) — S/ 80

  Total referencial: S/ 145
  Nombre: …
  Fecha de entrega: jueves, 3 de diciembre
  ```

- **Responsive y accesible**: pensado primero para celular; navegable con teclado, con etiquetas para lectores de pantalla y respeto a "reducir movimiento".

## Estructura

```
index.html        Página
css/styles.css    Estilos (CSS propio, sin frameworks ni paso de compilación)
js/carta.js       Carta, precios, fotos y datos de contacto  ← lo único que se edita
js/app.js         Lógica de la carta y del pedido
img/              Favicon e imágenes
```

### Cambiar precios o productos

Todo está en [`js/carta.js`](js/carta.js). Cada producto tiene un `id`, una categoría, un nombre y sus precios:

```js
{ id: "tequenos-queso", cat: "salados", nombre: "Tequeños de queso", precios: [["25 uds", 40], ["50 uds", 60]] },
```

### Añadir fotos reales

1. Guardar la foto en `img/productos/` con el `id` del producto como nombre, por ejemplo `img/productos/tequenos-queso.jpg` (idealmente ~800 px de ancho y menos de 200 KB).
2. Añadir `img: "img/productos/tequenos-queso.jpg"` a ese producto en `js/carta.js`.

Las fotos de la portada y de la historia son **referenciales** (Unsplash, licencia libre) y la página las rotula así. Se reemplazarán por fotos propias del negocio.

## Ver en local

Es HTML estático: basta con abrir `index.html`, o servir la carpeta con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## Publicación

Publicado con GitHub Pages desde la rama `main` (carpeta raíz), sin paso de build: cada push a `main` actualiza la web. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.
