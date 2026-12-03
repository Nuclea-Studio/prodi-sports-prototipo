# Cierre con luz · banner de salida de la portada

Último bloque de la portada, antes del footer. Es una pared negra con tres barras de luz roja arriba. Las tres barras miden lo mismo y tienen la misma separación. Su luz cae sobre la pared y llega hasta la frase **"Construimos el México del futuro."**, que no tiene color propio: se ve solo porque la ilumina la luz. No lleva subtítulo ni botón, y la luz no tiene animación.

## Qué trae

| Archivo | Para qué |
|---|---|
| `cierre-luz.html` | El fragmento que se pega en la página |
| `cierre-luz.css` | Estilos. Todo vive bajo `.cl` |
| `cierre-luz.js` | La luz (WebGL2, sin librerías) |
| `index.html` | Demostración de la sección sola |

## Cómo integrarla

1. Copia esta carpeta al sitio en `v4/web/secciones/cierre-luz/`.
2. En el `<head>` de `v4/web/index.html`, después de `sitio.css`:
   ```html
   <link rel="stylesheet" href="secciones/cierre-luz/cierre-luz.css?v=1">
   ```
   Y antes de cerrar el `<body>`, después de `carga.js`:
   ```html
   <script src="secciones/cierre-luz/cierre-luz.js?v=1"></script>
   ```
3. Reemplaza el cierre actual (`<section class="sec claro cierre">`, el de "Participamos activamente en la construcción del México del futuro." con el botón "Conoce Grupo PRODI") por el contenido de `cierre-luz.html`. Queda justo después de `#contacto` y antes del `</main>`.
4. Fuentes y colores: toma `--negro`, `--rojo-950` y `--f-titulo` de `sitio.css`, así que no hay que cargar nada extra.

Para ver la demostración, ya copiada en su lugar: `python3 -m http.server` desde la raíz del repo y abrir `http://localhost:8000/v4/web/secciones/cierre-luz/`.

## Lo que ya resuelve

- **Responsivo.** La frase siempre cabe en un renglón: su tamaño baja con el ancho de la pantalla (unos 63 px en una pantalla de 1440 y unos 23 px en un iPhone). En celular las barras se abren un poco para que la luz cubra la frase completa. La sección mide una pantalla de alto, con mínimo de 620 px.
- **Probada dentro de la portada** de `v4/web`, con Lenis activo, en escritorio (1440 × 900 y otros anchos) y en iPhone, sin errores. También se probó al cambiar el tamaño de la ventana y girar el celular.
- **Ligera.** Es un solo cuadro: se dibuja una vez y solo se vuelve a dibujar si cambia el tamaño o termina de cargar la tipografía. No usa animación ni gasta batería mientras está en pantalla. Además, no arranca hasta que la sección está a una pantalla de distancia, así que no compite con la pantalla de carga.
- **Entrada sin corte.** La sección de contacto termina en rojo 950. La clase `cl-de-rojo` continúa ese rojo en la parte de arriba para que no se vea una línea entre las dos. Si algún día cambia la sección de arriba, se quita esa clase.
- **El texto es real.** La frase está en el HTML como un `<h2>`, transparente cuando hay luz. Se puede leer con lectores de pantalla, seleccionar, traducir y buscar con Ctrl+F.
- **Sin WebGL2** (navegadores viejos, o si el navegador suelta la tarjeta de video), se ven las tres barras y un resplandor fijo hechos con CSS, y la frase en rojo. Si el navegador recupera la tarjeta de video, la luz vuelve sola.
- No cambia estilos globales: las clases empiezan con `cl` y el id de la sección es `#cierre`.

## Para ajustar

- **La frase:** está en `cierre-luz.html`. Si se cambia por una más larga, sube el `15` de `calc((100vw - 48px) / 15)` en `.cl-frase` (en `cierre-luz.css`) para que siga cabiendo en un renglón en celular.
- **Las barras** (margen a los lados, separación, altura) están en la función `medir()` de `cierre-luz.js`.
- **Cuánto baja la luz:** en `dibujar()` de `cierre-luz.js` (`alcance`). Hoy llega hasta la frase.
