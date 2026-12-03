# Prototipo — División Deporte y Entretenimiento (Grupo PRODI)

Proyecto **independiente** del sitio corporativo grupoprodi.com. Mismo grupo, proyectos separados por seguridad.

## Reglas de independencia (obligatorias)
- **Nunca** leer, editar, mover ni borrar nada en `~/Downloads/grupo-prodi-v1-2026-11-06` (sitio de Grupo PRODI). Si algo de ahí hace falta, pedirlo al usuario y **copiarlo** aquí; nunca enlaces simbólicos, rutas relativas hacia esa carpeta ni scripts que la lean.
- **Nunca** usar el repositorio `Nuclea-Studio/Grupo-PRODI` como remoto ni empujar a él. El repositorio propio de este proyecto es `Nuclea-Studio/prodi-sports-prototipo` (público, creado el 3 dic 2026 por decisión del usuario para colaborar en el diseño; remoto `origin`). Aun así, cada push se pregunta antes.
- **Nunca** usar el equipo/proyecto de Vercel de grupoprodi.com, su `vercel.json`, sus dominios ni su DNS.
- **Publicación (3 dic 2026, pedida por el usuario para presentar):** GitHub Pages del repositorio propio, desde la rama `v4/sitio-3-dic` (raíz): https://nuclea-studio.github.io/prodi-sports-prototipo/ (la raíz lleva a `v4/web/`). Las páginas llevan `noindex`. Cualquier otro destino (Vercel nuevo, dominio propio) se pregunta antes.
- **Nunca** reutilizar llaves, tokens ni listas de servicios del sitio PRODI (p. ej. Brevo de la sala de prensa). Cualquier integración aquí usa credenciales propias, y nunca se guardan en el repositorio.
- Publicar, hacer push, crear proyectos en servicios externos o tocar DNS: siempre preguntar antes y esperar un sí explícito.

## Vercel: salvaguardas
- Los identificadores de la cuenta, el equipo y el proyecto de producción de grupoprodi.com que no se tocan viven en `CLAUDE.local.md`, fuera del repositorio (que es público). Leerlo antes de cualquier acción con Vercel.
- Con el conector de Vercel solo se hacen lecturas mientras el usuario no defina dónde va el prototipo, y se pide un sí explícito antes de crear, publicar o subir cualquier cosa.

## Lo que se copió del sitio PRODI (diciembre 2026)
Solo imágenes, sin código ni configuración:
- `sitio/assets/fotos/` (y `fotos/m/` para móvil): Atlas FC, nuevo estadio Atlas, Pericos de Puebla, Aztlán.
- `sitio/assets/logos/`: Atlas FC, Pericos de Puebla, Parque Aztlán, Gira de Golf Profesional Mexicana, FILIAZ, Así Como Suena.
- `sitio/assets/historia/`: hitos 2017 (golf), 2018 (Pericos), 2020 (Aztlán), 2026 (Atlas).
- `sitio/assets/marca/prodi-logo.svg`: logo del grupo, para firma "un negocio de Grupo PRODI".
- `sitio/assets/marca/prodi-sports-entertainment.png`: logo de la división (entregado por el usuario el 2 dic, no viene del sitio PRODI). Rojo #F2002A.

## Identidad visual heredada (referencia)
- Tipografía: 'Helvetica Neue', Helvetica, Inter, Arial, sans-serif.
- Color de la plataforma Deporte y Entretenimiento en grupoprodi.com: `#F0384B` (en este sitio se usa el rojo del logo de la división, `#F2002A`). Gris de texto secundario: `#ADB3B5`.
- Otras plataformas (solo si se mencionan): Movilidad `#7CC6F2`, Energía `#FFB23F`, Destinos `#E2A673`.
- Cifra pública: 4.87 millones de asistentes al año en la infraestructura deportiva y de entretenimiento.

## Reglas técnicas heredadas
- Héroes con video: capa base inmediata con color + póster JPEG ligero (≤1600px, ~250 KB); `<video muted loop playsInline autoPlay preload="auto" poster>` con `src` directo; aparecer con opacidad solo cuando ya reproduce.
- Videos H.264 MP4 con faststart, ~1080p, idealmente < 6 MB. Fotos pesadas: JPEG comprimido, nunca PNG original.

