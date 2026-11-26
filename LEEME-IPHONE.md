# Cómo llevar la Guía 29N en tu iPhone (100% Offline)

Esta aplicación se entrega en **dos formatos complementarios** pensados para que nunca te falle el día de las elecciones (29 de noviembre de 2026), incluso en Modo Avión o sin cobertura dentro del colegio electoral.

---

## Opción 1 · Archivo único en iCloud Drive (cero configuración)

1. Copia el archivo **`dist/guia-29n-icloud.html`** a tu carpeta de **iCloud Drive** desde el Mac (o envíatelo por AirDrop al iPhone y elige *Guardar en Archivos*).
2. En el iPhone, abre la app **Archivos → iCloud Drive**, mantén pulsado el archivo y elige **Descargar ahora** para asegurarte de que está guardado físicamente en el teléfono (sin el icono de la nube).
3. Tócalo para abrirlo directamente. Todo el CSS, la lógica, los iconos y el contenido de ambos manuales están incrustados dentro de ese único archivo.

> **Consejo para iOS**: La vista rápida de la app *Archivos* (Quick Look) funciona perfectamente para consultar toda la guía y usar los asistentes interactivos, pero al cerrar la vista rápida iOS puede borrar las casillas marcadas. Si quieres conservar tus checklists y abrirla como una app a pantalla completa con icono en tu pantalla de inicio, usa la **Opción 2**.

---

## Opción 2 · Instalada como App en pantalla de inicio de iPhone (Recomendada)

Al instalarla como PWA desde Safari, tendrás un icono **29N Mesa** en tu pantalla de inicio, abrirá a pantalla completa sin barras de Safari, guardará permanentemente tus checklists y notas, y funcionará 100% sin conexión gracias al Service Worker.

1. Sube la carpeta completa **`guia-29n-mesa/`** a un hosting HTTPS gratuito (tarda 30 segundos):
   - **Netlify Drop**: entra en `app.netlify.com/drop` desde el Mac y arrastra la carpeta `guia-29n-mesa/`.
   - **GitHub Pages**: sube la carpeta a un repositorio y activa Pages.
2. Abre esa dirección HTTPS una vez en **Safari en tu iPhone** (antes del 29N).
3. Pulsa el botón **Compartir** (cuadrado con flecha hacia arriba) → **Añadir a pantalla de inicio** → **Añadir**.
4. Activa el **Modo Avión** y abre el icono **29N Mesa** para comprobar que carga al instante sin internet.

---

## Prueba local rápida en tu Mac

Desde Terminal en la carpeta `guia-29n-mesa`:

```sh
python3 -m http.server 8080
```

Y abre `http://localhost:8080` en Safari o Chrome.

Si modificas algún archivo y quieres regenerar la versión de archivo único para iCloud:

```sh
node scripts/build-singlefile.mjs
```
