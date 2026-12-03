# v4 · Estructura base del sitio

2 de diciembre de 2026 · `v4/web/` (index.html, deporte.html, entretenimiento.html) · estilos en `v4/web/css/sitio.css` · script mínimo en `v4/web/js/sitio.js`

El usuario pidió pasar a una estructura base con el formato ya aplicado, sin mucha producción de animaciones, para trabajar pantalla a pantalla e ir eligiendo fotos, videos y animaciones.

## Qué tiene

- **Contenido:** el del wireframe v4, sin notas.
- **Diseño:** el del paso 1 aprobado (`docs/v4-diseno-base.md`).
  - `sitio.css` ya trae los valores aprobados como valores por defecto: Helvetica Neue Regular en títulos, texto como grupoprodi.com, paleta con escalas 100–950, transiciones y retícula.
  - Las alternativas descartadas solo viven en la hoja de diseño base.
- **Componentes resueltos en la página** (base para pulir):
  - Navegación fija: transparente sobre la apertura y sólida al bajar.
  - Menú móvil a pantalla completa.
  - Botón con caja roja.
  - Enlace con subrayado rojo.
  - Etiqueta con cuadro de color.
  - Esquina diagonal.
  - Pie en claro: columnas, firma de Grupo PRODI y logo grande de la división.
- **Sin animaciones:** solo transiciones de estado (hover). Todas llegan en la etapa 4.
- **Formulario de contacto:** no envía datos. Muestra un aviso de prototipo hasta definir el servicio propio de la división.
- **Notas de producción:** el botón amarillo, abajo a la izquierda, muestra en cada pantalla qué foto, video o animación falta decidir. Se guarda por navegador y está apagado por defecto.

## Recorrido y tonos (esqueleto aprobado)

| Página | Secciones |
|---|---|
| Inicio | Apertura con foco rojo (video PRODI Sports) · Tesis "Es…" en negro · Nuestro papel en claro · Puertas y Ecosistema en negro 2 · **Nuevo Estadio Atlas** en rojo con impacto 40,000 · Dónde estamos (mapa provisional) · Impacto en claro · Alianzas en negro · Contacto tiñéndose a rojo 950 · Cierre y pie en claro |
| Deporte | Apertura (foto Atlas, celebración) · **Atlas, el club y la casa**, en rojo, con impacto 2030 · Pericos en verde · Gira en azul · Cómo trabajamos en claro · Alianzas en negro · Pie |
| Entretenimiento | Apertura (Aztlán de noche) · **Aztlán** en morado con impacto 33 atracciones · FILIAZ en rosa · Así Como Suena en coral · El modelo en claro · Alianzas en negro 2 · Pie |

## Fotos y video: por decidir pantalla a pantalla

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
