# Benchmark de diseño — PRODI Sports & Entertainment Group

Análisis v1 · 1 de diciembre de 2026 · Capturas en `referencias/benchmark/`
Estado: **benchmark completo, aún no se construye**.

> Son referencias de **lenguaje y técnica**, no de contenido: no se copian textos, imágenes, modelos 3D ni código de esos sitios. Todo se produce con material propio de las marcas.

> **Actualización v2 (1 dic 2026) — manda sobre la §5:** las referencias son inspiración, no reglas. Tras revisar la hoja de estilo v1, la dirección quedó así:
> - **Negro protagonista** (`#050505`, ~60 %).
> - **Blanco cálido como pausa** (`#F3F2EE`, ~20 %): datos, negocio y prensa.
> - **Color solo de cada marca** (~20 %, vivo y a todo volumen cuando aparece; fotos siempre a todo color): la división no tiene color propio. La v2 inicial se quedó demasiado apagada y se corrigió.
> - Menos efectos, mejor ejecutados.
> - Dos familias tipográficas: titular condensado + Helvetica Neue.
>
> Referencia viva: `respaldo-v3/index.html` (dirección en uso) y `respaldo-v3/sistema.html` (sistema).

> **v3 (1 dic 2026):** la propuesta v2 se sentía básica. La v3 agrega:
> - un **hilo conductor de partículas 3D** (Three.js): balón al cargar → polvo en el hero → ícono de cada marca (estadio del Atlas tipo escaneo, pelota con costuras, bola de golf con tee, rueda de la fortuna, ecualizador, libro);
> - **hero con la imagen dentro de "LOCAL"** que crece hasta volverse pantalla completa (NYNJ + Ousmane);
> - **"Construimos país"** en contorno que se rellena mientras llegan fotos fijas (Ousmane);
> - **escena de marcas** fijada con fondo que se tiñe del color de cada marca, textos que entran por máscara y foto superpuesta (LoFli, Infinity);
> - **Nuevo Estadio** que se abre a pantalla completa;
> - **agenda arrastrable** (Leclerc), **menú a pantalla completa** en dos tonos, **cursor con etiqueta**, botones magnéticos, indicador de sección en la navegación y **pie con la marca rellena de foto** (Palomino).
>
> Tipografía de impacto: Archivo Expanded Black, solo para palabras cortas y cifras.

---

## 1. Dirección general (lo que pide el benchmark)

La estructura anterior era estática y de catálogo. La nueva tiene que sentirse **viva**:
- **Video antes que foto** y foto antes que texto.
- **Tipografía gigante** como protagonista: mayúsculas, peso extremo, que ocupe la pantalla.
- **Capas:** objetos (pelota, jersey, bola de golf) que **flotan encima de los títulos**, con sombras y degradados que funden las imágenes con el fondo.
- **Textura:** ruido/grano sobre fondos y fotos; partículas flotando para que nada se sienta quieto.
- **Narrativa con scroll:** secciones fijas (*sticky*) donde llegan fotos, luego textos encima, luego el salto a video.
- **Cada marca con una experiencia propia**, sobre una misma base del grupo.
- Sin manual de marca por ahora: libertad visual, con un lazo tipográfico a grupoprodi.com.

## 2. Referencia por referencia

### 2.1 LoFli Balls — lofliballs.com (capturas 01–02)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Títulos enormes, condensados y en mayúscula ("GIFT MORE BASEBALL") | Escala y tono de los titulares | Todo el sitio |
| Pelota en 3D **encima** del texto, que se mueve con el scroll y cruza el titular | Pelota de béisbol 3D flotando sobre los títulos, girando con el scroll | **Pericos** (firma de la página) |
| Bloques de color planos como transición | Barridos de color de la marca entre secciones | Pericos (verde) |

