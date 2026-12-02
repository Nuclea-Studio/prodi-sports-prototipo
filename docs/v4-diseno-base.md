# v4 · Diseño base — Paso 1: estructura, tipografía y color

2 de diciembre de 2026 · Hoja navegable en `v4/diseno-base/` · Tokens en `v4/diseno-base/base.css`

El diseño base se define junto con el usuario, punto por punto. Este primer punto cubre estructura general, tipografía y color, a partir de tres referencias elegidas por el usuario.

## Referencias (medidas en sus sitios el 2 dic 2026)

| Referencia | Qué tomamos | Medido |
|---|---|---|
| **Twice** (twicemediahouse.com) | Títulos en una condensada bold, en mayúsculas, con poco tracking. Limpieza: dos tipografías y un solo acento | Formula Condensed 700, interlineado 0.86, tracking normal. Texto en Neue Haas Grotesk 400 al 80 % |
| **Grupo PRODI** (grupoprodi.com) | Helvetica para todo el texto, grises y etiquetas del grupo, minimalismo | Helvetica Neue, con Inter de respaldo. Títulos #F4F5F5, texto #ADB3B5, intro #CDD1D3. Etiquetas Inter 11 px 500 a +0.14 em. Frases grandes a −0.025 em |
| **Palomino** (palominoprod.com) | El equilibrio profesional, el collage (texto fijo y mosaico de fotos), el pie en blanco | Retícula de 12 columnas, separación y margen de 20 px. Host Grotesk 300 y 600. Negro con grano. Tarjetas de cifras en carbón |

## 1. Estructura general

- **Retícula:** 12 columnas a ancho completo, de borde a borde.
  - Margen lateral de 20 a 40 px y separación de 12 a 20 px.
  - En móvil, cada bloque ocupa las 12 columnas.
  - El texto lo limita su medida (34 caracteres en intros, 60 en texto corrido), no un contenedor.
- **Ritmo vertical:** escala única de 4 · 8 · 16 · 24 · 48 · 96 · 176. Entre secciones, 96 en móvil y 176 en escritorio.
- **Siete módulos:**
  - A · Apertura
  - B · Título y texto
  - C · Collage
  - D · Cifras
  - E · Lista
  - F · Capítulo de marca, con la variante "puertas"
  - G · Cierre y pie
- **Esqueleto:** cada sección del wireframe tiene asignado su módulo y su tono (negro, blanco o color de marca). Todas las páginas cierran en blanco. El detalle está en la hoja, §1.4.

## 2. Tipografía

> **Actualización (2 dic):** los títulos van en Helvetica Neue (camino B, ver abajo), así que todo el sitio queda en una sola familia. Lo que sigue sobre Anton es la propuesta original y queda como camino A de referencia.

**Propuesta original · Dos familias, tres voces:**
- **Títulos:** Anton, en mayúsculas, con tracking 0.
  - Interlineado: 1 en display, 1.06 en títulos 1 y 2, y 1.1 en título 3.
  - Se mide así porque las mayúsculas de Anton miden 0.86 em y sus acentos suben hasta 1.10 em. Con 1.06 se ve tan cerrado como el 0.86 de Twice y los acentos del español no chocan; con 0.9 sí chocaban (comprobado en el navegador).
- **Texto:** Helvetica Neue con la misma pila de grupoprodi.com (Helvetica Neue, Helvetica, Inter, Arial).
  - Intro en peso ligero, texto corrido regular en gris #ADB3B5 y frases de manifiesto a −0.03 em.
- **Etiquetas y cifras:** Helvetica Neue.
  - Etiquetas de 11 px en mayúsculas a +0.14 em.
  - Cifras grandes en peso ligero a −0.04 em.

**Alternativas para títulos** (hay un comparador en la hoja):

