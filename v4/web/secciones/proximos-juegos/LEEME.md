# Próximos juegos · tira de partidos

Tira baja con lo que viene en las tres disciplinas: fútbol (Atlas FC), béisbol (Pericos de Puebla) y golf (Gira de Golf Profesional Mexicana). Filtros por disciplina, cuenta regresiva y una tarjeta final con los calendarios oficiales.

## Qué trae

| Archivo | Para qué |
|---|---|
| `proximos-juegos.html` | El fragmento que se pega en la página |
| `proximos-juegos.css` | Estilos. Todo vive bajo `.pj` |
| `proximos-juegos.js` | Comportamiento y datos. Sin dependencias |
| `img/` | Logos de las tres marcas |
| `index.html` | Demostración de la sección sola |

Para ver la demostración: `python3 -m http.server` dentro de esta carpeta y abrir `http://localhost:8000`.

## Cómo integrarla

1. Copia esta carpeta al sitio, por ejemplo en `v4/web/secciones/proximos-juegos/`.
2. En el `<head>`, después de `sitio.css`:
   ```html
   <link rel="stylesheet" href="secciones/proximos-juegos/proximos-juegos.css">
   ```
   Y antes de cerrar el `<body>`:
   ```html
   <script src="secciones/proximos-juegos/proximos-juegos.js" defer></script>
   ```
3. Pega el contenido de `proximos-juegos.html` donde vaya la tira y cambia `data-img` por la ruta de los logos desde la página:
   ```html
   <section class="pj" id="proximos" data-img="secciones/proximos-juegos/img/" …>
   ```
4. Fuentes: usa Inter, que el sitio ya carga.

## Lo que ya resuelve

- No cambia estilos globales: todo está bajo `.pj` y los ids empiezan con `pj-`. Convive con `sitio.css` y con la banda de Protagonistas en la misma página.
- Se probó dentro de la portada de `v4/web` con Lenis activo, en escritorio y móvil: la rueda horizontal mueve la tira, la vertical mueve la página, sin errores.
- Los juegos que ya terminaron se quitan solos, y un filtro sin juegos desaparece. La cuenta regresiva usa la fecha de quien visita.

## Datos

Los juegos están en el arreglo `TODOS` de `proximos-juegos.js`, en orden de fecha y con hora del centro de México. Cada uno lleva marca, disciplina, inicio (`ini`), fin si dura varios días (`fin`), texto de fecha, competencia, equipos o evento, y sede. Los rivales van solo con su abreviatura, sin escudo, porque esos escudos no son del grupo.

- Atlas: final Sub‑15 de vuelta ante América, sábado 5 de diciembre de 2026 en el Estadio Jalisco. El Clausura 2027 todavía no tiene calendario publicado, así que esa tarjeta dice "Calendario por publicar" y se oculta sola a inicios de febrero. Cuando la Liga MX publique el calendario, se agregan los partidos y se borra esa tarjeta.
- Pericos: calendario 2027 publicado por el club el 24 de noviembre de 2026 (pericosdepuebla.com). Arranca el 16 de abril en Campeche y debuta en casa el 20 de abril ante Durango.
- Golf: La Loma Open, del 16 al 20 de febrero de 2027, del calendario oficial de la Gira (gira.mx.plus.golf/schedule).