### 2.2 The Last Tango (captura 03)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Jugadores y cancha como **nube de puntos**, tipo escaneo 3D | Escena de nube de puntos que se arma con el scroll: cancha → jugadores → estadio | **Atlas** (y el Nuevo Estadio) |
| Datos en vivo sobre la escena (minuto, posesión, distancia) | Capa de datos sobre la escena (110 años, títulos, aforo, 2030) | Atlas / Infraestructura |
| Cambio de cámara (TV · arco · seguimiento) y **sonido** | Evaluar sonido ambiente de estadio, **apagado por defecto** y con botón visible | Atlas |

### 2.3 Palomino — palominoprod.com (capturas 04–05)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| **Solo video**, con sensación de movimiento constante | Héroes en video en todas las páginas | Todo el sitio |
| Hero con titular en 3 líneas escalonadas que se reacomoda con el scroll | Hero del **Inicio**: "AQUÍ / JUGAMOS / DE LOCAL" escalonado sobre video | Inicio |
| Cintilla de clientes limpia, en blanco | Cintilla de las 6 marcas en monocromo | Inicio y pie |
| Pie con la marca gigante **recortada con textura** (pasto y arcilla) | Pie con "PRODI" o "PS&EG" gigante, relleno de textura: pasto de cancha, arcilla de béisbol, green de golf | Pie de todo el sitio |
| Sección "Work" (portafolio en video) | Formato para **Nuestras marcas** | Inicio / Marcas |

### 2.4 Williams Grand Prix Technologies (captura 06)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Grotesca tipo Helvetica, limpia, para mensajes de negocio | **Tipografía secundaria** con aire Helvetica: el lazo con grupoprodi.com | Subtítulos, textos, datos, B2B (Alianzas) |
| Tono serio y técnico sobre video oscuro | Tono de las secciones de negocio (Alianzas, Infraestructura) | Alianzas, Infraestructura |

### 2.5 Ousmane Ballon d'Or — ousmaneballondor.fr (capturas 07–11) · **referencia principal**
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| **Pantalla de carga** con partículas doradas que forman una esfera y explotan | Carga de la página: partículas rojinegras que forman el escudo o un balón | **Atlas** (y versión simple para el Inicio) |
| Jersey 3D con **bandera ondeando detrás**, texto pintado al fondo | Jersey rojinegro del Atlas sobre bandera/tela ondeando (se parece a lo que ya tiene el Atlas) | **Atlas**, sección central |
| Tipografía extendida y extra-bold | Titular de impacto para las páginas de las marcas | Atlas y marcas |
| **Ruido / grano** sobre todo el fondo | Textura de grano global en el sitio | Todo el sitio |
| Fotos *sticky* que aparecen y luego llega el texto encima, en **contorno (stroke)** | Historia del Atlas: fotos de época fijas, años en contorno ("1916"), titular encima | Atlas, línea del tiempo |
| Del retrato salta al **video de partido** | Cierre de la historia con video del Atlas en cancha | Atlas |
| Navegación por etapas de la carrera arriba (Évreux · Rennais · Dortmund…) | Navegación por épocas del club (1916 · Campeones 1951 · … · 2030) | Atlas |

### 2.6 Infinity Socks — theinfinitysocks.com (capturas 12–17)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Producto **superpuesto** encima del titular gigante | Bola de golf / palo superpuesto al titular, como la pelota de Pericos pero con más calma | **Gira de Golf** |
| **Partículas flotando** en la luz | Partículas sutiles (polvo, pasto, luz) en fondos fijos | Golf, y en general |
| Degradados y sombras que funden la foto con el fondo + grano | Fotos que se pierden en negro con degradado y ruido | Todo el sitio |
| Transición de texto palabra por palabra con cambio de color | Titulares que se encienden por palabra con el scroll | Todo el sitio |
| Tarjetas en carrusel horizontal con scroll | Carrusel de torneos / sedes | Golf |
| Transición de bloques escalonados | Transición entre secciones | Por definir |
| Contador de secciones tipo marcador ("22 · THE TECH 03/07") | Indicador de avance tipo **marcador deportivo** | Todo el sitio (firma del grupo) |
| Tipografía mono para etiquetas | Etiquetas y datos en mono | Todo el sitio |