| Tipografía | Cómo se ve | Interlineado que necesita |
|---|---|---|
| **Anton** (recomendada) | La más cercana a Formula Condensed. Alta, condensada y pesada | 1 a 1.1 |
| Bebas Neue | Más ligera y angosta; muy usada | 0.86 a 0.96 |
| Oswald | Más suave y redondeada | 1.02 a 1.14 |
| Barlow Condensed | Más neutra, cercana a una grotesca | 0.86 a 0.98 |

La de Twice es Formula Condensed (Pangram Pangram), de pago. Se puede licenciar para producción sin cambiar el sistema.

### Alternativa B · Títulos en Helvetica, como grupoprodi.com (pedida por el usuario el 2 dic) — **aprobada el 2 dic**

Toda la tipografía en una sola familia, Helvetica Neue, como el sitio del grupo. De Twice se toma el peso y el tracking cerrado.

**Decisión (2 dic):** el usuario elige el camino B, porque es lo más probable que el cliente decida. Pidió probar un peso inferior al bold (se agregó Helvetica Medium, 500) y después bajarlo a **Regular (400)**: el mismo peso de los títulos de grupoprodi.com. La hoja abre ahora en Regular; Medium, Bold y el camino A quedan en el comparador como referencia.

| Variante | Peso | Mayúsculas | Tracking | Interlineado | Tamaños |
|---|---|---|---|---|---|
| **Helvetica Regular** (actual, como el grupo) | 400 | No | −0.045 a −0.025 em, como grupoprodi.com | 0.92 / 0.96 / 1 / 1.08 | Display 64–184 px · T1 48–124 · T2 40–92 · T3 24–38 |
| Helvetica Medium | 500 | No, frase normal | Igual que la Bold | Igual que la Bold | Igual que la Bold |
| Helvetica Bold | 700 | No, frase normal como grupoprodi.com | −0.045 em (display) a −0.025 em (título 3) | 0.95 / 0.98 / 1 / 1.08 | Display 64–176 px · T1 48–120 · T2 40–88 · T3 24–36 |
| Helvetica Bold en mayúsculas | 700 | Sí | −0.03 a −0.01 em | 0.98 a 1.08 | Más chicos, porque es más ancha: display 52–140 px |

- **Pesos disponibles de Helvetica Neue en Apple** (medidos en el navegador): Light 300, Regular 400, Medium 500 y Bold 700. No hay 600: el navegador lo resuelve como Bold. Por eso el peso inferior al bold es Medium, un corte real, sin engrosado sintético. En Windows y Android cae en Inter Tight 500.
- **Métricas medidas de Helvetica Neue Bold:** mayúsculas de 0.71 em, acentos hasta 0.96 em, descendentes de 0.2 em. En frase normal, con 0.95 las descendentes de una línea no tocan las ascendentes de la siguiente.
- **En Windows y Android** no existe Helvetica Neue, y "Helvetica" se sustituye por Arial. Por eso la pila de títulos es Helvetica Neue → Inter Tight → Helvetica → Arial, y la de texto, Helvetica Neue → Inter → Helvetica → Arial. Inter es el respaldo que ya usa grupoprodi.com; Inter Tight es su versión para tamaños grandes.
- **En la hoja:**
  - Debajo del espécimen hay una comparación de pesos lado a lado (Regular, Medium y Bold) con la misma frase; la línea roja marca el peso activo.
  - La escala (§2.4) muestra los valores de la opción activa.
  - La casilla "Ver como en Windows y Android" muestra cómo se ve sin Helvetica Neue.
  - El enlace se puede compartir con la opción elegida: `?titulos=helvetica-medium` (o `helvetica`, `helvetica-mayus`, `helvetica-regular`, `anton`) y `&vista=windows`.
- **Reglas que cambian con B:**
  - "Títulos siempre en mayúsculas" pasa a "Títulos en frase normal".
  - "Una sola condensada" pasa a "Una sola familia": bold solo en títulos y ligera en intros y cifras.
