Guía rápida para desplegar en Netlify

1) Preparar repo
 - Crea un repo Git y sube todo el proyecto (incluyendo `assets/` y `CHATGPT/imbox.html`).
 - Asegúrate de que `imbox.html` use rutas relativas para imágenes (./assets/imagen.jpg) si vas a subir las fotos.

2) Conectar a Netlify
 - En Netlify, selecciona "New site from Git" y conecta tu repositorio.
 - Branch: `main` o `master` según tu repo.
 - Build command: dejar vacío para sitio estático HTML/CSS/JS.
 - Publish directory: `/` (raíz) o la carpeta que contenga `imbox.html`.

3) Sube fotos
 - Convención recomendada de nombres: usar el `id` de cada item como nombre de archivo.
   Ej: `mini-pie-manzana.jpg` -> asigna a item con `id: mini-pie-manzana`.
 - Sube los archivos a `assets/` en el repo.
 - Ejecuta `python scripts/map_images.py --dry-run` para ver las coincidencias.
 - Si todo está correcto, ejecutar `python scripts/map_images.py --apply` para actualizar `CHATGPT/imbox.html`.

4) Publica y prueba
 - Netlify desplegará automáticamente cuando hagas push al branch conectado.
 - Revisa la web y valida que las imágenes carguen y los links de WhatsApp funcionen.

Notas:
 - Si prefieres alojar las imágenes en un CDN externo (Cloudinary, S3, etc.), sube las imágenes allí y actualiza `CONFIG.ITEMS[].img` con las URLs.
 - Si necesitas que el script soporte mapeos manuales, puedo añadir un archivo `image-map.json` para mapeo explícito.

Nota específica para publicar `almendrabocaditos/imbox.html` como la página principal:
- He añadido un archivo `_redirects` en la raíz que redirige `/` a `/almendrabocaditos/imbox.html` con código 200. Esto hace que Netlify sirva esa copia como raíz.
- También incluí `netlify.toml` con la misma regla por compatibilidad.

Comandos PowerShell (ejemplo) para subir al remote y desplegar en Netlify:

```powershell
# Añadir remote (sustituye URL por tu repo)
git remote add origin https://github.com/usuario/repo.git
git branch -M main
git push -u origin main
```

En Netlify:
- New site → Import from Git → selecciona el repo → Branch: `main` → Publish directory: `/`.
- Netlify detectará `_redirects` y servirá `almendrabocaditos/imbox.html` como root.

Si prefieres que el archivo real quede en la raíz en lugar de usar redirecciones, puedo mover o duplicar `imbox.html` al root durante el build.