### 2.7 Gallery Play — gallery-play.be (capturas 18–19)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Titular en mayúscula sobre video de partido, abajo a la izquierda; texto corto + botón a la derecha | Composición base de los héroes en video | Inicio y marcas |
| Tarjetas por público con foto **desenfocada** y título encima ("For brands / athletes / clubs") | Tarjetas por público con desenfoque **ligero**: *Para marcas · Para gobiernos e inversionistas · Para aficionados* | Inicio (sección "¿Para quién?") y Alianzas |

### 2.8 NYNJ FIFA World Cup 26 — nynjfwc26.com (capturas 20–23)
| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Video **dentro de una máscara** con forma de logo y letras | Video recortado dentro de letras o escudos: "ATLAS", "PERICOS", el número 110 | Héroes de marca e Inicio |
| Cambio de color de fondo **muy suave** al pasar de sección, y el texto *sticky* que cambia de color | Fondo que cambia con transición lenta al entrar a cada marca: rojinegro → verde Pericos → verde golf… | Inicio (recorrido por las marcas) |
| Imagen que sube y atraviesa el titular | Foto que entra por debajo del titular y lo cruza | Todo el sitio |
| Formulario limpio sobre foto, con categoría de consulta | Contacto con selector de motivo: patrocinios · eventos · prensa · talento | Contacto |
| Mapa oscuro con sedes marcadas | Mapa de presencia: Guadalajara, Puebla, CDMX y sedes del golf | Inicio / Infraestructura |

### 2.9 Charles Leclerc — charlesleclerc.com (capturas 24–27) · revisado en vivo
**Técnica verificada en el sitio:**
- Animación con GSAP (ScrollTrigger, SplitText, Flip) y desplazamiento suave con Lenis.
- **No usa WebGL**: las tarjetas que vienen hacia ti son perspectiva CSS animada. Es un efecto ligero, bueno para celular.

**Identidad verificada:**
- Titulares en *Coign* (alta y condensada, bold); textos en *Manrope*.
- Fondo azul tinta `#000016` y texto `#F1F1F1`, con gris `#9797A5` y rojo Ferrari `#E4032E` como acento.
- Botón "+" azul claro, fijo en la esquina.

| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Titulares gigantes que **se desplazan de lado** sobre video al hacer scroll ("IT'S THE MIND THAT…") | Frases manifiesto que cruzan la pantalla sobre video | Inicio y marcas |
| Tipografía alta en **dos tonos** (blanco + gris) en el menú | Titulares y menú en dos tonos | Todo el sitio |
| Tarjetas por capítulo (Training · Preparation · Racing · Off-season) | Tarjetas de las marcas o de las épocas del Atlas | Inicio / Atlas |
| Fotos que **vienen hacia ti** en profundidad sobre un fondo de velocidad | Galería en profundidad: momentos de las 6 marcas | Inicio (sección marcas) |
| Menú a pantalla completa con tarjeta del próximo evento, última noticia y redes | Menú con tarjeta de **próximo partido/evento** y última noticia | Menú global |
| Navegación por "Chapters" | Capítulos en las páginas largas (Atlas) | Atlas |

### 2.10 Twice — twicemediahouse.com (capturas 28–32) · revisado en vivo · **referencia de tipografía y equilibrio**
**Técnica verificada en el sitio:**
- GSAP 3.12 (ScrollTrigger, SplitText, CustomEase, Draggable), Lenis y Barba para transiciones entre páginas.
- Flickity para carruseles y videos en Vimeo.

**Identidad verificada:**
- Titulares en ***Formula Condensed*** (pesos 600–700).
- Textos en ***Neue Haas Grotesk***, la grotesca de la que nació Helvetica: lazo directo con PRODI.
- Tamaño de titular: `clamp(5em, 7.5vw, 7.5em)`.

