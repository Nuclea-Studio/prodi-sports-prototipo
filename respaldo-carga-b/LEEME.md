# Respaldo · Pantalla de carga B (3D, lenguaje de la entrada de Andor)

Guardada el 2 dic 2026 por pedido del usuario para usarla después; **no está en el sitio** (el sitio usa la carga A).

- `index.html`: demo independiente que funciona sola (marcado, estilos y botón para repetir). Ábrela en http://localhost:4180/respaldo-carga-b/
- `carga-b.js`: el módulo completo (Three.js 0.160 por importmap). Contiene:
  - balón (Atlas, rojo), pelota de béisbol con costuras (Pericos, verde), bola de golf con hoyuelos y tee (Gira, azul) y rueda de la fortuna (Aztlán, morado), modelados por código;
  - logo PRODI extruido desde el vector, en metal tornasol, que se asienta en un contorno fino;
  - iluminación en clave baja ("más oscura", 2 dic): barrido de color, contraluz, bloom contenido, grano y viñeta.
- Etiqueta git `respaldo-carga-b`: el último commit con la carga B dentro del sitio (`?carga=b`).

Para devolverla al sitio: copiar el bloque `.carga-b` de `index.html` antes de `<a class="salto">`, el bloque CSS "Pantalla de carga B" y el `<script type="module">`, y reactivar la clase `carga-b` con `?carga=b` en el script del `<head>`.
