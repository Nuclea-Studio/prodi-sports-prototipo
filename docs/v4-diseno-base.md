# v4 · Diseño base — Paso 1: estructura, tipografía y color (aprobado el 2 dic 2026)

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
- **Esqueleto (actualizado y aprobado el 2 dic, con la paleta aprobada):** cada sección del wireframe con su módulo y su tono.
  - Tonos: negro, negro 2, capítulo de color (entra desde el negro hacia el 950 y el 900 de su marca, con el 500 en detalles), impacto 500 (uno por página), claro, y apertura con foco rojo.
  - **Inicio:** apertura con foco rojo · tesis en negro · nuestro papel en claro · plataformas y ecosistema en negro 2 · Nuevo Estadio Atlas como capítulo rojo con el impacto (40,000 lugares) · dónde estamos en negro · impacto en claro · aliados en negro · contacto tiñéndose a rojo 950 · cierre y pie en claro.
  - **Deporte:** apertura con foco rojo · Atlas, el club y la casa, como capítulo rojo con el impacto (2030) · Pericos en verde oscuro · Gira en azul oscuro · cómo trabajamos en claro · alianzas en negro · pie en claro.
  - **Entretenimiento:** apertura con foco rojo · Aztlán en morado oscuro con su impacto (33 atracciones) · FILIAZ en rosa oscuro · Así Como Suena en coral oscuro · el modelo en claro · alianzas en negro 2 · pie en claro.
  - El impacto de cada página va en el color de su marca insignia: rojo en Inicio y Deporte (Atlas), morado en Entretenimiento (Aztlán). El rojo sigue pesando más por los detalles y las aperturas.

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

## 3. Color — paleta aprobada el 2 dic

Dirección del usuario (2 dic), a partir del logo de la división: todavía no hay manual, pero la división de deportes es **más agresiva** que el grupo y seguramente tome sus colores para relacionarse con Atlas.

- **Base: negro neutro #0A0A0A.** El azul noche #171726 de grupoprodi.com (medido en su sitio) queda como referencia en la hoja (`?base=noche`).
- **Segundo color: el rojo del logo, #F2002A** (medido en el PNG del logo). Lo comparten PRODI y Atlas. Va en detalles y, con sus variantes, también de fondo para alternar secciones. Sustituye al rojo de plataforma #F0384B y al rojo Atlas #E3001B.
- **Un color por marca**, cada uno con claros y oscuros:

  | Color | Marca | 100 | 300 | 500 (base) | 700 | 900 | Texto sobre el 500 |
  |---|---|---|---|---|---|---|---|
  | Rojo | PRODI y Atlas | #FEEBE9 | #FF948D | **#F2002A** | #A50019 | #4F0007 | blanco solo grande (4.4:1); negro en chico (4.5:1) |
  | Verde | Pericos | #E4F6E7 | #89CE99 | **#00A54F** | #036A31 | #013013 | negro (6.1:1) |
  | Azul | Gira de Golf | #E9F0FE | #81ACFF | **#2563EB** | #0738A6 | #041F5F | blanco (5.2:1) |
  | Morado | Aztlán | #F3EDFE | #C296FE | **#9333EA** | #6300A6 | #35025C | blanco (5.4:1) |
  | Rosa | FILIAZ | #FEEAF1 | #FE9BC4 | **#EC4899** | #9C105E | #4B002A | negro (5.6:1) |
  | Coral | Así Como Suena | #FEEBE9 | #FEABA5 | **#F26A67** | #982C2E | #4A0B0E | negro (6.6:1) |

