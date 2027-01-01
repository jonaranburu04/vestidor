# vestidor

Vestidor en el móvil: ropa por armarios y conjuntos según color, tiempo y ocasión. Web instalable, sin servidor y sin cuentas: la ropa y las fotos se guardan solo en el móvil (IndexedDB).

- `app.js` pantallas · `motor.js` colores y conjuntos · `datos.js` guardado y copia · `foto.js` recorte y reconocimiento · `sw.js` funcionamiento sin conexión
- **Al cambiar cualquier archivo, sube `VERSION` en `sw.js`.** Si no, los móviles con la app instalada no reciben el cambio.
- `?muestra` abre la app con ropa de ejemplo en un almacén aparte.
- No cambiar la dirección ni los nombres de las bases de datos: la app instalada perdería la ropa.
- `prueba/`: página de prueba del recorte. La app usa su `recorte.js` y su carpeta `lib/`, no borrarla.

Terceros: Instrument Sans (OFL), EfficientNet-Lite0 y MediaPipe (Google, Apache-2.0), el resto en `prueba/lib/LICENCIAS.txt`. El tiempo viene de [Open-Meteo](https://open-meteo.com) (CC BY 4.0).
