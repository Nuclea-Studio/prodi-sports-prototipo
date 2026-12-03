# Aztlán en puntos · el parque en una nube de puntos

Sección de pantalla completa con Aztlán Parque Urbano dibujado en casi 400 mil puntos: el suelo y las fachadas salen del mapa ilustrado del parque y los juegos están modelados con sus medidas reales. Se puede girar el parque, elegir seis atracciones (la cámara viaja a cada una) y darle play a un recorrido estilo dron de un minuto. De cerca aparece el detalle fino de cada juego.

## Qué trae

| Archivo | Para qué |
|---|---|
| `aztlan-puntos.html` | El fragmento que se pega en la página |
| `aztlan-puntos.css` | Estilos. Todo vive bajo `.az` |
| `aztlan-puntos.js` | La escena 3D, el índice, las fichas y el recorrido (módulo, usa Three.js) |
| `aztlan-puntos.bin` | Los puntos del parque (3.2 MB) |
| `aztlan-rutas.json` | Las vías de los juegos que usa el recorrido |
| `index.html` | Demostración de la sección sola |
| `herramientas/` | El script que genera los puntos y el mapa de origen. No se sube al sitio |

## Cómo integrarla

1. Copia esta carpeta al sitio en `v4/web/secciones/aztlan-puntos/`. El `.bin` y el `.json` tienen que quedar junto al `.js`, porque los busca en su misma carpeta.
2. En el `<head>`, después de `sitio.css`:
   ```html
   <link rel="stylesheet" href="secciones/aztlan-puntos/aztlan-puntos.css">
   ```
   Y antes de cerrar el `<body>`, después de `carga.js`:
   ```html
   <script type="module" src="secciones/aztlan-puntos/aztlan-puntos.js"></script>
   ```
3. Pega el contenido de `aztlan-puntos.html` donde vaya la sección. Yo la probé justo antes de `<section class="sec" id="presencia">`.
4. Three.js: no hay que agregar nada. La portada ya trae el `importmap` con `three@0.160.0`, que es la versión que usa la sección. Si algún día se cambia esa versión, conviene probar la sección otra vez.
5. Fuentes y colores: toma los de `sitio.css` (`--f-titulo`, `--f-texto`, `--f-etiqueta`, `--aztlan`, `--aztlan-300`, `tono-aztlan`), así que se ve igual que el resto de la portada sin cargar nada extra.

Para ver la demostración, ya copiada en su lugar: `python3 -m http.server` desde la raíz del repo y abrir `http://localhost:8000/v4/web/secciones/aztlan-puntos/`. Necesita servidor: abriendo el archivo directo, el navegador no deja leer el `.bin`.

## Lo que ya resuelve

- No cambia estilos globales: todo está bajo `.az` y los ids empiezan con `az-`. Convive con Lenis, con la pantalla de carga y con el resto de la portada.
- Se probó dentro de la portada de `v4/web` con Lenis activo, en escritorio y en móvil, sin errores: la rueda del mouse sobre el parque sigue bajando la página, arrastrar gira el parque, las atracciones y el recorrido funcionan, y al salir del recorrido vuelve a la vista general.
- Si le das play con la sección a medias en pantalla, primero se acomoda sola al borde para que los controles queden a la vista. También se alinea al borde si alguien llega con un enlace a `#aztlan-puntos`.
- Solo dibuja cuando está en pantalla, así que no gasta batería mientras se ve otra sección.
- Si el 3D no puede arrancar (navegador sin WebGL o el CDN caído), a los 4 segundos se muestran igual el título, el texto y las cifras.
- Respeta "reducir movimiento": la entrada no se anima y el recorrido pasa de atracción en atracción sin vuelo.
- Teclado: Esc sale del recorrido o de una atracción y regresa a la vista general.

## Datos

- Las seis atracciones (nombre, tipo, dato, texto y liga) están en el arreglo `ATR` al inicio de `aztlan-puntos.js`. Las cifras de abajo (6 ha, 33 atracciones, 85 m, 4,000 mdp) están en el fragmento HTML.
- El recorrido del dron está en la función `guion()` de `aztlan-puntos.js`: son puntos de paso con lo que ve la cámara en cada uno, y el tiempo total sale de ahí.
- Para regenerar los puntos (por ejemplo, si cambia el mapa): dentro de `herramientas/`, con Python 3, numpy y Pillow:
  ```
  python3 genera.py mapa-aztlan.png ../aztlan-puntos.bin
  ```
  Eso reescribe `aztlan-puntos.bin` y `aztlan-rutas.json`. Después sube el `?v=2` de las dos líneas de `fetch` al inicio de `aztlan-puntos.js`, y el `?v=` con que la página enlaza el `.js`, para que el navegador no use la copia vieja.
