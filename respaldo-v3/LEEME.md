# Respaldo — Dirección visual v3 (1 dic 2026)

Copia congelada del prototipo visual v3, antes de reiniciar el proyecto desde wireframe (2 dic 2026).
No se edita: sirve como **banco de piezas** para la etapa visual de la nueva versión.

- Etiqueta en git: `respaldo-v3-visual` (commit `a424168`). Para ver el estado exacto: `git show respaldo-v3-visual`.
- Verlo en local: `http://localhost:4180/respaldo-v3/` · `atlas.html` · `sistema.html`.
- Las imágenes siguen en `sitio/assets/` (rutas `../sitio/assets/...`, por eso la carpeta vive en la raíz).

## Piezas reutilizables

Líneas aproximadas al momento del respaldo.

### Partículas 3D (aprobadas por el usuario, 1 dic 2026)
| Pieza | Archivo | Dónde |
|---|---|---|
| Generador aleatorio con semilla (`mulberry`) | `index.html` | ~854 |
| Figuras procedurales: esfera, polvo, estadio, pelota de béisbol, bola de golf con tee, rueda de la fortuna, ecualizador, libro (`makeShapes`) | `index.html` | 855–976 |
| Nube de puntos con shader propio: morph entre figuras con retraso por punto, arco de explosión, mezcla aditiva; API `morph`, `color`, `alpha`, `place` (`initGL`) | `index.html` | 977–1058 |
| Colocación de la nube según escena (`glMode`) | `index.html` | 1059–1077 |
| Escudo del Atlas muestreado desde el PNG del logo (`crestShape`) | `atlas.html` | 469–485 |
| Escaneo en nube de puntos del nuevo estadio (`otherShapes`, `scanOn`) | `atlas.html` | 486–508, ~728 |

### Otros efectos
| Pieza | Archivo | Dónde |
|---|---|---|
| Bandera rojinegra en WebGL (onda, normales, luz especular) | `atlas.html` | `initGL`, 509–618 |
| Sonido de afición procedural con WebAudio, apagado por defecto (`makeCrowd`) | `atlas.html` | 619–651 |
| Confeti en canvas (`burst`, `stepConf`) | `atlas.html` | 706–727 |
| Texto que se ajusta al ancho (`fitWord`) | `index.html` | 1078–1087 |
| Mapa de puntos de México con pines y filtros (topojson + world-atlas) (`buildMap`, `setFilter`, `selectVenue`) | `index.html` | 1288–1358 |
| Panel lateral de ficha por marca (`openDrawer`, `closeDrawer`) | `index.html` | 1246–1287 |
| Acordeón de formatos (`openRow`) | `index.html` | ~1359 |
| Línea del tiempo horizontal con `containerAnimation` | `atlas.html` | ~690–699 |

### Librerías usadas (CDN, versión fija)
GSAP 3.13.0 (ScrollTrigger, SplitText) · Lenis 1.2.3 · Three.js 0.160.0 · topojson-client 3.1.0 · world-atlas 2.0.2.

## Notas para reutilizar
- Probar siempre en una pestaña al frente: en segundo plano el navegador pausa la animación y parece trabada.
- Las figuras y el shader no dependen del diseño: se pueden llevar a la nueva versión casi sin cambios.
