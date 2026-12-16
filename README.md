# Gym Tracker (PWA)

Archivos listos para un sitio estático:

- `index.html`: la app completa (HTML, CSS y JS sin dependencias ni fuentes externas)
- `manifest.json`: nombre, colores e iconos para instalarla
- `sw.js`: Service Worker que guarda todo en caché para usarla sin conexión
- `icons/`: iconos PNG (192, 512, maskable 512 y apple-touch-icon 180)

## Desplegar
Sube la carpeta tal cual a cualquier hosting HTTPS (el Service Worker exige HTTPS):
- Netlify Drop: arrastra la carpeta en https://app.netlify.com/drop
- GitHub Pages o Cloudflare Pages: sube los archivos a la raíz del repositorio o del proyecto.

Para probar en local: `npx serve .` y abre http://localhost:3000.

## Instalar en el iPhone
Abre la URL en Safari → Compartir → «Añadir a pantalla de inicio». Ábrela una vez con conexión; después funciona offline.

## Actualizar
Cuando cambies archivos, sube `CACHE` en `sw.js` (gym-tracker-v2, v3…). La app se actualiza al abrirla con conexión (puede tardar una apertura más).

## Datos
Se guardan en `localStorage` del dispositivo (clave `gymtracker.v1`). Exporta un respaldo JSON desde Ajustes de vez en cuando: si borras los datos de Safari o desinstalas la app, se pierden.