- **Cómo se calcularon:** en OKLCH, con el mismo matiz de la base y la luminosidad escalonada (100 ≈ 0.95, 300 a medio camino, 700 ≈ 0.45, 900 ≈ 0.27), recortando el croma hasta caber en sRGB. Los 300 se leen sobre negro (más de 8:1); los 700 y 900 llevan texto blanco (más de 6.8:1).
- **Elegidos por nosotros:** el coral es el que indicó el usuario (#F26A67). El morado y el rosa son propuesta y se pueden ajustar: se eligieron para separarse del azul, del rojo y del coral.
- **Cuidado:** el rojo claro (100 y 300) y el coral comparten matiz. Los claros del rojo, solo en PRODI y Atlas.
- **Neutros:** blanco #F4F5F5, gris claro #CDD1D3, gris PRODI #ADB3B5 y gris etiqueta #838889, los de grupoprodi.com. El subtítulo del logo usa un gris lavanda, #C1C7E1, que se reserva para el logo.
- **Logo:** `sitio/assets/marca/prodi-sports-entertainment.png` (726 × 189, fondo transparente), entregado por el usuario el 2 dic.
- **Tokens:** `--rojo`, `--pericos`, `--gira`, `--aztlan`, `--filiaz`, `--acs`, cada uno con `-100`, `-300`, `-700` y `-900`, en `base.css`. `--atlas` apunta a `--rojo`.

### Proporción y transiciones — aprobada el 2 dic

Dirección del usuario: el negro es la base; sobre la marcha, más rojo en elementos extra discretos, para que entre los colores sea el que más pesa; transiciones de color discretas, sobre todo por el lado oscuro, con contrastes en claro, para que el negro no se sienta tan sólido. Referencias: theinfinitysocks.com, Twice, charlesleclerc.com y ousmaneballondor.fr.

**Lo que se midió en las referencias (2 dic, a 1440 px):**

| Referencia | Cómo evita el negro plano |
|---|---|
| Infinity Socks | Cinco negros cálidos muy cercanos que se alternan por sección (#0B0A08 a #161310), focos de luz radial desde arriba y viñetas; una sola sección clara (crema #EDE4D2) de contraste |
| Charles Leclerc | Negro azulado #000016 con secciones claras #F1F1F1 y tarjetas #E3E3E3; el rojo Ferrari aparece en franjas diagonales y detalles chicos |
| Ousmane Dembélé | Cada capítulo toma la versión oscura del color de su club como fondo: Rennes #610505, Barça #05192E, PSG #091A34; un capítulo claro (amarillo Dortmund) y crema al inicio y al final |
| Twice | Negro y un solo acento, mucho aire |

**Propuesta:**
- **Proporción:** negro 55 % (incluye los negros de color), rojo 15 %, marcas 10 % y claros 20 %.
- **Negros de color (950):** un tono por color con luminosidad de 0.18 en OKLCH: se leen como negro pero traen su color. Rojo #2A0002, verde #001706, azul #020E2F, morado #19042E, rosa #260213, coral #250606. Más un segundo negro neutro, #0E0E0E, para alternar sin cambiar de color. El gris PRODI encima sigue en 9:1.
- **Transiciones:** cada capítulo entra desde el negro con un degradado largo hacia su 950 y su 900, y sale de vuelta al negro. El 500 solo en detalles y en un momento de impacto por página.
- **Rojo discreto:** etiquetas con cuadro rojo, numeración en rojo, reglas y barras finas, una esquina diagonal (como Leclerc), subrayados y estados activos. Y focos: luz tenue del color desde arriba (como Infinity Socks).
- **Claros:** blanco y los 100 en pausas, tarjetas y pie.
- **Tokens:** `--negro-2` y los `-950` en `base.css`; clases `.tono-rojo`, `.tono-pericos`, etc., con `.tr-entra`, `.tr-sale`, `.fondo-950`, `.fondo-900` y `.foco`.
- El cambio de color al hacer scroll (como en el sitio de Dembélé) es de la etapa de animación; aquí se define la paleta y dónde cambia.

## Estado

**Paso 1 aprobado el 2 de diciembre de 2026.** Las seis decisiones:

| Decisión | Resultado |
|---|---|
| Retícula | 12 columnas a ancho completo, margen de 20 a 40 px, separación de 12 a 20 px; medida de 34 y 60 caracteres |
| Esqueleto y tonos | Siete módulos; capítulos de marca por el lado oscuro, un impacto por página, aperturas con foco rojo, claros como pausa y pie en claro |
| Tipografía de títulos | Helvetica Neue Regular (400), frase normal, tracking de −0.025 a −0.045 em, como grupoprodi.com |
| Tipografía de texto | Como grupoprodi.com: regular y medium, sin ligera; cuerpo de hasta 18 px; etiquetas en Inter. Detalles sobre la marcha |
| Paleta | Negro neutro; rojo del logo #F2002A para PRODI y Atlas; verde Pericos, azul Gira, morado Aztlán, rosa FILIAZ y coral ACS, con escalas 100 a 950 |
| Proporción y transiciones | Negro 55 %, rojo 15 %, marcas 10 %, claros 20 %; negros de color y transiciones discretas por el lado oscuro; el rojo pesa más con detalles |

**Pendiente técnico:** al aplicar el diseño a las páginas, los valores aprobados pasan a ser los de por defecto en `base.css` (hoy títulos y texto viven en las clases `.titulos-helvetica`, `.titulos-regular` y `.texto-grupo`), y las alternativas descartadas quedan solo en la hoja.

**Lo que sigue:** el siguiente punto del diseño base lo define el usuario. La opción natural son los componentes (navegación, botones, tarjetas y pie). Después, la etapa 3: fotos y video.
