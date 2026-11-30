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

- **Carta con foto, filtros y búsqueda**: los packs para eventos van primero; la barra de categorías y el buscador quedan fijos al bajar, y la búsqueda recorre toda la carta e ignora tildes ("tequeno" encuentra "Tequeños").
- **Precio por unidad**: cada presentación muestra cuánto sale cada bocadito (ej. 25 uds a S/ 40 → S/1.60 c/u), para comparar al armar un evento.
- **Armado del pedido**: cada producto tiene sus presentaciones (25, 50, 100 uds…); se suman al pedido y el total se calcula solo. En computadora el pedido es una columna fija junto a la carta; en celular, una barra inferior que abre una hoja con el detalle. El pedido se guarda en el navegador si el cliente cierra la página.
- **Envío por WhatsApp**: valida nombre y fecha (respetando los días mínimos de anticipación) y abre WhatsApp con un mensaje como este:

  ```
  Hola Almendra, quiero hacer este pedido:

  • 1 × Torta de chocolate (Unidad) — S/ 65
  • 2 × Mini pie de limón (25 uds) — S/ 80

  Total referencial: S/ 145
  Nombre: …
  Fecha de entrega: jueves, 3 de diciembre
  Entrega: estación del tren (…)
  ```

- **Responsive y accesible**: pensado primero para celular (tarjetas compactas, botones táctiles grandes); navegable con teclado, contraste AA, etiquetas para lectores de pantalla y respeto a "reducir movimiento".
- **Liviano**: sin frameworks; fuentes propias (Shrikhand y Figtree, alojadas en `fonts/`); fotos en WebP de ~35 KB que cargan a medida que se bajan.

## Estructura

```
index.html        Página
css/styles.css    Estilos (CSS propio, sin frameworks ni paso de compilación)
js/carta.js       Carta, precios, fotos y datos de contacto  ← lo único que se edita
js/app.js         Lógica de la carta y del pedido
fonts/            Tipografías (WOFF2)
img/referencial/  Fotos de banco rotuladas como referenciales (+ creditos.json)
PRODUCT.md        Contexto del negocio para futuras mejoras de diseño
```

### Cambiar precios o productos

Todo está en [`js/carta.js`](js/carta.js). Cada producto tiene un `id`, una categoría, un nombre y sus precios:

```js
{ id: "tequenos-queso", cat: "salados", nombre: "Tequeños de queso", precios: [["25 uds", 40], ["50 uds", 60]] },
```

### Fotos

Hoy **todas las fotos son referenciales**: vienen de [Unsplash](https://unsplash.com/es) (licencia libre), se eligieron a mano una por una para que se parezcan al producto, y la página rotula cada una como "Foto referencial". Los créditos de cada autor están en `img/referencial/creditos.json` y se muestran al pie de la página. Algunos productos muy peruanos (causitas, petipán, niditos de amor) usan la foto más parecida que había.

Para reemplazarlas por fotos reales del negocio:

1. Guardar la foto en `img/productos/` con el `id` del producto como nombre, por ejemplo `img/productos/tequenos-queso.webp` (unos 720 × 540 px, idealmente menos de 100 KB).
2. Añadir `img: "img/productos/tequenos-queso.webp"` a ese producto en `js/carta.js`. La etiqueta "Foto referencial" desaparece sola para ese producto.

La portada y la historia se cambian en `fotos` dentro del mismo archivo.

## Ver en local

Es HTML estático: basta con abrir `index.html`, o servir la carpeta con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## Publicación

Publicado con GitHub Pages desde la rama `main` (carpeta raíz), sin paso de build: cada push a `main` actualiza la web. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.
