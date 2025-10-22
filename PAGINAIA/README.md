Postres Artesanales Almendra — Sitio estático

Estructura básica:
- CHATGPT/imbox.html — archivo principal de la web (configurable desde la variable CONFIG en el <script>)
- almendrabocaditos/imbox.html — copia alterna (si trabajas desde aquí, usar --target en scripts)
- assets/ — fotos de productos (nombrar con los `id` de los items, p.ej. `mini-pie-manzana.jpg`)
- scripts/map_images.py — script para mapear imágenes a `imbox.html` por nombre

Pasos rapidos para preparar repo y Netlify:
1. Añadir imágenes a `assets/` con nombres que correspondan a los `id` en `imbox.html`.
2. Ejecutar `python scripts/map_images.py --dry-run` para ver el plan.
3. Ejecutar `python scripts/map_images.py --apply` para aplicar los cambios (crea backup `imbox.html.bak`).
4. Inicializar repo, agregar remoto y push.
5. Conectar repo a Netlify (New site from Git). Publish dir: `/`.

Si necesitas que el script renombre o mueva imágenes desde una carpeta dada, avísame y lo añado.
