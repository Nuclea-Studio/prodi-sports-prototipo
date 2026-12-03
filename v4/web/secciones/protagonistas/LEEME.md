# Protagonistas · banda tipo Stories

Banda baja con jugadores de Atlas FC, Pericos de Puebla y golfistas de la Gira de Golf Profesional Mexicana, en orden verde, blanco y rojo. Al tocar un círculo se abre un visor a pantalla completa, como las historias de Instagram.

## Qué trae

| Archivo | Para qué |
|---|---|
| `protagonistas.html` | El fragmento que se pega en la página |
| `protagonistas.css` | Estilos. Todo vive bajo `.pr` (banda) y `.vi` (visor) |
| `protagonistas.js` | Comportamiento y datos. Sin dependencias |
| `img/` | Fotos y logos (19 archivos, unos 700 KB) |
| `index.html` | Demostración de la sección sola |

Para ver la demostración: `python3 -m http.server` dentro de esta carpeta y abrir `http://localhost:8000`.

## Cómo integrarla

1. Copia esta carpeta al sitio, por ejemplo en `v4/web/secciones/protagonistas/`.
2. En el `<head>`, después de `sitio.css`:
   ```html
   <link rel="stylesheet" href="secciones/protagonistas/protagonistas.css">
   ```
   Y antes de cerrar el `<body>`:
   ```html
   <script src="secciones/protagonistas/protagonistas.js" defer></script>
   ```
3. Pega el contenido de `protagonistas.html` donde vaya la banda y cambia `data-img` por la ruta de las imágenes desde la página:
   ```html
   <section class="pr" id="protagonistas" data-img="secciones/protagonistas/img/" …>
   ```
4. Fuentes: los números grandes del visor usan Inter Tight en itálica. En el sitio actual basta con cambiar el enlace de Google Fonts por este (el mismo de hoy más las itálicas):
   ```
   https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600&family=Inter:wght@400;500&family=Inter+Tight:ital,wght@0,200..900;1,500..900&display=swap
   ```

## Lo que ya resuelve

- No cambia estilos globales: todo está bajo `.pr` y `.vi`, y los ids empiezan con `pr-`. Convive con `sitio.css` y con la sección de Próximos juegos en la misma página.
- El visor se mueve solo al final del `<body>`, queda por encima del menú (z-index 1000) y trae `data-lenis-prevent` para que Lenis no mueva la página de fondo.
- Se probó dentro de la portada de `v4/web` con Lenis activo, en escritorio y móvil: mismas medidas que la demostración y sin errores.
- Respeta `prefers-reduced-motion`. Teclado: flechas, Espacio para pausar, Esc para cerrar.

## Datos

Las historias están en el arreglo `H` de `protagonistas.js`. Cada una lleva marca (`m`), nombre, dato corto, foto circular (`circ`), foto vertical (`foto`), cifra y una línea de texto. Los golfistas usan `golf` (su lugar en el ranking) en lugar de foto vertical.

- Atlas: fotos y números del plantel oficial en atlasfc.com.mx.
- Gira: ranking 2026‑27 de la Gira al 3 de diciembre de 2026, con las fotos oficiales de cada jugador.
- Pericos: fotos de notas de pericosdepuebla.com y números de la temporada regular 2026 de la LMB. Adames y Castro van con iniciales porque el club no tiene retrato oficial publicado; cuando lo haya, basta con agregar `circ` y `foto`.