## Proceso actual: v4 por etapas (desde 2 dic 2026)
El usuario pidió reiniciar desde cero y paso a paso: la v3 se adelantó a lo visual sin una base narrativa sólida.
1. **Narrativa y copy** → wireframe en grises con notas (`v4/wireframe/`, estrategia en `docs/v4-narrativa.md`). Pulida el 2 dic.
2. **Diseño base** → se define **junto con el usuario, punto por punto**. No proponer un sistema visual completo por cuenta propia.
   - **Punto 1 aprobado el 2 dic** (estructura, tipografía y color): hoja en `v4/diseno-base/`, tokens en `v4/diseno-base/base.css`, decisiones en `docs/v4-diseno-base.md` (§ Estado). Títulos en Helvetica Neue Regular 400 y texto como grupoprodi.com; negro neutro, rojo del logo #F2002A para PRODI y Atlas, un color por marca con escalas 100–950; negro 55 %, rojo 15 %, marcas 10 %, claros 20 %, con transiciones discretas por el lado oscuro; esqueleto con capítulos oscuros y un impacto por página.
   - **Estructura base del sitio** (2 dic, pedida por el usuario tras el punto 1): `v4/web/` con las tres páginas, el diseño aprobado aplicado y sin animaciones, para trabajar **pantalla a pantalla** eligiendo fotos, videos y animaciones. Estilos en `v4/web/css/sitio.css` (ya con los valores aprobados por defecto), notas de producción apagadas; titular del Inicio "Construir afición. Impulsar el juego." (portada con titular escalonado, bold animado y banda de marcas), detalle en `docs/v4-estructura-base.md`. ← etapa actual
3. Fotos y video.
4. Animaciones: simples y generales, y complejas (partículas del respaldo).
5. Pulido final.
- No adelantar una etapa: cada una se aprueba antes de pasar a la siguiente.
- Es una propuesta: no se valida nada con PRODI por ahora; se trabaja con lo que ya hay (grupoprodi.com y fuentes públicas) y se pule después. Sin marcas de "validar" en las páginas.
- Grupo PRODI y Mota-Engil México son el mismo grupo: lo atribuido a Mota-Engil México (p. ej. Aztlán) se cuenta como de PRODI.
- Sitio de **tres páginas**: Inicio (la división), Deporte y Entretenimiento, más una página de **Contacto** (`v4/web/contacto.html`, pedida el 3 dic para acortar el home). No hay páginas por marca.
- Ángulo de todo el texto: **el papel de PRODI** en cada marca (funda, incorpora, construye, opera), no lo que ya cuentan los sitios oficiales. Tono: el de grupoprodi.com con más pulso; "la emoción abre, PRODI explica".

## Respaldo de la carga B
- La pantalla de carga B (3D, lenguaje de la entrada de Andor) quedó guardada el 2 dic para usarla después, **fuera del sitio**: `respaldo-carga-b/` (demo independiente y LEEME) y etiqueta git `respaldo-carga-b`. El sitio usa la carga A. No editar ni borrar el respaldo.

## Respaldo v3 y elementos aprobados
- La v3 visual vive congelada en `respaldo-v3/` (etiqueta git `respaldo-v3-visual`), con catálogo de piezas en `respaldo-v3/LEEME.md`. No editarla ni borrarla.
- **Partículas 3D (Three.js)**, aprobadas por el usuario el 1 dic 2026: se llevarán a la v4 en la etapa de movimiento, sin simplificarlas:
  - `respaldo-v3/index.html`: esfera en la carga → polvo en el hero → figura por marca (estadio, pelota de béisbol, bola de golf, rueda de la fortuna, ecualizador, libro).
  - `respaldo-v3/atlas.html`: escudo armado con partículas y escaneo en nube de puntos del nuevo estadio.
- Al integrarlas, verificar en el navegador (pestaña al frente) que sigan funcionando.