**Colores verificados:**
| Uso | Valor |
|---|---|
| Fondo verde-azul muy oscuro | `#001514` |
| Texto gris menta | `#C0CAC9` (al 80 % para texto corrido) |
| Gris oscuro | `#182B2A` |
| Claro | `#F1F1F1` |
| Acento amarillo, solo en el asterisco del botón y en las comillas de contorno | `#FFFF00` |

| Qué tiene | Qué tomamos | Dónde |
|---|---|---|
| Tono a tono (claro turquesa sobre turquesa oscuro): atractivo pero **neutro** | **Base neutra del sitio** para equilibrar los momentos muy visuales y que no quede "demasiado" | Todo el sitio |
| Titular alto y condensado, deportivo sin exagerar | **Tipografía de titulares preferida** por el usuario | Todo el sitio |
| Lista de servicios con etiquetas pequeñas al lado ("AGENCY", "SERVICES", "LOCATION") | Presentación de la división: *Plataforma · Marcas · Ciudades* | Inicio |
| Proyecto con foto que sube sobre el titular + etiqueta de cliente en marquesina | Cada marca: titular + foto/video + etiqueta con logo en marquesina | Inicio / Marcas |
| Contador "1/4" de trabajo seleccionado | Contador de marcas "01/06" | Inicio |
| Botón con asterisco en caja de color + etiqueta | Estilo de botón (con nuestro acento en lugar del amarillo) | Todo el sitio |
| Logos de clientes en gris, en marquesina | Cintilla de marcas en gris neutro | Inicio y pie |
| Comillas en contorno de color dentro del titular | Detalle para citas y testimonios | Alianzas |

## 3. Orden de prioridad de las marcas (decisión del usuario)

1. **Deporte:** Atlas FC → Pericos de Puebla → Gira de Golf Profesional Mexicana
2. **Entretenimiento y contenido:** Aztlán → Así Como Suena → FILIAZ

Este orden se aplica en el menú, en el Inicio, en la cintilla de marcas y en el nivel de producción de cada página.

## 4. Una experiencia firma por marca

| Marca | Experiencia firma | Referencias |
|---|---|---|
| **Atlas FC** | Carga con partículas → jersey sobre bandera → historia con fotos *sticky* y años en contorno → nube de puntos de la cancha y del Nuevo Estadio → video de partido · sonido opcional | Ousmane, The Last Tango |
| **Pericos** | Pelota 3D que vuela encima de los titulares gigantes · barridos de color | LoFli |
| **Gira de Golf** | Bola/palo superpuesto al titular · partículas · carrusel de sedes | Infinity Socks |
| **Aztlán** | Video de héroe + galería en movimiento (rueda de la fortuna, noche) | Palomino |
| **Así Como Suena** | Onda de audio animada, reproductor de episodios | Por definir |
| **FILIAZ** | Más luminosa, ilustrada, para público infantil | Por definir |
| **Inicio** | Hero escalonado en video · manifiesto que cruza la pantalla · recorrido por las marcas con cambio suave de color · galería en profundidad · tarjetas por público · mapa · pie con marca recortada | Palomino, Leclerc, NYNJ, Gallery Play, Twice |
| **Menú global** | Pantalla completa, tipografía en dos tonos, tarjeta de próximo evento | Leclerc |
| **Contacto** | Formulario sobre foto con motivo de consulta | NYNJ |

## 5. Sistema visual preliminar (sin manual de marca)

**Principio rector, por el equilibrio que pidió el usuario:** una **base neutra y sobria**, tono a tono como Twice, sobre la que **explotan** los momentos de cada marca: video, 3D, color y partículas. Lo neutro da descanso; lo visual da impacto. Así el sitio no termina siendo "demasiado".

