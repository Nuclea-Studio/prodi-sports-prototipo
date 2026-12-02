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

**Dos familias, tres voces:**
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

**Escala de diez estilos:**

| Estilo | Tamaño | Interlineado |
|---|---|---|
| Display | 80–240 px | 1 |
| Título 1 | 60–150 px | 1.06 |
| Título 2 | 48–104 px | 1.06 |
| Título 3 | 28–42 px | 1.1 |
| Frase | 28–56 px | 1.04 |
| Intro | 20–30 px | 1.25 |
| Cuerpo | 16–17 px | 1.6 |
| Chico | 14 px | 1.5 |
| Etiqueta | 11 px | — |
| Cifra | 56–104 px | 0.9 |

**Reglas:**
- Títulos siempre en mayúsculas, con dos tonos como máximo.
- El texto corrido nunca va en blanco puro.
- Una sola condensada, y solo en títulos.
- Medida corta.
- Cifras ligeras y títulos pesados.
- Cursiva solo en pies de foto.

## 3. Color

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

Propuesta en revisión con el usuario: seis decisiones para aprobar una por una (hoja, §04).

Lo que sigue en diseño base después de aprobar este punto lo define el usuario. Opciones naturales: componentes (navegación, botones, tarjetas, pie) y la aplicación a las tres páginas.
