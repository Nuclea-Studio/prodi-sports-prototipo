# v4 · Estructura base del sitio

2 de diciembre de 2026 · `v4/web/` (index.html, deporte.html, entretenimiento.html) · estilos en `v4/web/css/sitio.css` · script mínimo en `v4/web/js/sitio.js`

El usuario pidió pasar a una estructura base con el formato ya aplicado, sin mucha producción de animaciones, para trabajar pantalla a pantalla e ir eligiendo fotos, videos y animaciones.

## Qué tiene

- **Contenido:** el del wireframe v4, sin notas.
- **Diseño:** el del paso 1 aprobado (`docs/v4-diseno-base.md`).
  - `sitio.css` ya trae los valores aprobados como valores por defecto: Helvetica Neue Regular en títulos, texto como grupoprodi.com, paleta con escalas 100–950, transiciones y retícula.
  - Las alternativas descartadas solo viven en la hoja de diseño base.
- **Componentes** (ajustados el 2 dic con la revisión de la apertura):
  - **Navegación:** solo el logo y un botón de hamburguesa (dos líneas que se vuelven X).
  - **Menú** (2 dic, base charlesleclerc.com; rehecho el mismo día porque el usuario lo vio "aburrido y vacío"):
    - **Apertura:** una cortina baja desde arriba (clip-path, curva expo). Los títulos suben tras su máscara uno tras otro, como el titular de la portada. Después entran las tarjetas, los enlaces y el pie.
    - **Fondo vivo y discreto:**
      - grano de película en movimiento;
      - dos luces difusas que orbitan despacio y siguen un poco al puntero. En reposo son tenues y se encienden al señalar un título, sección o logo; el rojo (Inicio, Deporte, Atlas) sube más, porque sobre negro se leía apagado;
      - La luz toma el color de la marca que se señala: rojo para Atlas e Inicio, verde para Pericos, azul para Gira, morado para Aztlán y Entretenimiento, rosa para FILIAZ y coral para Así Como Suena.
    - **Títulos:** Inicio, Deporte y Entretenimiento en Inter Tight 800, muy grandes (hasta 190 px), con índice 01–03 e interlineado de 1.04 (3 dic).
      - La página actual y la opción señalada llevan el degradado de su color con grano: Inicio en blanco, Deporte en rojo y Entretenimiento en morado. Las demás se apagan y la opción se recorre un poco a la derecha.
      - Sus secciones aparecen a un lado, en mayúsculas, subiendo una por una. Las de Entretenimiento salen a su izquierda, alineadas a la derecha junto al índice. En pantallas bajas (menos de 820 px de alto), donde chocarían con las tarjetas, vuelven arriba a la derecha.
    - **Debajo de los títulos:** Alianzas, Contacto y Grupo PRODI, en blanco.
    - **Pie del menú:** solo los seis logos, grandes y pegados a la izquierda (en móvil, dos filas de tres), cada uno con un alto según su forma para que pesen parejo. Al pasar el cursor, la luz toma su color. Sin la firma de Grupo PRODI.
    - **Tarjetas a la izquierda:** compactas (máx. 420 px de ancho; la roja con un alto de hasta 226 px) para no quitarle jerarquía a los títulos.
      - Roja del Nuevo Estadio Atlas, en rojo limpio (sin grano). Todo va en blanco salvo "Atlas", en negro. Tiene un destello al pasar.
      - Dos negras con foto pequeña (Pericos y Aztlán). Al pasar, el claro sube desde abajo como cortina: texto en negro, la foto recupera su color y se acerca, y la flecha queda en círculo negro.
    - **Móvil:** títulos arriba, ajustados al ancho; tarjetas abajo, sin secciones flotantes.
  - **Botones:** píldora con un chip circular de flecha y sin subrayados.
    - Primario: rojo con grano discreto.
    - Secundario: vidrio sobre fondos oscuros y contorno negro sobre claros.
    - Al pasar el cursor, el fondo se llena desde abajo (blanco, o negro en secciones claras), el chip se vuelve rojo y la flecha sale y vuelve a entrar.
  - **Enlaces sueltos** (sitios oficiales, nuevoestadioatlas.com): píldora fina de contorno. Dentro de un párrafo, solo color rojo claro.
  - **Atajos de página y motivos de contacto:** píldoras.
  - **Pie en claro:** columnas, firma de Grupo PRODI y logo grande de la división.
- **Sin etiquetas:** se quitaron todas las etiquetas pequeñas en mayúsculas sobre los títulos, incluidas las de la apertura.
  - Las que daban contexto pasaron a otro formato: el nombre de cada marca ahora lo da su logo, arriba del título, y "Lo que la afición puede esperar" y "Lo que cambia para Guadalajara" quedaron como subtítulos.
  - Se mantienen: "El papel de PRODI", los índices numerados, los puntos de plataforma en el ecosistema, la leyenda del formulario y los encabezados del pie.
- **Apertura del Inicio:**
  - Capa sobre el video unos 15 puntos más clara, sobre todo arriba.
  - Sin la cifra 4.87 M.
  - Botones a la derecha.
  - Marcas juntas a la izquierda, con el escudo del Atlas en su versión de contorno (`atlas-fc-on.png`) para que se lea.
  - Botón de pausa al final de la franja.
- **Titular del Inicio (2 dic):** el usuario eligió la opción F, **"Construir afición. Impulsar el juego."**, la estructura de grupoprodi.com ("Construir país. Impulsar el futuro.") en lenguaje deportivo. Antes se probaron "Aquí jugamos de local" y "Construir país también se juega"; el comparador temporal ya se borró.
- **Portada del Inicio (2 dic, propuesta):**
  - **Video:** fijo a pantalla completa, con una capa más ligera y versión más HD.
    - 1080p a 3.6 Mbps, 11.9 MB.
    - 720p a 1.7 Mbps, 5.6 MB, para móvil.
  - **Titular:**
    - Escalonado en cuatro líneas en diagonal, como palominoprod.com: "Construir / afición. / Impulsar / el juego.".
    - En bold, en Inter Tight variable: Helvetica Neue no tiene pesos intermedios para animar.
    - **Entrada, medida en palominoprod.com (2 dic):**
      - Allá, cada línea sube tras su máscara en unos 1.7 s, con curva expo (frena fuerte al final) y 0.1 s entre líneas. Aquí se usa lo mismo.
      - Para hacerla más dinámica, cada línea llega además desde un lado (alternando izquierda y derecha) y entra en black (900) para asentarse en bold (800).
      - "Impulsar el juego." no sube desde abajo (ajuste del 3 dic): entra solo en horizontal y desde el borde de la pantalla, sin máscara en su renglón; antes parecía salir de un corte imaginario. "Impulsar" llega desde la izquierda y "el juego." desde la derecha.
      - Entra en dos tiempos (ajuste del 2 dic): primero "Construir afición." y, casi un segundo después, "Impulsar el juego.". El barrido lateral es más amplio (14 vw) y algo más rápido (1.75 s).
    - Sombra muy discreta en el titular y en el texto de la portada, para separarlos del video sin que se note.
    - Después de entrar no queda estático:
      - Las líneas siguen desplazándose muy lento en horizontal, en un vaivén de casi un minuto.
      - Al pasar el cursor, cada línea pasa de bold a black.
      - El degradado rojo de "Impulsar el juego." fluye despacio (sin grano: el usuario lo prefirió limpio).
      - Al bajar, como en Palomino, las líneas se separan en horizontal: la primera va a la derecha y la última a la izquierda.
    - El degradado ya no corta las letras que bajan (p, j, g): cada línea tiene aire arriba y abajo dentro de su máscara.
    - Tamaño limitado por el alto de la pantalla para que nunca la desborde.
  - **Texto de complemento y botones:** ya no esperan al scroll, porque era muy fácil saltárselos (ajuste del 2 dic). Aparecen solos unos 2.5 s después de que arranca el titular, que sube un poco para dejarles lugar. La portada se queda más tiempo antes de que suba la banda de marcas (80 vh de recorrido en escritorio y 65 vh en móvil).
  - **Entrada del texto y los botones (ajuste del 2 dic):** el texto se parte en renglones y cada uno sube tras su máscara, uno tras otro, como el titular. Después entran los botones, primero Deporte y luego Entretenimiento. El titular sube más despacio y menos (2.2 s, 5 vh). Los renglones y los botones suben más lento, con fundido, sin golpe.
  - Botones sin ruido de textura: rojo limpio.
  - **Banda de marcas:** negra, sube encima del video con corte seco, como Palomino.
    - Los logos corren en una fila infinita lenta (un poco más chicos desde el 2 dic).
    - Además se desplazan con el scroll, igual que en Palomino.
    - Logos centrados y con tamaño óptico parejo (3 dic): cada uno tiene un alto según su proporción para ocupar un área parecida; Aztlán, FILIAZ y Así Como Suena ya no se ven chicos. 15 % más de espacio por logo y sombras más angostas, más pegadas a las orillas. Después, 15 % más grandes (escala 1.15; 0.83 en móvil).
    - Nunca se ve el mismo logo dos veces (ajuste del 2 dic): cada vuelta lleva los seis una sola vez y dos sombras simétricas, una a cada lado, los desvanecen antes de las orillas. La ventana visible queda centrada y mide justo un juego de seis, sin agregar espacio entre logos. En móvil la sombra queda fuera de la pantalla.
    - Cada logo lleva a su sección (Atlas, Pericos y Gira en Deporte; Aztlán, FILIAZ y Así Como Suena en Entretenimiento). Al pasar el cursor la fila se detiene, los demás logos se atenúan y el señalado crece un poco.
    - Sin etiqueta "nuestras marcas".
  - **Movimiento reducido:** el titular aparece ya en bold, sin animación, y la fila de marcas se queda quieta.