- **Reglas que cambian con B:** el título de la sección pasa a "Una familia, tres voces". Con Regular, títulos y texto comparten peso: la jerarquía la dan el tamaño y el tracking cerrado de los títulos, y "Cifras ligeras, títulos pesados" pasa a "Cifras ligeras, títulos grandes".
- **Tokens** en `base.css`: `.titulos-helvetica` (valores de la Bold) más el modificador del peso: `.titulos-regular` (actual; peso 400 con su escala y tracking) o `.titulos-medium` (solo cambia el peso a 500).

**Escala de diez estilos** (títulos en Helvetica Regular; los de Anton, entre paréntesis):

| Estilo | Tamaño | Interlineado | Tracking |
|---|---|---|---|
| Display | 64–184 px (Anton 80–240) | 0.92 (1) | −0.045 em (0) |
| Título 1 | 48–124 px (60–150) | 0.96 (1.06) | −0.045 em (0) |
| Título 2 | 40–92 px (48–104) | 1 (1.06) | −0.04 em (0) |
| Título 3 | 24–38 px (28–42) | 1.08 (1.1) | −0.025 em (0) |
| Frase | 28–56 px | 1.04 | −0.03 em |
| Intro | 20–30 px | 1.25 | −0.01 em |
| Cuerpo | 16–17 px | 1.6 | — |
| Chico | 14 px | 1.5 | — |
| Etiqueta | 11 px | — | +0.14 em |
| Cifra | 56–104 px | 0.9 | −0.04 em |

### Tipografía de texto — aprobada el 2 dic (ajuste como grupoprodi.com)

Con los títulos en Regular, la propuesta original de texto se comparó con grupoprodi.com, medido en su sitio a 1440 px. El usuario aprobó la tipografía ("ya están bien") y pidió pulir los detalles sobre la marcha. Se tomó el ajuste como grupoprodi.com, que era la opción recomendada y la que estaba en pantalla. En la hoja, §2.3, el ajuste es el valor por defecto; `?texto=original` muestra la propuesta original.

| Estilo | Propuesta original | grupoprodi.com, medido | Ajuste propuesto |
|---|---|---|---|
| Pesos en uso | Ligera 300, regular 400, medium 500 | Regular 400 y medium 500, sin ligera | Igual que grupoprodi.com |
| Intro | Ligera, 20–30 px, 1.25 | Regular, 18.7 px, 1.5, #CDD1D3 | Regular, 18–20 px, 1.5 |
| Cuerpo | 16–17 px, 1.6, #ADB3B5 | 18 px, 1.6, #ADB3B5 (16 px en secundarios) | 16–18 px, 1.6 |
| Chico | 14 px, 1.5 | 15 px, 1.45 | 15 px, 1.45 |
| Etiqueta | Helvetica Neue 11 px, 500, +0.14 em | Inter 11 px, 500, +0.14 em | Inter, como el grupo |
| Cifra | Ligera, 56–104 px, −0.04 em | Regular, 59 px, −0.03 em | Regular, 56–104 px, −0.03 em |
| Frase | 28–56 px, 1.04, −0.03 em (casi igual al Título 3) | 32 px, 1.24, −0.02 em (párrafo grande) | 24–32 px, 1.24, −0.02 em |
| Botón | Medium, 15 px | Medium, 15 px | Sin cambio |

- **Recomendación:** el ajuste. Con títulos en Regular, la ligera agregaba un tercer peso que grupoprodi.com no usa, y la Frase se confundía con el Título 3. El ajuste deja dos pesos y separa la Frase por interlineado: se lee como párrafo grande, no como título.
- **Lo que se pierde:** el contraste de la ligera en intros y cifras, que venía de Palomino.
- **Tokens:** clase `.texto-grupo` en `base.css`. Al aplicar el diseño a las páginas, los valores aprobados de títulos y texto pasan a ser los de por defecto en `base.css`.