**Tipografía (3 niveles):**
- **Titulares:** alta y condensada, deportiva sin exagerar. La preferida es *Formula Condensed* (la de Twice), de pago, de la fundidora Pangram Pangram.
  - Para el prototipo, una alternativa libre parecida: *Antonio* Bold u *Oswald* SemiBold/Bold.
  - Hay que decidir si se licencia la original para producción.
  - Se usa en **dos tonos** (claro + gris), como Leclerc.
  - En las páginas de marca se permite un titular de impacto más pesado (el estilo Ousmane) para Atlas.
- **Secundaria (el lazo con PRODI):** grotesca tipo Helvetica, como Williams y Twice. Se usa 'Helvetica Neue' del sistema, con *Inter* de respaldo: la misma familia de grupoprodi.com.
- **Datos y etiquetas:** mono, como Infinity. Opción: *JetBrains Mono* o *IBM Plex Mono*.

**Color:**
| Rol | Propuesta | Nota |
|---|---|---|
| Fondo base | verde-azul tinta muy oscuro (familia de `#001514` / `#0B1A1C`) | Neutro, tono a tono |
| Texto base | gris menta claro (familia de `#C0CAC9`) y blanco roto `#F1F1F1` | Dos tonos para titulares |
| Superficies | `#182B2A` aprox. | Tarjetas, menú |
| Acento del grupo | rojo `#F0384B` | Solo en botones y detalles, como el amarillo de Twice |
| Color por marca | rojinegro Atlas, verde Pericos, verde golf, colores de Aztlán, etc. | Solo dentro de su página o su tarjeta; el fondo hace la transición suave (NYNJ) |

**Textura y luz:** grano global, degradados a negro en todas las fotos, partículas sutiles y desenfoque ligero sobre fotos detrás de texto (Gallery Play).

## 6. Implicaciones técnicas (para decidir antes de construir)

- **Animación con scroll:** GSAP (ScrollTrigger, SplitText, Flip), hoy de uso libre, y desplazamiento suave con Lenis. Es exactamente la base que usan Leclerc y Twice. Para transiciones entre páginas, Barba (como Twice).
- **Profundidad sin WebGL:** las tarjetas que vienen hacia ti se hacen con perspectiva CSS, como Leclerc. Three.js queda solo para la pelota, el jersey y la nube de puntos.
- **3D (pelota, jersey, nube de puntos):** Three.js. La pelota y la bola de golf son sencillas de modelar. El jersey y la nube de puntos necesitan **modelo 3D o escaneo**. Alternativa más barata: **secuencias de imágenes o video** renderizado, que se ven igual y pesan menos.
- **Sonido:** siempre apagado al entrar, con un botón visible para activarlo. Así lo exigen los navegadores y evita molestar.
- **Rendimiento y accesibilidad:**
  - En celular, versiones ligeras: video corto en lugar de 3D pesado.
  - Respetar "reducir movimiento" del sistema operativo.
  - Videos H.264 < 6 MB con póster (regla heredada).
- **Estructura del proyecto:** pasar de HTML suelto a un proyecto con Vite (rápido, sin servidor), para organizar las 6 páginas de marca y los efectos compartidos.

## 7. Material que hay que conseguir (bloquea la calidad final)

Hoy el proyecto **no tiene ningún video**, solo fotos. Para el prototipo se usarán marcadores o material libre, pero para la versión real hacen falta:
- **Video:** partidos y afición del Atlas, juego de Pericos, torneo de golf, Aztlán de noche, grabación de Así Como Suena y FILIAZ.
- **3D:** jersey del Atlas, render o modelo del Nuevo Estadio, y si es posible un escaneo de la cancha.
- **Fotos de época** del Atlas para la línea del tiempo.
- **Logos en vector (SVG)** de las 6 marcas: hoy solo hay PNG.
- Audio ambiente de estadio, si se aprueba el sonido.

## 8. Pendiente

- Benchmark completo (10 referencias, 32 capturas).
- Siguiente paso: hoja de estilo visual navegable (tipografía, color, botones, grano, 2–3 efectos de muestra) para aprobar la dirección, y luego el prototipo completo.
- Decidir la licencia de *Formula Condensed* para producción.