- **Inicio · Recorrido por el ecosistema (2 dic, propuesta del usuario):** reemplaza a la tesis "Es…" y conserva su titular, "Lo que nos identifica también se construye.".
  - **Una sola introducción y las seis marcas corridas (3 dic):** se quitó "Lo que se vive." (no funcionaba). La introducción ahora cubre las dos categorías: etiqueta "Deporte y Entretenimiento", titular "Lo que se juega / y se vive." en dos renglones y todo en blanco, sobre el video de la portada, y la lista de las seis marcas con sus números en rojo intenso. Después siguen, una tras otra, Atlas FC, Pericos de Puebla, Gira de Golf, Aztlán, FILIAZ y Así Como Suena (el Nuevo Estadio tiene su propia sección más abajo).
  - **Titular de apertura con pantalla propia (ajuste del 2 dic):** "Lo que nos identifica también se construye." queda centrado en una pantalla negra. Al bajar sube y se disuelve (el primer renglón un poco más rápido), con un desenfoque leve; antes se abría hacia los lados y parecía la entrada en reversa. La salida sigue al scroll con inercia, para que sea suave, y termina antes de que entre "Lo que se juega.", así los dos títulos no compiten.
    - Entrada al llegar: cada línea se desliza en horizontal desde su lado (la primera desde la izquierda, la segunda desde la derecha). Los dos renglones quedan desfasados: el segundo, sangrado 1.4 em. Solo "construye." va en rojo desde el inicio; lo que se mueve es su degradado, que fluye despacio de rojo a rosa y de regreso (9 s, en bucle). El texto de la derecha aparece de último.
  1. **Deporte** ("Lo que se juega.", sobre el video de la portada), con Atlas FC, Pericos de Puebla y Gira de Golf. El Nuevo Estadio Atlas salió del recorrido (3 dic) para no alargarlo; tiene su propia sección más abajo.
  2. **Entretenimiento** ("Lo que se vive.", sobre Aztlán de noche), con Aztlán, FILIAZ y Así Como Suena.
  - **Introducciones (ajuste del 2 dic):** "Lo que se vive." (rehecha el 3 dic, se sentía muerta y sucia):
    - Sin capa negra al llegar (solo un instante), sin grano y con mucho menos velo (58 %) y tinte (18 %); las fotos van más claras (86 %).
    - El texto entra desde la derecha, escalonado. "se vive." llega en blanco y a los 1.7 s toma un degradado solo de morado (#a855f7) a rosa (#f0499b), que fluye despacio; el cambio de color es una transición de las variables `--v1` y `--v2` registradas con `@property`. Peso final 500.
    - Tres fotos del parque que se relevan cada 7 s con un acercamiento y desplazamiento marcados (de 1.32 a 1.06 y de 1.04 a 1.28, alternando dirección): Aztlán de noche, el atardecer aéreo (nueva) y los juegos.
    - La sección es más larga (230 svh) para que el fundido hacia Aztlán no se encime.
  - **Escena fija detrás:** foto o video por marca con una capa leve de color de la marca (multiply + soft-light). Al bajar, el color y la foto se mezclan poco a poco hacia la siguiente marca en el último 40 % de cada panel, sin cortes, como nynjfwc26.com.
  - **Marcas: horizontal solo dentro de cada marca (ajuste del 3 dic, para no marear):** el vertical es la norma. Cada marca es su propia pista fija con dos pantallas que pasan en horizontal: (1) la marca, con su logo, titular, entrada y cifra gigante, y (2) el papel de PRODI, con la visión (Atlas), el papel, las cifras y el enlace. De una marca a la siguiente se pasa en vertical, con fundido por arriba y por abajo sobre negro. La foto o el video son de la marca y se comparten entre sus dos pantallas; se quedan fijos y solo el contenido de encima pasa en horizontal. Abajo se muestran la plataforma, la marca y sus dos pantallas, sin barra de avance; desaparecen mientras la pista entra o sale.
    - Cada marca descansa un momento al centro y el cambio a la siguiente es rápido, siguiendo al scroll con inercia.
    - Paralaje por capas: la foto corre más lento que la marca y la cifra gigante más rápido; el titular y la columna derecha, a ritmos distintos.
    - Entrada de elementos al llegar al centro: la cifra entra de lado y el logo, la etiqueta, el titular, la entrada, el papel, las cifras y el enlace suben escalonados. Al irse se desvanecen rápido.
    - El contorno de las cifras no usa `-webkit-text-stroke`, porque dibuja los trazos traslapados de la fuente variable (el "4" y el "+" salían cruzados). Se hace con un filtro SVG (`#contorno`, dilatar y restar la silueta) que contornea la forma ya unida.
    - Composición mezclada, sin tabla: una cifra gigante en contorno arriba a la derecha (1916, 40,000, 2023, 88, 85 m, +70 mil, +50) mezclada con la foto; el titular abajo a la izquierda; el papel de PRODI con una línea de color; tres cifras chicas en fila y el enlace.
    - **Cambio de dirección sin mareo (ajuste del 3 dic):**
      - Cada pista tiene una pausa al inicio (34 % de su recorrido, unos 75 vh, para que no sea fácil pasarse la primera pantalla) y otra al final (30 %). El horizontal solo ocurre a la mitad, con curva suave e inercia, así no se encadena con el vertical.
      - Entre marcas ya no hay desplazamiento vertical completo: la que se va se queda casi en su lugar (deriva lenta) y se desvanece, mientras la que llega aparece encima desde un poco más abajo. Es un fundido, sin cambio brusco de dirección.
      - Al final del recorrido hay 60 svh de negro para que la última marca termine de desvanecerse antes de la frase de cierre.
      - El contenido de cada pantalla se activa cuando la pista ya llegó.
      - **Scroll asistido (3 dic, reforzado):** cada marca tiene dos paradas (la marca y el papel de PRODI). Al soltar el scroll en cualquier punto entre dos paradas, se va sola (1 s) a la siguiente en la dirección en que venías; solo si apenas te moviste regresa. Al bajar desde la introducción, si ya se asoma la primera marca, la completa. Solo en escritorio y con el scroll suavizado activo.
    - **Sin cortes entre pantallas (ajuste del 3 dic):**
      - El fondo de cada marca se queda casi fijo y solo deriva un poco. El de la siguiente se funde encima, mientras el texto sí corre de lado; los fondos son más anchos que la pantalla para que la deriva no deje franjas.
      - Al entrar y salir en vertical, la pista se desvanece por arriba y por abajo, y la escena pasa por negro al final de cada introducción y al inicio de la siguiente (las introducciones son más largas: 175 svh).
      - Del negro del recorrido a la sección clara "Del plano a la tribuna" el corte es seco; el degradado se veía sucio. La escena fija ya no se sale del recorrido; antes tapaba la frase de cierre.
    - **Más visibilidad del video (3 dic):** menos negro encima. Video y foto al 80 % de brillo; el oscurecido de la izquierda y de abajo es más ligero y el tinte de la marca baja al 34 %.
    - **Color de la marca (ajuste del 3 dic):** el lado izquierdo va más oscuro para el texto. El tono de la marca es discreto: tiñe la foto solo hacia la derecha (blend color al 42 %, en degradado) y toma más fuerza en la esquina superior derecha, con un degradado radial que se pierde hacia el centro.
    - **Video del Atlas:** "ATLAS ONDO HOME" (entregado por el usuario, HEVC 1918×1080, 20 s, 23 MB) se convirtió a `sitio/assets/video/atlas-home-1080.mp4` (H.264, 4.2 MB, dos pasadas a 1.65 Mbps), `atlas-home-720.mp4` (3 MB, para móvil) y `atlas-home-poster.jpg`. La marca empieza con la foto y, un segundo después de que la pista llega, el video arranca y aparece encima con un fundido. Se pausa al irse.
    - **Video de Pericos:** "pericos fondo home" (entregado por el usuario, HEVC 1918×1080, 12.6 s, 14 MB) se convirtió a `pericos-home-1080.mp4` (2.6 MB), `pericos-home-720.mp4` (1.6 MB) y `pericos-home-poster.jpg`. Mismo comportamiento: foto primero y video al segundo de llegar.
    - **Video de la Gira de Golf:** "golf fondo" (entregado por el usuario, HEVC 1918×1080, 18.8 s, 22 MB) se convirtió a `golf-home-1080.mp4` (3.9 MB), `golf-home-720.mp4` (2.4 MB) y `golf-home-poster.jpg`. Mismo comportamiento.
    - **Etiqueta de cada marca** (p. ej. "Atlas FC · Guadalajara, Jalisco") en el color intenso de la marca (500) y en 600, no en el tono claro.
    - **Cifras que cuentan (3 dic):** la cifra gigante y las cifras chicas cuentan solas hacia arriba (unos 2–2.7 s, escalonadas) una vez por visita a la marca; no se reinician con el vaivén del scroll, solo cuando la marca sale de la pantalla. Las tres cifras chicas van con su ancho natural y una separación fija (40–68 px), sin partirse ("100 %" en un renglón). Los años parten de unos 28 años antes; prefijos y sufijos se conservan (+, mil, %, m, m², ha) y lo que no es número (Gratis, Marca) se queda igual. Números tabulares para que no brinquen.
    - **Golf:** la franja de en medio, entre la esquina oscura y la azul, va más clara para que se perciba más el video.
    - **Arranque de los videos (3 dic):** solo el Atlas empieza con foto y su video entra al segundo de llegar. Las demás marcas arrancan directo en el video: sin foto (se quitó), con el primer cuadro como póster, y empiezan a reproducirse en cuanto la marca entra a la pantalla.
    - **Videos de marca en HD (3 dic, a pedido del usuario aunque pesen más):** los seis se recodificaron desde los originales sin reducción de ruido, en H.264 CRF 19 a 1080 (tope 7 Mbps) y CRF 22 a 720 (tope 3.5 Mbps; 2.2 Mbps en Aztlán y FILIAZ). Pesos en 1080: Atlas 13 MB, Pericos 10.6, Golf 12.7, Aztlán 27, FILIAZ 20.7, Así Como Suena 6. Las URL llevan `?v=hd` para no usar los anteriores guardados en caché. Los tamaños por video de abajo son de la primera versión.
    - **Videos de FILIAZ y Así Como Suena:** "Filiaz home fondo" (23.5 s, 28 MB) y "Así como suena" (21 s, 22 MB), entregados por el usuario, se convirtieron a `filiaz-home-*` (4.7 MB en 1080 y 2.8 MB en 720) y `acs-home-*` (4.1 MB y 2.5 MB). Como no tenían foto propia, la imagen inicial es el primer cuadro de cada video. Ya no quedan marcas con foto provisional ni solo con color.
    - **Video de Aztlán:** "Aztlán" (entregado por el usuario, HEVC 1926×1080, 30.5 s, 36 MB) se convirtió a `aztlan-home-1080.mp4` (5.6 MB), `aztlan-home-720.mp4` (3.5 MB) y `aztlan-home-poster.jpg`. Mismo comportamiento.
    - **Segunda pantalla sin alternar (ajuste del 3 dic):** como ya hay espacio, el papel de PRODI y las cifras van juntos, uno debajo del otro. La visión del Atlas va sin línea, grande, en Inter Tight 700 y con comillas del color de la marca.
    - Los enlaces "Conoce…" van sin subrayado.
    - En móvil no hay carrusel: las marcas van una debajo de otra y sus elementos entran al aparecer.
  - **Copy conciso:** sale de las subpáginas, que siguen siendo el lugar del detalle; aquí solo va el resumen.
  - Todas las marcas tienen video de fondo. El video de la introducción de Deporte es el mismo de la portada, así que no se descarga dos veces.
  - **Móvil:** sin sticky. Titular y tarjeta van uno debajo del otro sobre la escena fija.
  - Al final, la frase de cierre: "En Grupo PRODI llevamos al deporte y al entretenimiento la misma forma de trabajar…".
- **Pantalla de carga, alternativa A (2 dic):** `v4/web/js/carga.js`.
  - Nube de puntos con Three.js 0.160, con las figuras y el shader del respaldo v3.
  - Secuencia sobre fondo negro, con transición de color entre figuras:
    1. Balón de fútbol en rojo (Atlas), en lugar del estadio. Es nuevo: las costuras salen de las fronteras entre las 32 caras del icosaedro truncado, y los pentágonos van densos y los hexágonos ralos.
    2. Pelota de béisbol en verde (Pericos).
    3. Bola de golf con tee en azul (Gira).
    4. Rueda de la fortuna en morado (Aztlán).
  - **Explosión final (rehecha el 2 dic, con los puntos como en ousmaneballondor.fr):** sin destello de luz, sin ondas y sin iris; el impacto lo dan solo los puntos.
    1. **Anticipación:** la figura se contrae un instante, sin luz.
    2. **Estallido:** cada punto sale disparado en su dirección, con velocidad propia, y vuela hacia la cámara. La figura se abre como un túnel de nodos que llena la pantalla. Al estallar, los puntos se vuelven luz: un halo suave con centro brillante, nunca discos sólidos (se veían como gotas de pintura, ajuste del 3 dic); los cercanos crecen menos. La cámara empuja hacia adelante con una sacudida leve.
    3. **El negro se desvanece detrás de los puntos** cuando ya llenan la pantalla, y los últimos nodos se apagan sobre el video. Salida ágil (3 dic): toda la explosión dura 1.5 s (antes 2.4); los puntos se apagan desde 0.6 s y el negro se va entre 0.45 y 1.2 s.
    4. **El video** esperaba detrás, acercado, oscuro y desenfocado, y se asienta mientras tanto.
    5. **El titular arranca durante la explosión,** mientras aún vuelan las partículas.
  - **Logo al fondo, vectorizado (ajuste del 2 dic):**
    - El PNG del logo se trazó a vectores (marching squares sobre el canal alfa a 4×, más simplificación). Queda en `sitio/assets/marca/prodi-sports-contorno.svg` y va en línea en la carga.
    - "PRODI" aparece en contorno simple, muy grande y fijo, detrás de la nube. El trazo animado con luz que recorría las letras se quitó por pedido del usuario (2 dic).
    - El contorno y un brillo muy tenue detrás de la figura toman el color de cada marca.
    - "Sports & Entertainment Group" va **por encima** de las partículas, para jugar con las capas: la figura pasa entre el logo y el subtítulo.
      - Es texto real, ya no vectorizado (el trazado salía mal): Archivo expandida (125 %) en 600, la más cercana a la del logo. Va al 30 % de opacidad para no competir con la nube.
      - Va en blanco al 50 % para no competir con la nube, con el espaciado ajustado por código al ancho de "PRODI".
  - **Ritmo:** unos 7 s en lugar de 10. La nube se acerca poco a poco y la cámara empuja hacia adelante en la explosión.
  - Un clic, una tecla o la rueda del ratón la adelantan a la explosión.
  - `?carga=0` la desactiva. Con "reducir movimiento" no se muestra.
- **Pantalla de carga, alternativa B (2 dic), en 3D: guardada, fuera del sitio.** El usuario eligió la A. La B, con el lenguaje de la entrada de *Andor* (objetos modelados en WebGL, barridos de luz de color, logo en metal tornasol y versión "más oscura"), vive en `respaldo-carga-b/`. Ahí tiene una demo que funciona sola y un LEEME con los pasos para devolverla. La etiqueta git `respaldo-carga-b` marca el último commit que la tenía en el sitio.
- **Navbar:** blur minimalista (negro al 28 % con desenfoque), sin línea abajo.
- **Segundo tono de los títulos:** degradado en lugar de color plano.
  - Del 500 al 300 de cada tono.
  - En los capítulos de color, del 300 a casi blanco.
  - Sobre claro, del rojo al rojo 700.
- **Ruido fuera (2 dic):**
  - Botón de pausa del video. Con "reducir movimiento" activado sigue sin arrancar solo.
  - Botón amarillo de notas.
  - Esquinas diagonales.
  - Mapa provisional con puntos: Presencia queda como título y lista de ciudades, y el mapa de puntos llega en la etapa de animación.
  - Etiquetas de Deporte y Entretenimiento en la lista de ciudades.
  - Etiquetas en las tarjetas de cifras, que ahora llevan solo número y nombran la marca en el texto.
- **Interlineado de títulos:** más abierto (display 1, título 1 1.03, título 2 1.06, título 3 1.12), porque las descendentes rozaban la línea de abajo.
- **Inicio · Del plano a la tribuna (3 dic, rehecha):** en escritorio la sección se queda fija a pantalla completa (290 svh de recorrido) mientras una sola línea negra avanza con el scroll; cada paso aparece cuando la línea lo alcanza, con la foto de su caso revelándose desde abajo (Gira, plaza y render del Nuevo Estadio, obra de Aztlán, Pericos). Sin rojo sobre blanco: el titular va en degradado de negro a gris y los números en gris. Tamaños y espacios en svh para que siempre quepa. En tableta y móvil no se fija: la línea es vertical y los pasos aparecen al bajar.
- **Barra superior más discreta (3 dic):** ya no es una franja de vidrio. Al bajar aparece solo un velo muy transparente que se desvanece hacia abajo, con un desenfoque leve, sin borde. Sobre secciones claras el velo se aclara y el icono del menú pasa a negro; con el menú abierto vuelve a blanco.
- **Scroll suavizado en todo el sitio (3 dic):** con Lenis 1.1.13 (CDN jsdelivr), para que la rueda no avance a saltos y las secciones ligadas al scroll se muevan continuas. Requiere apagar el `scroll-behavior: smooth` del navegador (clase `lenis-smooth`), o el scroll casi no avanza. Se detiene durante la pantalla de carga y con el menú abierto (el menú lleva `data-lenis-prevent`), y las anclas internas usan el mismo desplazamiento suave. Con "reducir movimiento" no se usa. Las inercias propias del recorrido son más cortas cuando Lenis está activo, para no duplicar el suavizado.
- **Degradado que fluye en los títulos (2 dic):** todos los títulos de dos tiempos de las tres páginas (la parte en color, clase `.g`) llevan un brillo que recorre la palabra despacio, de un lado a otro, en 9 s y en bucle. En fondo oscuro va del tono de la marca a su versión clara; en fondo claro, de rojo a rojo oscuro; en los capítulos de color, del tono claro a casi blanco. Excepciones: las introducciones del recorrido ("Lo que se juega.", "Lo que se vive.") conservan su brillo fijo en la orilla, y el titular de la portada tiene su propio flujo. Con movimiento reducido queda quieto.
- **Grano en el rojo (2 dic):** el rojo lleva un grano muy discreto (ruido fractal en soft-light, en sRGB para no deslavarlo) en la banda de impacto y los títulos del menú. En el titular de la portada y en los botones se quitó.
- **Animaciones:** solo las de la portada, la carga y el menú. Las demás llegan en la etapa 4.
- **Formulario de contacto:** no envía datos. Muestra un aviso de prototipo hasta definir el servicio propio de la división.
- **Notas de producción:** apagadas por pedido del usuario. Los atributos `data-prod` siguen en el HTML como referencia de qué foto, video o animación falta decidir, pero ya no se muestran.

## Recorrido y tonos (esqueleto aprobado)

| Página | Secciones |
|---|---|
| Inicio | Apertura con foco rojo (video PRODI Sports) · Recorrido por el ecosistema con escena fija y color progresivo · Nuestro papel en claro · Puertas y Ecosistema en negro 2 · **Nuevo Estadio Atlas** en rojo con impacto 40,000 · Dónde estamos (mapa provisional) · Impacto en claro · Alianzas en negro · Contacto tiñéndose a rojo 950 · Cierre y pie en claro |
| Deporte | Apertura (foto Atlas, celebración) · **Atlas, el club y la casa**, en rojo, con impacto 2030 · Pericos en verde · Gira en azul · Cómo trabajamos en claro · Alianzas en negro · Pie |
| Entretenimiento | Apertura (Aztlán de noche) · **Aztlán** en morado con impacto 33 atracciones · FILIAZ en rosa · Así Como Suena en coral · El modelo en claro · Alianzas en negro 2 · Pie |

## Fotos y video: por decidir pantalla a pantalla

- **Arranque del video de la portada (3 dic):** ya no se reproduce detrás de la pantalla de carga. Espera en su primer cuadro, que es el mejor, y arranca desde cero cuando la carga explota; sin carga, al llegar.
- **Video de apertura del Inicio (2 dic):**
  - Origen: "PRODI Sports Video hero banner" (HEVC 1918×1080, 28 s, 33 MB), entregado por el usuario. Se copió y convirtió; el original no se guarda en el repositorio.
  - Archivos en `sitio/assets/video/`:
    - `prodi-sports-hero-1080.mp4`: H.264 High, 1920×1080, 5.5 MB, dos pasadas a 1.65 Mbps, con un denoise leve. A la vista es igual a CRF 25, que pesaba 13.8 MB.
    - `prodi-sports-hero-720.mp4`: 3.2 MB, para móvil (`<source media="(max-width: 860px)">`).
    - `prodi-sports-hero-poster.jpg`: su primer cuadro, 1600 px, 60 KB.
  - Los MP4 van sin audio y con faststart.
  - Montaje según las reglas del proyecto:
    - Capa base de color y póster inmediatos.
    - `<video muted loop playsinline autoplay preload="auto" poster>`.
    - El video aparece con opacidad solo cuando ya reproduce.
    - Botón de pausa (accesibilidad: movimiento de más de 5 s).
    - Con "reducir movimiento" activado, no arranca solo.
  - Contenido: Atlas, Pericos, Gira y afición. No trae tomas de Aztlán, FILIAZ ni Así Como Suena.
- **Aperturas de Deporte y Entretenimiento:** siguen con foto.
- **Fotos que faltan** (marcadas en la página como "Foto por elegir"):
  - FILIAZ.
  - Así Como Suena.
  - Archivo de La Feria de Chapultepec.
- **Fotos actuales por confirmar:**

  | Lugar | Foto que se pidió | Foto que hay ahora |
  |---|---|---|
  | Puerta de Deporte | Afición del Atlas | Celebración de gol |
  | Estadio | Exterior de noche | Aérea al atardecer |
  | Pericos | Estadio lleno | Bateador |
  | Gira | Público tras las cuerdas | Golpe de salida |
  | Aztlán | Aérea del parque | Aérea del bosque al amanecer |

- **Fotos usadas:** se toman de `sitio/assets/fotos/m/` (1600 px, ~200 KB). Las de `historia/` se comprimieron en `sitio/assets/historia/m/` (1600 px, 96–232 KB).

## Animaciones anotadas para la etapa 4

- Partículas del respaldo v3:
  - Estadio en nube de puntos con la cifra 2030.
  - Rueda de la fortuna en el impacto de Aztlán.
  - Mapa de puntos de México en "Dónde estamos".
- Cifras que cuentan hacia arriba en los momentos de impacto.
- Cambio de color al hacer scroll entre capítulos, como ousmaneballondor.fr.

## Auditoría general (3 dic 2026)

- **Verificado sin problemas:** sin errores de consola; sin enlaces internos rotos ni archivos faltantes; todas las imágenes con `alt`; sin desborde horizontal en las tres páginas (escritorio y móvil); foco visible global; contraste del gris secundario correcto.
- **Mejoras aplicadas:**
  - Pósteres de los videos del recorrido diferidos (`data-poster`): se cargan al acercarse a cada marca (escritorio a 2.5 pantallas, móvil con IntersectionObserver a 150 %). Al abrir la página ya no se descargan los seis.
  - El grano del recorrido se pausa cuando la sección no está a la vista.
  - Enlaces "Conoce…" con área táctil mayor (padding de 10 px sin mover el diseño).
  - Teclado: al llegar con Tab a un enlace del carrusel, la página salta a la parada donde ese texto está a la vista (sin chocar con el scroll asistido).
  - Limpieza de código muerto: restos de "se vive" (rec-vive, rec-pase, variables @property), pestañas papel⇄cifras.
- **Pendiente de decisión:** enlace "Aviso de privacidad" con `href="#"`; favicon y metadatos para compartir (cuando haya dominio y marca cuadrada); contraste de etiquetas de Gira y Aztlán en texto de 11 px (3.8:1 y 3.7:1, bajo 4.5:1).

## Ajustes tras la auditoría (3 dic 2026)

- **Sección de puertas quitada** ("Lo que se juega y lo que se vive", `#marcas`): repetía el recorrido. Ecosistema recupera su espacio superior.
- **Video de Así Como Suena:** se recortaron los primeros 1.6 s, donde se veían el botón de play y la barra del reproductor. El original ya no estaba, así que se recodificó desde la versión HD (1080 CRF 18, 720 CRF 23); póster nuevo; `?v=hd2`.
- **Menú:**
  - Las sub opciones arrancan a la altura de las mayúsculas de la palabra principal (`--fm` y `--fsub` en cada renglón).
  - En Entretenimiento, la lista va a la izquierda; si chocaría con las tarjetas, sube solo lo necesario (`acomodaSub` en `sitio.js`).
- **Detalles de color en rojo intenso** (no el rosa): enlaces secundarios del menú, enlaces dentro de texto, flecha y hover de "Conoce…", avisos del formulario.
  - Las cifras y el "puente" de Deporte y Entretenimiento se quedan en el tono claro porque van sobre fondo rojo oscuro.
- **Carrusel más fluido** (escritorio):
  - La segunda pantalla (el papel de PRODI) viaja con el panel, con sus elementos en capas, y llega quieta; ya no entra vacía para luego subir sus textos.
  - La primera pantalla ya no se apaga al pasar a la segunda.
  - La entrada de cada marca arranca a medio camino de su llegada vertical, no después.
  - El encuadre asistido redirige la misma inercia de la rueda o el trackpad hacia la parada (Lenis `scrollTo` con `lerp`), sin frenar y volver a arrancar. Con teclado o barra sigue esperando a que el scroll se detenga.

## Ecosistema en tarjetas y fotos del plano (3 dic 2026)

- **"Lo que una marca sola no puede hacer"** (`#ecosistema`): las cuatro conexiones pasan a tarjetas con foto, al estilo de la referencia CL16.
  - Tarjetas oscuras con la foto cuadrada arriba, etiqueta del par, título con flecha, texto y puntos de plataforma.
  - Van escalonadas: cada una un poco más abajo que la anterior; en 2 columnas solo bajan las pares y en móvil van parejas.
  - Entran una por una al llegar a la sección.
  - Hover: la tarjeta sube, la foto se aviva y la flecha avanza.
  - Ahora son enlaces: estadio → `deporte.html#estadio`, Necaxa → `entretenimiento.html#aztlan`, Atlas Open → `deporte.html#gira`, lectores → `entretenimiento.html#filiaz`.
  - Fotos: plaza del Nuevo Estadio Atlas, Aztlán de noche (aérea con la rueda), Gira de Golf 2017, aérea de Aztlán.
- **"Del plano a la tribuna"** (`#papel`):
  - En escritorio se ve una sola foto a la vez: la del último paso que alcanzó la línea. Al terminar la línea, el cursor sobre un paso muestra la suya.
  - La sección es un poco más alta (340svh) para que cada paso tenga más recorrido.
  - En móvil y tablet siguen apareciendo todas, una por paso.

## Segunda mitad del home y auditoría (3 dic 2026)

- **Nuevo Estadio Atlas** (`#estadio`):
  - A pantalla completa con el video de YouTube `lG6DwrfLboc` de fondo, en silencio y en loop desde el segundo 5. Se usa youtube-nocookie y la API de iframes, que se carga cuando la sección se acerca.
  - El tinto va del lado del texto y se abre hacia el video.
  - Con "Ver video", los textos se van y el video arranca desde el inicio con sonido. Quedan los controles Pausa y Cerrar; también se cierra con Esc o al salir de la pantalla.
  - La foto cubre los saltos del reproductor.
  - Con "reducir movimiento" no arranca solo.
- **Sin banda de transición** entre las cifras del estadio y "De Guadalajara a Chapultepec." El título queda todo en blanco.
- **Más allá del marcador**:
  - A pantalla completa, al estilo de grupoprodi.com: enunciado grande (segunda frase en gris) y seis cifras grandes con unidad, que cuentan al llegar.
  - Se suma 4.87 millones de asistentes, que sale de las cifras de "Una audiencia, seis plataformas" (ahí quedan solo los formatos, con hover).
- **Tinto** (#4a0007 → #260002): en la apertura "Lo que nos identifica también se construye." (con el título todo en blanco) y en el fondo del menú.
- **Hablemos**:
  - Los textos de apoyo pasan a bloques con etiqueta: Prensa, con enlace a la sala de prensa, y Boletos, horarios y partidos, con los logos de los sitios oficiales.
  - El formulario queda fijo y la invitación final ("Participamos activamente…") entra encima en tinto, que se pierde en el negro del pie.
- **Pie negro** en las tres páginas: el logo grande es el contorno vectorizado (`prodi-sports-contorno.svg`), que se dibuja al llegar y se rellena de rojo en hover.
- **Entradas en todo el sitio:** los títulos, textos, listas, cifras y columnas que no tenían animación suben y aparecen al llegar, en orden (`.rv` / `.vis` en `sitio.js`). Las cifras del estadio y del marcador cuentan.
- **Auditoría:**
  - Sin desborde en escritorio ni en móvil; todas las entradas terminan visibles en las tres páginas; sin imágenes rotas ni sin `alt`.
  - Los controles del video no reciben foco cuando están ocultos, y el foco pasa a Cerrar al abrir el video y regresa a "Ver video" al cerrarlo.
  - Se quitó la regla sin uso `.hacia-rojo`.

## Sala de espera y firma sonora (3 dic 2026)

- **Firma sonora:** `sitio/assets/audio/prodi-firma-sonora.mp3`, copia de "PRODI firma sonora E - multitud original" que entregó el usuario: 4.6 s, golpe a los 0.3 s y multitud que se apaga hacia los 4 s.
- **Sala de espera** (dentro de la pantalla de carga A, solo en el Inicio):
  - Se ven el logo en contorno y el subtítulo, la etiqueta "Experiencia con sonido", el botón Empezar (con porcentaje mientras carga) y "Entrar sin sonido".
  - Mientras tanto se precargan Three.js, la firma sonora (ya decodificada con Web Audio), el video de la portada hasta poder reproducirse y las fuentes. Espera máxima: 10 s.
  - La página detrás queda inerte hasta entrar.
- **Al dar Empezar,** la firma sonora y la nube de puntos arrancan en el mismo instante. Los puntos aparecen en 0.35 s y, con el golpe del audio (0.32 s), la cámara se sacude y la figura da un pulso.
  - Si alguien salta la animación, el sonido se desvanece al estallar.
  - "Entrar sin sonido" corre la misma animación sin audio.
  - El navegador solo deja sonar audio después de un clic; por eso existe el botón.
- `?carga=0` y "reducir movimiento" siguen sin pantalla de carga y sin sonido.

## Menú y apertura más discretos (3 dic 2026)

- **Fondo del menú:**
  - El tinto queda más discreto y vive en una capa (`.c-fondo::before`).
  - Con el cursor sobre Deporte o Entretenimiento, esa capa casi desaparece y el fondo pasa a negro, para que luzca el brillo de cada sección.
- **Sub opciones del menú:**
  - Arrancan como conjunto desde abajo: la última queda en la línea base de la palabra principal (en Inicio, "Impacto" alineado con la base de "Inicio").
  - En Entretenimiento ya no se suben para esquivar las tarjetas; mientras están abiertas, las tarjetas se desvanecen. Se quitó `acomodaSub` de `sitio.js`.
- **Apertura "Lo que nos identifica…":** el tinto baja a cerca del 30 % de su intensidad.

## Carrusel en una sola pantalla por marca (3 dic 2026)

- Ya no hay segunda pantalla horizontal: cada marca es **una sola pantalla** (150svh en escritorio, antes 320svh), y el recorrido completo pasa de unos 17,000 px a unos 10,000 px.
- **Alternancia automática:** al llegar a una marca, cada 4.6 s:
  - el título y su texto se relevan con la misión (la cita, en Atlas) y "El papel de PRODI";
  - la cifra grande en contorno pasa por todos sus indicadores (el dato original más los que antes estaban en la lista), y cada uno cuenta hacia arriba al aparecer;
  - "01 La marca / 02 El papel de PRODI" abajo marca qué texto se ve.
- Quien se detiene ve todo; quien sigue bajando pasa rápido. Al salir de la marca vuelve a su primer estado.
- **Accesibilidad:** los dos textos siguen en la página y las cifras están en una lista oculta solo a la vista (`.vh`). Con "reducir movimiento" no alterna.
- **Scroll asistido:** una parada por marca, en su centro. Con teclado, el foco lleva a esa parada.
- En móvil, la misma alternancia, activada al aparecer cada marca.

## Del plano a la tribuna y Ecosistema más limpios (3 dic 2026)

- **Frase quitada:** "En Grupo PRODI llevamos al deporte y al entretenimiento…" al final del recorrido. El recorrido termina con corte seco al blanco.
- **Del plano a la tribuna** (`#papel`):
  - Título en negro sólido, sin degradado y sin el texto de introducción.
  - Ya no se fija, no tiene línea de avance ni fotos: cinco columnas de texto (número, verbo, texto y caso) que entran escalonadas. Se quitó su código de `sitio.js`.
- **Lo que una marca sola no puede hacer** (`#ecosistema`):
  - Sigue sobre el mismo fondo blanco, con tarjetas al estilo de la referencia CL16: casi negras, foto cuadrada, título condensado en mayúsculas (Archivo al 68 % de ancho; se amplió la carga de Archivo a 62–125 de ancho) con flecha, y texto.
  - Sin etiqueta del par y sin puntos de color.
  - Entrada escalonada: cada tarjeta llega desde más abajo que la anterior y todas terminan alineadas.
- **Corrección:** `--ex` (la curva de las transiciones) solo existía dentro del menú, así que las transiciones de las tarjetas y del logo del pie no corrían. Ahora vive en `:root`.

## Estadio, contacto aparte, cierre y pie (3 dic 2026)

- **Nuevo Estadio Atlas:**
  - Corte seco arriba (sin la banda de degradado); el velo es más ligero y solo del lado del texto.
  - El video de YouTube trae franjas negras (2.35:1 dentro de 16:9): el iframe se agranda con unidades de contenedor (`235cqh`) hasta que su imagen cubre la sección, y ya no se ve la franja abajo.
  - Subtítulos apagados (`unloadModule('captions')`). El reproductor se muestra 450 ms después de empezar a correr y se oculta si se queda cargando, para que no se asomen sus controles.
- **Una audiencia, seis plataformas:** el botón baja (`.alianzas-cta`).
- **Contacto en su propia página** (`contacto.html`): Hablemos con sus bloques de apoyo y el formulario.
  - Todos los enlaces a contacto apuntan ahí. Los de patrocinio llegan con `?motivo=patrocinios` ya elegido.
  - El home pierde el contacto fijo y queda más corto.
- **Cierre:** sobre negro, sin rojo y con menos espacio antes del pie.
- **Pie:** el rojo baja al fondo, detrás del logo grande. El logo queda con "PRODI" en contorno y "Sports & Entertainment Group" sólido, todo al 62 % (completo con el cursor encima).

## Sala de espera mínima (3 dic 2026)

- La sala de espera queda en negro con un solo botón discreto al centro: borde fino, texto chico en mayúsculas, "Cargando" atenuado y luego "Empezar →".
- Se quitaron la etiqueta "Experiencia con sonido", "Entrar sin sonido" y la barra de avance.
- El logo en contorno, el subtítulo y el brillo aparecen hasta que se da Empezar, junto con la nube de puntos y la firma sonora.

## Parada en la cintilla de marcas (3 dic 2026)

- Bajando desde la portada era fácil pasarse la cintilla en un solo gesto. Ahora, en escritorio con rueda o trackpad, si un gesto empieza antes de la cintilla y termina más allá (hasta 1.7 pantallas después), el scroll asistido se detiene con la cintilla completa al pie de la pantalla y la portada encima.
- El siguiente gesto sigue libre. Subir no se ve afectado.

## Carrusel: misión arriba e indicadores abajo a la derecha (3 dic 2026)

- La misión y "El papel de PRODI" salen arriba, justo debajo del tag, en lugar del título; el título también arranca ahí. Ya no queda el hueco que dejaba el texto pegado abajo.
- **Indicadores:**
  - La cifra principal en contorno (la de arriba a la derecha) queda fija.
  - Los demás indicadores vuelven a su diseño de antes (cifra blanca con su texto, en columnas) y aparecen abajo a la derecha junto con la misión, contando hacia arriba; se van cuando vuelve el título.
  - En móvil se ven siempre, debajo del texto.
- **Del plano a la tribuna:** el título pasa al lado derecho.

## Ecosistema: copy nuevo y tarjetas más limpias (3 dic 2026)

- **Título:** "Lo que ninguna marca lograría sola.", en negro sólido, sin degradado.
- **Intro:** "Ser parte de Grupo PRODI conecta a nuestros clubes, parques y contenidos con la movilidad, la energía y la infraestructura del grupo."
- **Tarjetas:**
  - "Un estadio con tren a la puerta"
  - "Un parque con energía limpia"
  - "El golf celebra al Atlas"
  - "Un parque que forma lectores"
  - Cada texto nombra la marca (Nuevo Estadio Atlas, Aztlán, Gira de Golf, FILIAZ).
- **Diseño:**
  - La foto llega a los bordes de la tarjeta.
  - Los títulos usan la tipografía del sitio (Inter Tight 700, sin mayúsculas ni condensada); la carga de Archivo vuelve a solo lo que usa la pantalla de carga.

## Estadio por clic, marcador y logo del pie (3 dic 2026)

- **Nuevo Estadio Atlas:**
  - La sombra del lado inferior izquierdo pasa de rojo a negro.
  - Parada asistida: si se suelta el scroll cerca, la sección queda a pantalla completa.
  - Sin botón "Ver video": un clic en el fondo (fuera de los textos y enlaces) apaga con suavidad el velo y los textos y arranca el video con sonido. El botón queda solo para teclado, visible al enfocarlo.
  - Con sonido, el reproductor aparece 3 s después de empezar (la foto cubre mientras YouTube muestra sus controles de inicio).
- **Más allá del marcador:** se quitó "Entrada libre"; quedan cinco cifras.
- **Logo del pie:**
  - Todo en gris oscuro sólido (#1d1d20), sin contorno.
  - Al llegar, sube tras su máscara. Con el cursor encima, una luz suave lo aclara alrededor del puntero (segunda capa con máscara radial).

## Pie simple (3 dic 2026)

- Pie con la estructura del de grupoprodi.com, en las cuatro páginas:
  - el logo de la división a tamaño normal y "Escríbenos" (a contacto);
  - cuatro columnas con etiqueta gris: Deporte, Entretenimiento, La división y Grupo PRODI (sitio, sala de prensa, aviso de privacidad);
  - una línea legal con "Un negocio de Grupo PRODI".
- Se quitó el logo gigante y su código.

## Página de Deporte completa (3 dic 2026)

Rehecha con lo definido en el home (pantallas completas, video, tinto por marca, cifras que cuentan, entradas al llegar, títulos en blanco sin abusar del rojo con rosa):

1. **Portada:**
   - A pantalla completa; los videos de Atlas, Pericos y Gira se relevan cada 6.5 s con un fundido, y cada siguiente video se carga justo antes de entrar.
   - Titular en escalón: "El juego se gana en la cancha." en bold, y "Lo que permanece se construye fuera." en ligero gris.
   - Abajo, la intro y "01 Fútbol · 02 Béisbol · 03 Golf", que marca qué video se ve, lleva a cada marca y cambia el video al pasar el cursor.
2. **Atlas FC, Pericos de Puebla y Gira de Golf:**
   - Cada uno abre con un capítulo a pantalla completa: su video de fondo (corre solo mientras se ve), velo negro con un toque de su color, logo, tag de color, título grande y la cifra en contorno arriba a la derecha.
   - Sigue un bloque de detalle sobre el tinto de su color: "El papel de PRODI" grande; a la derecha la cita (Atlas) y una lista (lo que la afición puede esperar / lo que construimos / lo que abre); tres cifras grandes al estilo del marcador y el enlace al sitio oficial.
3. **Nuevo Estadio Atlas:** el mismo módulo de video de YouTube del home (clic en el fondo para verlo con sonido), con su texto propio y el botón de naming y patrocinio. Luego el impacto en rojo (40,000, 16 ha, 5,000 mdp y 2030, que cuentan).
4. **Lo que cambia para Guadalajara:** cuatro columnas, dos renders con pie y la línea de tiempo en cuatro columnas (2030 marcado en rojo).
5. **Cuatro compromisos con cada institución:** sobre blanco, cuatro columnas de texto como "Del plano a la tribuna".
6. **Cierre:** "Fútbol, béisbol y golf en una sola conversación." con los botones de patrocinio y "Siguiente: Entretenimiento".

Se quitaron las fotos sueltas, los atajos de la portada y la estructura anterior de capítulos.

## Botón Empezar y Entretenimiento rehecha (3 dic 2026)

- **Sala de espera:** el botón es aún más discreto (más chico, borde y texto muy tenues, sin aro rojo al enfocarse con clic). Con el cursor encima pasa a rojo sólido con texto blanco.
- **Entretenimiento,** con la misma estructura que Deporte:
  1. **Portada** con los videos de Aztlán, FILIAZ y Así Como Suena relevándose, y el titular en escalón: "Lugares que vuelven a reunirnos." / "Historias que se quedan.". Abajo, "01 Parque · 02 Libros · 03 Podcasts".
  2. **Aztlán:**
     - capítulo a pantalla completa (1964, abre La Feria);
     - detalle con el papel de PRODI, "Lo que hicimos" y cifras (2024, 85 m, 100 % renovable);
     - impacto en morado (33 atracciones, 6 ha, +6,000 empleos, 4,000 mdp);
     - "De La Feria a Aztlán." con dos fotos y la línea de cinco momentos (2024 marcado en morado).
  3. **FILIAZ:** capítulo (2025) y detalle (+70 mil visitantes, +700 sellos, 2 ediciones con invitados de honor).
  4. **Así Como Suena:** capítulo (2016) y detalle (+50 voces, 3 géneros).
  5. **"El lugar, lo que pasa ahí y las historias que se cuentan."** sobre blanco, en tres columnas.
  6. **Cierre:** "Un escenario para tu marca en el corazón de Chapultepec." con "Hablemos de tu evento" (llega con el motivo Eventos) y "Conoce Deporte".
- El titular de las portadas lleva una sombra suave y la segunda frase subió de opacidad para leerse sobre cielos claros.

## Home más simple: dos puertas en lugar del carrusel (3 dic 2026)

- El carrusel de seis marcas repetía el detalle de las subpáginas. Ahora, después de "Lo que nos identifica también se construye.", hay **una sola pantalla con dos puertas**:
  - **Deporte** ("Lo que se juega.") y **Entretenimiento** ("Lo que se vive."), cada una con su video de fondo, un texto corto, los logos de sus marcas y el enlace a su página.
  - Con el cursor encima, la puerta se abre (ocupa más ancho y su video se aviva) y la otra se apaga. El título se ajusta al ancho de su puerta.
  - En móvil van una debajo de otra.
- El home pasa de unos 20,000 a unos 11,000 px.
- **`sitio.js`:** se quitó todo el código del carrusel. La entrada y salida de la apertura, la entrada de Ecosistema y el scroll asistido (cintilla, puertas y estadio a pantalla completa) quedaron como bloques independientes.
- **Limpieza (hecha):** se quitaron de `sitio.css` las 165 reglas del carrusel sin uso (`.rec`, `.rec-*` salvo `.rec-abre`, `.rs-*`, `.rn-*`, los estados `activa`, `mision` y `en-vista`, y la animación `rs-entra`). La hoja pasó de 1,334 a 1,160 líneas (129 KB → 111 KB). Se comparó el estilo calculado de cada elemento de las cuatro páginas, en escritorio y móvil, antes y después: cero diferencias.

## Auditoría completa: funcionamiento, animaciones, responsive y copy (3 dic 2026)

**Funcionamiento**
- **Corregido:** las subpáginas no tenían la clase `js` en `<html>`, así que en Deporte, Entretenimiento y Contacto no corrían las animaciones de entrada (titular en escalón, textos que suben). Ahora las cuatro la ponen en el `<head>`.
- **Menú:**
  - al abrirlo, lo de atrás queda inerte (el Tab no se escapa a la página);
  - el foco entra al primer enlace y, al cerrar, regresa al botón.
- **Enlaces a secciones del Inicio:** `/` e `index.html` cuentan como la misma página; antes se recargaba todo en lugar de deslizarse.
- **Pantalla de carga:** sale solo la primera vez por sesión y nunca al llegar a una sección (#). `?carga=1` la fuerza.
- **Formulario:** valida nombre, correo, mensaje y aviso, marca el campo con error y lleva el foco ahí. El aviso de privacidad enlaza al de grupoprodi.com, también en el pie.
- **Metadatos:** og (tipo, idioma, sitio, título y descripción) en las cuatro páginas; falta la imagen hasta tener dominio.
- **CSS sin uso:** se quitaron 68 clases más de versiones anteriores, 194 reglas. La hoja quedó en unas mil líneas, 93 KB. La comparación de estilos calculados en las cuatro páginas, escritorio y móvil, dio cero diferencias.
- **Verificado sin problemas:** enlaces internos y anclas, archivos, ids únicos, un h1 por página, orden de encabezados, `alt`, etiquetas del formulario, `rel="noopener"` y el salto al contenido.

**Animaciones**
- Lo que corre en bucle (cintilla, brillo del titular, degradados) se pausa cuando no se ve.
- El pulso del botón del estadio solo corre con foco, porque el botón es solo para teclado.
- Las cifras que cuentan reservan desde el inicio el ancho de su valor final, así que la unidad de al lado ya no se mueve.
- La curva distinta de la portada se unificó con la del resto.
- **Verificado:** "reducir movimiento" cubre entradas, videos y conteos, y no hay `transition: all`.

**Responsive** (de 320 a 1920, más pantallas bajas de 1280 × 680)
- En móvil, los enlaces del pie, el logo de la barra y los enlaces a sitios oficiales tienen un área táctil de al menos 40 px, sin mover el diseño. Los números de "Fútbol / Béisbol / Golf" pasan a 11 px.
- **Verificado:** sin desbordes en ningún tamaño; portadas, capítulos y puertas caben en 680 px de alto.

**Copy y narrativa:** diagnóstico, principios y el antes y después completo en `docs/v4-auditoria-copy.md`. En resumen:
- cada dato aparece una vez por página;
- se quitaron las listas que repetían el párrafo del papel de PRODI;
- sale "De Guadalajara a Chapultepec";
- copys más concretos en puertas, portada de Entretenimiento, alianzas y cierre;
- "Lo que ninguna marca lograría sola" pasa a "La ventaja de jugar en equipo." con una explicación real;
- "seis plataformas" pasa a "seis marcas".

## Bandera de Marlon en Deporte, Ecosistema a sangre y firma sonora F (3 dic 2026)

- **Sección Sports · bandera** (bundle `seccion/sports-bandera` de Marlon, traído a la rama local `bundle/sports-bandera` sin mezclarlo). Va en `deporte.html` justo debajo de la portada, tal cual:
  - Pericos, Gira y Atlas en tres diagonales a 12°, el ángulo del logo.
  - La cápsula crece desde el blanco hasta los bordes.
  - Al pasar el cursor, cada parte se abre y corre su video.
  - Los títulos van en itálica y responden a la velocidad del scroll.
  - Sus archivos son `css/sports-bandera.css` y `js/sports-bandera.js`, más dos imágenes en `sitio/assets/video/`.
  - Adaptaciones para integrarla, sin cambiar cómo se ve:
    - sus estilos quedan encerrados en `.sp-pista` (traía `:focus-visible{outline:none}` global);
    - usa el Lenis del sitio (`window.prodiLenis`) en vez de crear otro;
    - sin la guía de trabajo de la bandera;
    - el rótulo "Deporte" baja para no quedar bajo la barra;
    - se pausa lejos de la pantalla;
    - se suma la Inter Tight itálica a la carga de fuentes.
- **Ecosistema** ("La ventaja de jugar en equipo."): las cuatro tarjetas forman una sola franja de borde a borde, sin separación ni esquinas.
  - La foto ocupa toda la tarjeta y el texto va abajo, sobre un degradado tinto que sube desde abajo (el rojo del pie, al revés y más vivo).
  - En hover la foto se acerca. En tablet van en dos columnas y en móvil en una.
- **Alianzas:** sin el botón "Solicita la presentación comercial" y con menos aire antes del cierre.
- **Pie:** el rojo del fondo, más intenso.
- **"Lo que nos identifica también se construye.":** deja de ser pantalla completa fija (175svh) y pasa a una sección compacta. Conserva su entrada y se quitó el efecto de salida.
- **Firma sonora F (7 s):** reemplaza a la E en `sitio/assets/audio/prodi-firma-sonora.mp3`, con `?v=f`.
  - Mismo golpe a los 0.3 s, con la multitud extendida hasta los 6.4 s: acompaña toda la entrada y se apaga con la explosión (a los 6.1 s).
  - Solo se desvanece a la fuerza si alguien salta la animación antes de tiempo.
- "De Guadalajara a Chapultepec" ya se había quitado en la auditoría de copy.

## Deporte: Protagonistas, Próximos juegos y escudo del Atlas en nube de puntos (3 dic 2026)

- **Portada de Deporte, más corta:** "Se gana en la cancha. / Se construye fuera.", con la intro "Estructura, inversión e infraestructura para que su historia siga escribiéndose.".
- **Bandera:** sin el rótulo "Deporte" y con aire blanco arriba (`.sp-aire`, que además pone la barra en su versión oscura al pasar).
- **Protagonistas** (zip `prodi-protagonistas`): banda tipo Stories con jugadores de Atlas, Pericos y la Gira. Cada círculo abre un visor a pantalla completa.
- **Próximos juegos** (zip `prodi-proximos-juegos`): tira con filtros por disciplina, cuenta regresiva y calendarios oficiales.
- **Cómo se integraron las dos bandas:**
  - Van justo después de la bandera, como una franja "en vivo" antes de los capítulos.
  - Se copiaron a `v4/web/secciones/` sin las páginas de demostración y siguiendo su LEEME: hojas tras `sitio.css`, scripts con `defer` y `data-img` apuntando a su carpeta.
  - Revisadas antes de integrarlas: todo vive bajo sus propias clases, sin estilos globales; no se conectan a la red salvo enlaces a los sitios oficiales, y los `innerHTML` solo pintan sus datos fijos.
  - La Inter Tight itálica se carga desde 500.
- **Escudo del Atlas en nube de puntos** (de `respaldo-v3/atlas.html`), en `js/escudo-atlas.js`:
  - Va en el bloque del Atlas, en la columna derecha, arriba de la cita, sobre el tinto oscuro.
  - Los puntos salen de los pixeles de `atlas-fc.png`: rojo, la A en blanco y la parte negra en gris tenue.
  - Al llegar, pasa de polvo al escudo en 2.6 s; después gira apenas y sigue al cursor.
  - Three.js se carga solo cerca del bloque y el render se pausa fuera de pantalla. Con "reducir movimiento" se ve el escudo fijo.

## El estadio vive solo en el Inicio (3 dic 2026)

- **Para no repetir y acortar Deporte,** el módulo del video del Nuevo Estadio Atlas queda solo en el Inicio, con el copy que tenía en Deporte:
  - título: "Una casa para los próximos cien años.";
  - etiqueta: "Nuevo Estadio Atlas · Ciudad UdeG, Zapopan";
  - texto: "Será la casa del Atlas y de los Leones Negros…";
  - botones: "Hablemos de naming y patrocinio" (a contacto, con el motivo elegido) y nuevoestadioatlas.com.
- **En Deporte** salen el video y sus cifras rojas, que eran las mismas del Inicio. Queda "Lo que cambia para Guadalajara" (puntos, renders y línea de tiempo), con la etiqueta "Nuevo Estadio Atlas · Ciudad UdeG, Zapopan" y el ancla `#estadio`, así que los enlaces del menú, el pie y las tarjetas siguen llegando.
- **Video de fondo:** se muestra 2.6 s después de cada arranque o reinicio, para que no se asomen los controles de YouTube.

## Puertas en diagonal y sombra negra en Ecosistema (3 dic 2026)

- **Puertas del Inicio:**
  - La división entre Deporte y Entretenimiento ahora es diagonal, a 12° (el ángulo del logo PRODI, como la bandera de Deporte).
  - Las dos ocupan la pantalla completa y se recortan con `clip-path`. Con el cursor encima, el corte se desplaza (`--x` de .5 a .58 o .42, animado con `@property`) y da más espacio a la puerta señalada.
  - El video y el velo de cada puerta se acomodan a su lado.
  - Los títulos ajustan su tamaño para no pasar el corte; en reposo miden lo mismo.
  - En móvil van apiladas, con el mismo corte diagonal entre ambas.
- **Tarjetas de Ecosistema:** el degradado que sube desde abajo pasa de tinto a negro.

## Deporte: bandera con título, cintillas en negro y escudo sin marco; Entretenimiento sin video repetido (3 dic 2026)

- **Título de la bandera** (las tres tarjetas en verde, blanco y rojo): "Verde, blanco y rojo." con la entrada "Tres disciplinas forman una misma bandera: el deporte también construye país." Va sobre blanco, título a la izquierda y entrada a la derecha (apilados en móvil).
- **Protagonistas en la portada:**
  - La cintilla de jugadores sube al final de la portada, como la banda de marcas del Inicio: la portada queda fija y la franja negra sube sobre ella al bajar.
  - Al empezar a bajar, los textos de la portada salen antes de que llegue la cintilla.
  - Fila centrada y con más aire arriba y abajo.
- **Próximos juegos** pasa justo arriba de "Cuatro compromisos con cada institución.", en negro, con encabezado y tira centrados.
- **Escudo del Atlas en nube de puntos:**
  - Más grande: el escudo ocupa casi toda su caja (hasta 600 px).
  - Sin marco: el lienzo es más grande que la caja y se desvanece hacia los bordes con una máscara radial, así que el polvo nunca se corta en un cuadro.
  - Ya no se voltea: el giro sigue al cursor medido sobre la pantalla y tiene tope (±0.6 rad de lado, ±0.25 rad hacia arriba o abajo).
- **Titulares de portada (Deporte y Entretenimiento):** la máscara de cada línea tiene más aire abajo, para que no se corten las colas de la g, la q o la p.
- **Videos sin repetir en el recorrido:**
  - La portada de Entretenimiento solo enseña los primeros 6.5 s de cada clip, así que los capítulos usan cortes propios que empiezan después:
    - Aztlán desde el segundo 14;
    - FILIAZ desde el 10;
    - Así Como Suena desde el 10.15, con el segundo conductor.
  - La puerta de Entretenimiento en el Inicio usa el tramo 7–14 s de Aztlán. Así Inicio → portada → capítulo nunca enseñan el mismo tramo.
  - Son archivos nuevos (`*-cap-*.mp4`, `aztlan-puerta-*.mp4`, H.264 con faststart y sin audio), cada uno con su póster. Se cortaron con ffmpeg en lugar de adelantar el video con JS, porque el servidor local no acepta peticiones por rangos y el salto fallaba. Además, quien visita descarga un clip más corto.
- **Costura:** se tapó una línea gris de medio píxel entre el título de la bandera y la bandera.

## Aztlán en puntos, escudo del Atlas más nítido y ajustes de espacio (3 dic 2026)

- **Aztlán en puntos** (del zip `prodi-aztlan-puntos`), en `v4/web/secciones/aztlan-puntos/`:
  - Ubicación: en Entretenimiento, justo después del bloque de Aztlán ("De La Feria a Aztlán") y antes de FILIAZ.
  - Qué es: sección de pantalla completa con el parque en casi 400 mil puntos. Se puede girar, elegir seis atracciones y hacer el recorrido en dron de un minuto.
  - Revisada antes de integrarla:
    - todo vive bajo `.az`;
    - solo lee su `.bin` y su `.json`;
    - el único enlace externo es el sitio oficial de Aztlán;
    - los `innerHTML` solo pintan datos fijos.
  - La página carga el `importmap` de `three@0.160.0`, que el módulo necesita. No se copiaron la demostración ni `herramientas/` (el generador y el mapa de origen).
  - Copy: se quitaron la fila de cifras (6 ha, 33 atracciones, 85 m, 4,000 mdp) y la entrada que repetía el papel de PRODI, porque la página ya los cuenta. Queda "Seis hectáreas, punto por punto." con una entrada nueva: "Gíralo, elige una atracción o recórrelo en dron: de la rueda que se asoma sobre el bosque a la torre de caída libre."
  - La cabeza y el índice bajan para no quedar bajo la barra fija.
- **Escudo del Atlas:**
  - Muestreo por zonas: la A va más densa, el lado negro más ralo y tenue, y los bordes (silueta y contorno de la A) llevan más puntos, así que el escudo se lee nítido.
  - Volumen: un abombado ligero, como un escudo real, para que al girar se vea profundidad y no un plano doblado.
  - Lente más cerrada (24°, desde más lejos): sin la deformación de antes.
  - Vaivén y seguimiento del cursor más suaves.
- **Inicio:** aire claro bajo las tarjetas de "La ventaja de jugar en equipo", para que no se peguen al estadio.
- **Deporte:**
  - La cintilla de jugadores se funde hacia arriba con el video de la portada, con un degradado a negro sin línea de corte.
  - La bandera pierde el título y la entrada de arriba; queda solo el aire blanco. El aire se monta 2 px sobre la bandera para que no asome una costura gris al hacer scroll.
  - Próximos juegos sin espacio muerto arriba: de unos 280 px a unos 60 px entre el enlace de la Gira y los filtros.

## Lo que cambia para Guadalajara: dos tarjetas iguales, renders y video (3 dic 2026)

- **Las dos tarjetas** de "Lo que cambia para Guadalajara" (Deporte) ahora miden lo mismo: mitad y mitad, con la misma altura. Con el cursor encima, la señalada crece a lo ancho y la otra cede espacio, como las puertas del Inicio. En móvil van apiladas y del mismo tamaño.
- **Tarjeta de renders:**
  - Releva cuatro renders con fundido, cada uno con su pie: la plaza, el interior, el concierto y la vista aérea de noche.
  - Empieza en la plaza (de día) para contrastar con el video, que abre de noche.
  - Solo cambia mientras se ve; con "reducir movimiento" se queda en la primera.
- **Tarjeta de video:** el recorrido animado del proyecto (aérea con fuegos artificiales, interior, plaza y concierto), en bucle y sin sonido.
  - Corre solo mientras se ve.
  - Encima del póster aparece con opacidad cuando ya reproduce.
  - Pie: "Del partido al concierto, en un mismo recinto."
- **Archivos nuevos:**
  - `fotos/m/nuevo-estadio-atlas-aereo-noche.jpg` y `fotos/m/nuevo-estadio-atlas-concierto.jpg` (1600 px). La plaza y el interior ya estaban en el sitio y eran los mismos renders.
  - `video/estadio-atlas-renders-1080.mp4` (6.3 MB) y `-720.mp4` (3 MB): H.264 con faststart, sin audio, más su póster.
- El mismo módulo de fotos en "De La Feria a Aztlán" (Entretenimiento) no cambia.

## Cintilla de patrocinadores y aliados en el Inicio (3 dic 2026)

- **Dónde:** al final del Inicio, entre el cierre y el pie, sobre negro y con una línea fina arriba.
- **Cómo se ve:** a la izquierda, la etiqueta "Patrocinadores y aliados"; a la derecha, los nombres en gris tenue que corren despacio, con fundido en los bordes.
  - Con el cursor se detienen y el nombre señalado pasa a blanco.
  - Se pausa fuera de pantalla. Con "reducir movimiento" queda fija, en renglones.
  - En móvil, la etiqueta va arriba y los nombres abajo.
- **Nombres** (investigación del 3 dic 2026, fuentes públicas):
  - Mota-Engil México: socio del grupo.
  - Caliente y Charly: patrocinador de la camiseta y fabricante del Atlas, según Football Kit Archive y Players of Life.
  - Seguros Atlas, Electrolit, Berel, Totalplay y Red Cola: de la lista de patrocinadores del Atlas que publicó Excélsior.
  - Christus Muguerza: aparece en el uniforme de Pericos, en el video del sitio.
  - Se dejaron fuera Urrea, Perdura y Omnibus de México (misma lista de Excélsior) para que la cintilla quede limpia. No se encontraron patrocinadores actuales de la Gira ni de Aztlán.
- **Por ahora son nombres en la tipografía del sitio, no logotipos.** Si se consiguen los logotipos oficiales, se pueden poner en blanco con la misma pauta.

## Pantalla de carga: cuándo se ve (3 dic 2026)

- Antes salía una sola vez por sesión del navegador: al recargar el Inicio ya no aparecía.
- Ahora se ve siempre que se entra directo al Inicio, desde otro sitio o al recargar.
- Se salta en estos casos:
  - al navegar dentro del sitio (desde Deporte, Entretenimiento o Contacto, o con atrás/adelante), para no repetir la sala de espera en cada vuelta;
  - con un `#ancla` en la dirección;
  - con `?carga=0`;
  - con "reducir movimiento".
- `?carga=1` la fuerza.
- La regla vive en el `<head>` de `index.html` y usa el tipo de navegación del navegador y la página de origen. Ya no se guarda nada en `sessionStorage`.

## Ajustes: Guadalajara más compacta, tarjetas más altas y cintilla sin etiqueta (3 dic 2026)

- **Deporte:** entre el enlace del Atlas y "Lo que cambia para Guadalajara" había 317 px vacíos (el padding de los dos bloques); ahora son unos 130 px.
- **Tarjetas de renders y video:** más altas, 634 px en escritorio a 1440 (antes 446) y 278 px en móvil. Siguen iguales entre sí y crecen a lo ancho con el cursor.
- **Cintilla de patrocinadores:** sin la etiqueta "Patrocinadores y aliados"; los nombres ocupan todo el ancho.
- **Logotipos pendientes:**
  - Ninguno de los nueve está en Wikimedia Commons.
  - Mota-Engil publica el suyo en su kit de prensa oficial.
  - Los demás solo aparecen en sitios de terceros con licencias poco claras, de los que no se descarga nada.
  - Se espera que lleguen los archivos oficiales (SVG, o PNG con fondo transparente) para cambiar los nombres por logotipos en blanco.

## Aztlán en puntos sube (3 dic 2026)

- En Entretenimiento, la sección de Aztlán en puntos ahora va justo después del texto del papel de PRODI en Aztlán y antes de la cintilla morada de cifras (33 atracciones).
- Orden del bloque de Aztlán: capítulo con video → papel de PRODI → Aztlán en puntos → cifras moradas → "De La Feria a Aztlán".
- Entre el enlace del sitio oficial de Aztlán y la nube quedan unos 45 px, sin espacio muerto.

## Ecosistema en diagonal, como la bandera de Deporte (3 dic 2026)

- **"La ventaja de jugar en equipo"** (Inicio) pasa a la lógica de la bandera de Deporte (`js/sports-bandera.js`):
  - Las cuatro tarjetas son cortes a 12° (el ángulo del logo PRODI) que se tocan, dentro de una cápsula fija en un recorrido de 200svh.
  - La cápsula arranca con margen y esquinas redondeadas (82 %) sobre el claro de la sección y llega a pantalla completa en el primer 65 % del recorrido.
  - **Entrada:** como en la bandera, los cortes se desenvuelven de izquierda a derecha en 2.2 s y los textos llegan escalonados.
  - **Con el cursor:** la tarjeta señalada gana ancho (de 362 a 448 px a 1440) y aparece "Conocer ▸".
- **Ajuste propio:** los cortes se reparten por abajo, donde va el texto. Las cuatro miden lo mismo en la base; la primera tiene la orilla izquierda recta y la última sigue más allá del borde derecho. Cada texto mide su espacio real entre las dos diagonales.
- Cada tarjeta conserva su foto, título, texto y enlace. El número lleva un triángulo del color de su marca: rojo Atlas, morado Aztlán, el de la Gira y el de FILIAZ.
- En móvil son bandas diagonales apiladas, como la bandera. Con "reducir movimiento" se ven completas, sin entrada.
- La geometría la pone `sitio.js` y solo corre cerca de la pantalla. En escritorio, los cortes quedan ocultos hasta el primer cuadro, para que no asomen apilados.
- Salen las reglas viejas de las tarjetas (`.eco`, `.vinculo`, `.v-foto`, `.v-tit`, `.v-fl`) y el script de su entrada.

## Portada sin texto y diagonal con títulos nuevos (3 dic 2026)

- **Portada del Inicio:**
  - Sale el párrafo "Construimos y operamos los lugares donde México se reúne…".
  - Los dos botones (Deporte y Entretenimiento) quedan transparentes, como el de Entretenimiento, y ambos a la izquierda.
  - Sale también el script que partía ese párrafo en renglones, con sus estilos.
- **Ecosistema en diagonal:** sin descripciones, sin números y sin los triángulos de arriba; solo un título de dos renglones, a la misma altura en las cuatro:
  - "Al estadio / se llega en tren." (render aéreo del estadio de noche)
  - "La rueda gira / con energía limpia." (Aztlán de noche desde el aire)
  - "El golf también / juega para el Atlas." (golfista de la Gira; foto nueva `gira-golf-swing.jpg`, 596 × 335)
  - "Entre juegos, / también se lee." (niñas con libros en Aztlán; foto nueva `filiaz-lectoras-aztlan.jpg`, 415 × 739)
- Los títulos crecen (hasta 40 px) y cada uno cabe dentro de su corte.
- Las fotos del golf y de FILIAZ son pequeñas para una pantalla completa: conviene reemplazarlas por versiones de mayor resolución cuando las haya.

## Cintilla de patrocinadores con logotipos (3 dic 2026)

- Los nombres de la cintilla del Inicio pasan a logotipos oficiales:
  - Se muestran como silueta blanca en gris tenue, que pasa a blanco con el cursor.
  - Cada uno tiene su altura para que pesen parecido; en móvil, al 80 %.
- Los archivos están en `sitio/assets/patrocinadores/`, con su origen y tratamiento en el LEEME de esa carpeta. Se obtuvieron de los sitios oficiales de cada marca o de Wikimedia Commons, nunca de sitios de terceros.
- **Revisión de seguridad:** ningún SVG trae scripts, eventos, contenido incrustado ni referencias externas. Se muestran como `<img>`, así que no ejecutarían nada de todos modos.
- **Tratamientos:**
  - Electrolit: sin fondo blanco y sin lema.
  - Berel: solo el símbolo y la palabra, porque la insignia redonda se volvía un disco blanco.
  - Christus Muguerza y Seguros Atlas: sin lema.
  - Mota-Engil: la versión del 80 aniversario (la de su sitio hoy). Su logotipo vertical se veía como una mancha en silueta.

## Cierre con luz en las tres páginas y cintilla sin línea (3 dic 2026)

- **Cierre con luz** (del zip `prodi-cierre-luz`, en `v4/web/secciones/cierre-luz/`):
  - Reemplaza los tres cierres con botones: Inicio ("Participamos activamente…" con "Conoce Grupo PRODI"), Deporte ("Fútbol, béisbol y golf en una sola conversación.") y Entretenimiento ("Un escenario para tu marca…").
  - Es una pared negra con tres barras de luz roja. Su luz cae sobre la frase "Construimos el México del futuro.", que no tiene color propio.
  - Sin subtítulo, sin botón y sin animación: se dibuja una vez con WebGL2 y se vuelve a dibujar solo si cambia el tamaño o llega la tipografía.
  - Sin WebGL2, se ve con CSS (barras, resplandor fijo y la frase en rojo). El texto es real (un `<h2>`).
- **Revisado antes de integrarlo:** no hace peticiones a la red, no inyecta HTML y todo vive bajo `.cl`. No se copió la demostración.
- **Sin la clase `cl-de-rojo`:** el zip la pensó para una sección de contacto en rojo que ya no está. Arriba quedan Alianzas (Inicio), Cómo trabajamos (Deporte) y El modelo (Entretenimiento).
- **El contacto sigue a mano:** en Deporte y Entretenimiento ya no están los botones "Hablemos…" del cierre; el contacto queda en el menú y en "Escríbenos" del pie.
- **Limpieza:** salen las reglas de `.cierre`, su entrada en `sitio.js` y el bloque `[data-final]`, que ya no existía en ninguna página.
- **Cintilla de patrocinadores:** sin la línea gris de arriba; el negro del cierre pasa directo a los logotipos.

## Video propio para el capítulo de Aztlán (3 dic 2026)

- El capítulo de Aztlán en Entretenimiento usa un video nuevo: un recorrido por varias atracciones (sillas voladoras, la rueda, la torre, los peluches). Así ya no repite el de la portada, que es la montaña rusa en primera persona.
- Archivos: `video/aztlan-recorrido-1080.mp4` (11 MB) y `-720.mp4` (4.9 MB), de 22 s, H.264 con faststart y sin audio, más su póster. El original venía en HEVC con audio.
- Salen los cortes `aztlan-cap-*`, que eran del mismo video de la portada.

## Publicado en GitHub Pages (3 dic 2026)

- **Dirección para presentar:** https://nuclea-studio.github.io/prodi-sports-prototipo/
  - La raíz lleva directo a `v4/web/`, el Inicio.
  - Las demás páginas: `…/v4/web/deporte.html`, `…/entretenimiento.html` y `…/contacto.html`.
- **De dónde se publica:** de la rama del pull request (`v4/sitio-3-dic`, raíz), porque `main` aún no tiene este trabajo. Al aceptar el PR conviene pasar Pages a `main` (Settings → Pages) antes de borrar la rama.
- **Archivos para Pages:** `.nojekyll`, para servir los archivos tal cual, y un `index.html` en la raíz con la redirección.
- **Fuera de los buscadores:** las cuatro páginas llevan `noindex, nofollow`, porque es una propuesta y no debe aparecer como sitio oficial.
- La pantalla de carga se ve al entrar con el enlace. Para saltarla en una presentación, agrega `?carga=0`.
- **Ajuste de la carga para el enlace publicado:** la raíz redirige a `v4/web/`. Por eso la regla de la carga solo trata como navegación interna lo que viene de una página de `v4/web/`. Al abrir el enlace de presentación sí se ve la pantalla de carga; al volver al Inicio desde Deporte, Entretenimiento o Contacto, se salta.