**Reglas** (camino B):
- Títulos en frase normal, con dos tonos como máximo.
- El texto corrido nunca va en blanco puro.
- Una sola familia: títulos y texto en regular, ligera en intros y cifras.
- Medida corta.
- Cifras ligeras y títulos grandes.
- Cursiva solo en pies de foto.

## 3. Color

### Base — en revisión (2 dic)

Medido en grupoprodi.com a 1440 px: su fondo no es negro, es un **azul noche #171726** (body y la mayor parte de las secciones), con superficies #1A1B2C, tarjetas #2E3145 y secciones claras #F4F5F5 y #E9ECED. En la hoja, §3.1, un selector cambia toda la hoja entre las dos bases (`?base=noche`).

| | Negro neutro (recomendada) | Azul noche, como grupoprodi.com |
|---|---|---|
| Fondo | #0A0A0A | #171726 |
| Superficie | #141414 | #1A1B2C (tarjetas #2E3145) |
| Gris PRODI sobre el fondo | 9.3 : 1 | 8.3 : 1 |
| Rojo PRODI sobre el fondo | 5.1 : 1 | 4.5 : 1 |
| Azul Gira sobre el fondo | 3.8 : 1 | 3.4 : 1 |

- **Por qué negro:** la tipografía, los grises y las etiquetas ya son los del grupo; el negro le da a la división su propio tono (el de Twice y Palomino) y hace que los colores de marca se vean más vivos. Fue también la dirección inicial: "negro protagonista".
- **Por qué azul noche:** es el mismo criterio que llevó a Helvetica, lo más cercano a lo que el cliente ya tiene. El costo: los colores de marca pierden algo de fuerza, sobre todo el azul de la Gira.
- En ambas bases, los blancos, grises, el rojo PRODI y los colores de marca no cambian.

### Propuesta de paleta

- **Base:**
  - Negro #0A0A0A (60 %).
  - Carbón #141414 para tarjetas.
  - Blanco #F4F5F5 (20 %).
  - Gris claro #CDD1D3 para intros.
  - Gris PRODI #ADB3B5 para texto.
  - Gris etiqueta #838889.
- **Acento del grupo:** rojo PRODI #F0384B. Va solo en detalles (caja del botón, estado activo, subrayado), como el amarillo de Twice. Nunca de fondo.
- **Marcas** (color tomado de cada logo):

  | Marca | Color | Origen | Texto encima |
  |---|---|---|---|
  | Atlas | #E3001B | rojo del escudo | blanco |
  | Pericos | #00A54F | verde del logo | negro |
  | Gira | #2563EB | azul del logo, aclarado | blanco |
  | Aztlán | #E6007E | magenta de la rueda | blanco |
  | FILIAZ | #00A19A | turquesa de la F | negro |
  | Así Como Suena | #FF6B5E | coral | negro |

- **Proporción:** 60 % negro · 20 % blanco · 20 % color de marca. En la etapa de fotos y video, las imágenes llevarán buena parte de ese 20 %.
- **Contraste:** todas las combinaciones de texto cumplen AA. Por ejemplo, gris PRODI sobre negro da 9.3:1 y blanco sobre rojo Atlas, 4.9:1. Los colores de marca que no alcanzan para texto chico sobre blanco (verde, turquesa, coral) solo se usan ahí en cifras grandes, barras o fondos.

## Estado

Propuesta en revisión con el usuario: seis decisiones para aprobar una por una (hoja, §04). Tipografía **aprobada el 2 dic**: títulos en Helvetica Neue Regular (400) y texto como grupoprodi.com; los detalles se pulen sobre la marcha. En revisión: la base de color (negro neutro o azul noche de grupoprodi.com). Después: proporción, retícula y esqueleto.

Lo que sigue en diseño base después de aprobar este punto lo define el usuario. Opciones naturales: componentes (navegación, botones, tarjetas, pie) y la aplicación a las tres páginas.
