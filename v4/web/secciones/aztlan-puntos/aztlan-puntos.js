// PRODI Sports & Entertainment Group · v4 · Aztlán en puntos (prototipo de sección)
// El parque abstraído en una nube de puntos, con el lenguaje de la pantalla de
// carga (v4/web/js/carga.js): polvo que se arma, puntos suaves, mezcla aditiva.
// Aquí el polvo se asienta de poniente a oriente, como un escáner que recorre el
// parque, mientras la cámara baja desde lo alto. Seis atracciones se pueden
// elegir; la cámara viaja a cada una y sus puntos se encienden.
// Botón de play: recorrido en dron (pasadas bajas, la torre, a bordo de la montaña
// rusa, a través de la rueda). De cerca entran las estructuras finas de cada juego.
// Datos: aztlan-puntos.bin (herramientas/genera.py) = Int16 xyz + Uint8 (clase<<5 | id)
// + Uint8 (nivel<<6 | peso); aztlan-rutas.json = ejes de las vías para el recorrido.

import * as THREE from 'three';

const sec = document.querySelector('[data-az]');
if (sec) sec.classList.add('arranco');
if (sec) arranca().catch(err => { console.error(err); sec.classList.add('sin-gl', 'entra', 'listo'); });

const AZTLAN = 'https://aztlanferiadechapultepec.com.mx/juego-atraccion/';
const ATR = [
  { id: 1, nombre: 'Rueda Aztlán 360', tipo: 'Familiar', dato: '85 m', url: 'rueda-aztlan-360/',
    texto: '85 metros de altura y 40 cabinas. Una vuelta completa sobre la Ciudad de México.',
    ancla: [1.82, 2.99, 3.24], vista: { t: [1.82, 1.5, 3.1], az: 16, el: 9, d: 10.5 } },
  { id: 2, nombre: 'Serpentikah', tipo: 'Extremo', dato: '540 m', url: 'serpentikah/',
    texto: 'Montaña rusa suspendida, con 540 metros de recorrido entre los árboles.',
    ancla: [-1.695, 1.197, -2.27], vista: { t: [-1.9, .55, -2.05], az: -24, el: 30, d: 9.4 } },
  { id: 3, nombre: 'Don Goyo', tipo: 'Extremo', dato: '50 m', url: 'don-goyo/',
    texto: 'Caída libre de 50 metros. La torre sale de un volcán: Don Goyo es el nombre con el que se conoce al Popocatépetl.',
    ancla: [-3.14, 2.15, -.783], vista: { t: [-3.14, 1.1, -.78], az: 28, el: 12, d: 8.6 } },
  { id: 4, nombre: 'Malacatonche', tipo: 'Extremo', dato: 'Péndulo', url: 'malacatonche/',
    texto: 'Gira sobre su propio eje mientras oscila como un péndulo.',
    ancla: [.59, 1.263, -3.308], vista: { t: [.6, .6, -3.3], az: -32, el: 22, d: 6.4 } },
  { id: 5, nombre: 'Carrusel de Chapultepec', tipo: 'Familiar', dato: '2 pisos', url: 'carrusel-de-chapultepec/',
    texto: 'Carrusel de dos pisos con montables en movimiento.',
    ancla: [-2.67, .62, 2.565], vista: { t: [-2.67, .3, 2.56], az: 18, el: 24, d: 4.8 } },
  { id: 6, nombre: 'Laka Laka', tipo: 'Familiar', dato: 'Góndolas', url: 'laka-laka/',
    texto: 'Montaña rusa con góndolas giratorias, de velocidad moderada.',
    ancla: [-7.63, .55, 1.35], vista: { t: [-7.3, .2, 1.2], az: 34, el: 32, d: 6.8 } },
];
// puntos que deben caber en la vista general (puntas del triángulo, rueda, torre)
const MARCO = [[-8.7, 0, 2.4], [8.6, 0, 2.2], [.9, .3, -5.7], [-2.7, 0, 3.9], [1.8, 0, 3.9], [1.82, 2.95, 3.24], [-3.14, 2.15, -.78], [6.2, .8, 0]];

async function arranca() {
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lienzo = sec.querySelector('.az-lienzo');
  const capaMarcas = sec.querySelector('.az-marcas');
  const lista = sec.querySelector('.az-indice ol');
  const ficha = sec.querySelector('.az-ficha');
  const cuenta = sec.querySelector('.az-cuenta');
  const esMovil = () => sec.clientWidth < 768;

  /* ---------- datos ---------- */
  const [buf, rutas] = await Promise.all([
    fetch(new URL('aztlan-puntos.bin?v=2', import.meta.url)).then(r => { if (!r.ok) throw new Error('No se pudo leer aztlan-puntos.bin'); return r.arrayBuffer(); }),
    fetch(new URL('aztlan-rutas.json?v=2', import.meta.url)).then(r => (r.ok ? r.json() : null)).catch(() => null)
  ]);
  const N = buf.byteLength / 8;
  const q = new Int16Array(buf, 0, N * 3), m8 = new Uint8Array(buf, N * 6, N), x8 = new Uint8Array(buf, N * 7, N);
  const pos = new Float32Array(N * 3), meta = new Float32Array(N), nivel = new Float32Array(N), desde = new Float32Array(N * 3), azar = new Float32Array(N);
  for (let i = 0; i < N * 3; i++) pos[i] = q[i] / 2000;
  let nFino = 0; while (nFino < N && (x8[nFino] >> 6) === 2) nFino++;   // el nivel fino va primero
  let s = 1916;
  const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let i = 0; i < N; i++) {
    meta[i] = m8[i]; nivel[i] = x8[i]; azar[i] = rnd();
    // polvo: suspendido sobre el parque, como en la carga
    desde[i * 3] = (rnd() - .5) * 30; desde[i * 3 + 1] = 1.5 + rnd() * 9; desde[i * 3 + 2] = (rnd() - .5) * 22 - 1.5;
  }
  cuenta.textContent = `${N.toLocaleString('es-MX')} puntos`;

  /* ---------- escena ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 200);
  // dos geometrías sobre los mismos datos: el nivel fino y el resto (en móvil se dibuja una parte de cada uno)
  const atrib = {
    position: new THREE.BufferAttribute(pos, 3), aFrom: new THREE.BufferAttribute(desde, 3), aRand: new THREE.BufferAttribute(azar, 1),
    aMeta: new THREE.BufferAttribute(meta, 1), aNivel: new THREE.BufferAttribute(nivel, 1)
  };
  const geoF = new THREE.BufferGeometry(), geoB = new THREE.BufferGeometry();
  for (const g of [geoF, geoB]) for (const k in atrib) g.setAttribute(k, atrib[k]);
  const U = {
    uT: { value: reducir ? 1 : 0 }, uTime: { value: 0 }, uSize: { value: 2.1 }, uPR: { value: 1 }, uAlpha: { value: 1 },
    uFocus: { value: 0 }, uFocusMix: { value: 0 }, uHover: { value: 0 }, uHoverMix: { value: 0 }, uLod: { value: 1 }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aFrom; attribute float aRand; attribute float aMeta; attribute float aNivel;
      uniform float uT; uniform float uTime; uniform float uSize; uniform float uPR; uniform float uAlpha;
      uniform float uFocus; uniform float uFocusMix; uniform float uHover; uniform float uHoverMix; uniform float uLod;
      varying vec3 vCol; varying float vA; varying float vS;
      void main(){
        float cls = floor(aMeta / 32.0 + 0.001);
        float id = aMeta - cls * 32.0;
        /* ensamble: el polvo se asienta de poniente a oriente, como un escáner;
           el bosque de alrededor llega al final */
        float sx = clamp((position.x + 9.5) / 19.0, 0.0, 1.0);
        float dly = sx * 0.62 + aRand * 0.2 + step(5.5, cls) * step(cls, 6.5) * 0.12;
        float t = clamp((uT * 1.3 - dly) / 0.42, 0.0, 1.0);
        t = t * t * (3.0 - 2.0 * t);
        vec3 p = mix(aFrom, position, t);
        float vuelo = sin(t * 3.14159265);
        p.y += vuelo * (0.2 + aRand * 0.8);
        p += 0.0035 * vec3(sin(uTime * 0.9 + aRand * 40.0), cos(uTime * 0.8 + aRand * 31.0), sin(uTime * 0.7 + aRand * 23.0));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float z = -mv.z;
        gl_Position = projectionMatrix * mv;

        /* niveles de detalle: de lejos los trazos sueltos (1), de cerca la estructura completa (2) */
        float nv = floor(aNivel / 64.0 + 0.001);
        float peso = (aNivel - nv * 64.0) / 63.0;
        float fino = 1.0 - smoothstep(10.0 * uLod, 17.0 * uLod, z);
        float vis = nv < 0.5 ? 1.0 : (nv < 1.5 ? 1.0 - fino : fino);
        vis *= smoothstep(0.05, 0.3, z);
        if (vis < 0.004) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); gl_PointSize = 0.0; vCol = vec3(0.0); vA = 0.0; vS = 1.0; return; }
        float esFino = step(1.5, nv);

        /* clases: suelo, pasto, árbol, edificio, juego, trazo, bosque, borde */
        float a = 0.34; float s = 0.9; vec3 c = vec3(0.86, 0.84, 0.93);
        if (cls > 0.5 && cls < 1.5) { a = 0.27; c = vec3(0.78, 0.85, 0.83); }
        else if (cls > 1.5 && cls < 2.5) { a = 0.36; s = 1.0; c = vec3(0.79, 0.87, 0.85); }
        else if (cls > 2.5 && cls < 3.5) { a = 0.5; s = 1.0; c = vec3(0.9, 0.88, 0.99); }
        else if (cls > 3.5 && cls < 4.5) { a = 0.62; s = 1.05; c = vec3(0.76, 0.6, 1.0); }
        else if (cls > 4.5 && cls < 5.5) { a = 0.95; s = 1.15; c = vec3(0.96, 0.9, 1.0); }
        else if (cls > 5.5 && cls < 6.5) { a = 0.24; s = 1.0; c = vec3(0.62, 0.68, 0.7); }
        else if (cls > 6.5) { a = 0.6; s = 1.0; c = vec3(0.86, 0.8, 1.0); }

        float hay = step(0.5, id);
        float esF = hay * (1.0 - step(0.5, abs(id - uFocus)));
        float esH = hay * (1.0 - step(0.5, abs(id - uHover)));
        float luz = max(esF * uFocusMix, esH * uHoverMix);
        float apaga = mix(1.0, 0.3, uFocusMix * (1.0 - esF));
        c = mix(c, vec3(1.0, 0.94, 1.0), luz * 0.75);
        float niebla = 1.0 - smoothstep(16.0, 46.0, z) * 0.62;
        /* puntos finos a cualquier distancia, como un levantamiento: de cerca crecen poco */
        float crece = mix(clamp(pow(18.0 / max(z, 0.2), 0.6), 0.55, 1.9), clamp(pow(12.0 / max(z, 0.2), 0.5), 0.7, 2.2), esFino);
        float tam = uSize * uPR * s * mix(1.0, 0.85, esFino) * (0.7 + aRand * 0.6) * (1.0 + luz * 0.25) * crece;
        gl_PointSize = min(tam, 7.0 * uPR);
        vS = gl_PointSize / uPR;
        vCol = c;
        vA = uAlpha * a * apaga * niebla * vis * mix(1.0, peso * 0.72, esFino) * (1.0 + luz * 0.7 + vuelo * 1.1) * (0.55 + 0.45 * fract(aRand * 13.7));
      }`,
    fragmentShader: `
      varying vec3 vCol; varying float vA; varying float vS;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.5 * clamp((vS - 1.5) / 7.0, 0.0, 0.75), d);
        gl_FragColor = vec4(vCol, a * vA);
      }`
  });
  for (const g of [geoF, geoB]) { const nube = new THREE.Points(g, mat); nube.frustumCulled = false; scene.add(nube); }

  /* ---------- cámara: órbita con peso ---------- */
  const rad = THREE.MathUtils.degToRad;
  const cam = { t: new THREE.Vector3(0, .4, -.6), az: 0, el: 33, d: 22 };   // actual
  const meta_ = { t: new THREE.Vector3(0, .4, -.6), az: 0, el: 33, d: 22 }; // a dónde va
  let general = { t: new THREE.Vector3(), az: 0, el: 33, d: 22 };
  let amort = 1.8;
  const des = { x: 0, y: 0 }, desMeta = { x: 0, y: 0 };
  const coloca = (c, o = camera) => {
    const ce = Math.cos(rad(c.el));
    o.position.set(c.t.x + c.d * Math.sin(rad(c.az)) * ce, c.t.y + c.d * Math.sin(rad(c.el)), c.t.z + c.d * Math.cos(rad(c.az)) * ce);
    o.lookAt(c.t);
  };
  // encuadre: distancia y centro para que el parque quepa en el rectángulo libre de la pantalla
  const tmp = new THREE.PerspectiveCamera(30, 1, .1, 200), v3 = new THREE.Vector3();
  const caja = c => {
    coloca(c, tmp); tmp.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const p of MARCO) { v3.set(p[0], p[1], p[2]).project(tmp); x0 = Math.min(x0, v3.x); x1 = Math.max(x1, v3.x); y0 = Math.min(y0, v3.y); y1 = Math.max(y1, v3.y); }
    return { w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  };
  const encuadra = () => {
    const movil = esMovil();
    const az = 0, el = movil ? 52 : 32;
    // rectángulo libre en coordenadas de pantalla (-1..1): deja aire al texto
    // en móvil las puntas del triángulo pueden salir del cuadro: el parque gana tamaño
    const R = movil ? { x0: -1.3, x1: 1.3, y0: -.64, y1: .3 } : { x0: -.95, x1: .95, y0: -.66, y1: .34 };
    const c = { t: new THREE.Vector3(0, .4, -.6), az, el, d: 22 };
    tmp.aspect = camera.aspect; tmp.updateProjectionMatrix();
    for (let it = 0; it < 5; it++) {
      let lo = 3, hi = 160;
      for (let k = 0; k < 24; k++) { c.d = (lo + hi) / 2; const b = caja(c); if (b.w <= R.x1 - R.x0 && b.h <= R.y1 - R.y0) hi = c.d; else lo = c.d; }
      c.d = hi;
      const b = caja(c), hh = c.d * Math.tan(rad(15)), hw = hh * camera.aspect;
      const right = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 1);
      c.t.addScaledVector(right, (b.cx - (R.x0 + R.x1) / 2) * hw).addScaledVector(up, (b.cy - (R.y0 + R.y1) / 2) * hh);
    }
    return c;
  };
  const copia = (a, b) => { a.t.copy(b.t); a.az = b.az; a.el = b.el; a.d = b.d; };

  /* ---------- tamaño ---------- */
  const DPR = () => Math.min(window.devicePixelRatio || 1, esMovil() ? 1.5 : 2);
  const ajusta = () => {
    const w = sec.clientWidth, h = sec.clientHeight;
    renderer.setPixelRatio(DPR()); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    U.uPR.value = DPR(); U.uSize.value = esMovil() ? 2.3 : 2.1;
    const m = esMovil();
    geoF.setDrawRange(0, Math.floor(nFino * (m ? .7 : 1)));
    geoB.setDrawRange(nFino, Math.floor((N - nFino) * (m ? .58 : 1)));
    U.uLod.value = m ? 1.3 : 1;
    general = encuadra();
    if (!foco) copia(meta_, general);
  };

  /* ---------- índice, marcadores y ficha ---------- */
  let foco = null;
  const n2 = i => String(i).padStart(2, '0');
  const items = [], marcas = [];
  ATR.forEach((a, i) => {
    a.v = new THREE.Vector3(...a.ancla);
    const li = document.createElement('li'); li.style.setProperty('--i', i);
    li.innerHTML = `<button type="button" class="az-item" data-id="${a.id}"><span class="n">${n2(a.id)}</span><span class="nom">${a.nombre}</span><span class="dato">${a.dato}</span></button>`;
    lista.append(li); const b = li.firstChild; items.push(b);
    const mk = document.createElement('button');
    mk.type = 'button'; mk.className = 'az-marca'; mk.tabIndex = -1; mk.dataset.id = a.id;
    mk.innerHTML = `<span class="et"><span class="n">${n2(a.id)}</span><span class="nom">${a.nombre}</span></span><span class="tri"></span><span class="tallo"></span>`;
    capaMarcas.append(mk); marcas.push(mk);
    for (const el of [b, mk]) {
      el.addEventListener('click', () => elige(a));
      el.addEventListener('pointerenter', () => resalta(a.id, true));
      el.addEventListener('pointerleave', () => resalta(a.id, false));
      el.addEventListener('focus', () => resalta(a.id, true));
      el.addEventListener('blur', () => resalta(a.id, false));
    }
  });
  const tweens = [];
  const tween = (obj, key, val, dur, ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2) =>
    new Promise(res => { for (let k = tweens.length - 1; k >= 0; k--) if (tweens[k].obj === obj && tweens[k].key === key) tweens.splice(k, 1);
      tweens.push({ obj, key, a: obj[key], b: val, t0: performance.now(), dur: Math.max(1, dur * 1000), ease, res }); });
  function resalta(id, on) {
    marcas.forEach(m => m.classList.toggle('hover', on && +m.dataset.id === id));
    if (on) { U.uHover.value = id; tween(U.uHoverMix, 'value', 1, .35); }
    else if (U.uHover.value === id) tween(U.uHoverMix, 'value', 0, .5);
  }
  let fichaT = 0;
  function pintaFicha(a) {
    clearTimeout(fichaT);
    ficha.classList.remove('vis');
    fichaT = setTimeout(() => {
      if (!a) { ficha.hidden = true; return; }
      ficha.querySelector('.az-ficha-n').textContent = n2(a.id);
      ficha.querySelector('.az-ficha-tipo').textContent = a.tipo;
      ficha.querySelector('.az-ficha-nombre').textContent = a.nombre;
      ficha.querySelector('.az-ficha-texto').textContent = a.texto;
      ficha.querySelector('.az-ficha-liga').href = AZTLAN + a.url;
      ficha.hidden = false; requestAnimationFrame(() => ficha.classList.add('vis'));
    }, ficha.hidden ? 0 : 260);
  }
  function elige(a) {
    foco = a; quieto = 0;
    const v = a.vista;
    meta_.t.set(...v.t); meta_.az = v.az; meta_.el = v.el; meta_.d = esMovil() ? v.d * 1.35 : v.d;
    amort = reducir ? 30 : 1.5;
    U.uFocus.value = a.id; tween(U.uFocusMix, 'value', 1, reducir ? 0 : .9);
    desMeta.x = esMovil() ? 0 : .2; desMeta.y = esMovil() ? .22 : .04;
    items.forEach(b => b.setAttribute('aria-current', String(+b.dataset.id === a.id)));
    marcas.forEach(m => m.classList.toggle('activa', +m.dataset.id === a.id));
    sec.classList.add('enfoque'); pintaFicha(a);
    if (esMovil()) items[a.id - 1].scrollIntoView({ inline: 'center', block: 'nearest', behavior: reducir ? 'auto' : 'smooth' });
  }
  function vuelve() {
    if (!foco) return;
    foco = null; quieto = 0; copia(meta_, general); amort = reducir ? 30 : 1.4; desMeta.x = desMeta.y = 0;
    tween(U.uFocusMix, 'value', 0, reducir ? 0 : .8);
    items.forEach(b => b.removeAttribute('aria-current'));
    marcas.forEach(m => m.classList.remove('activa'));
    sec.classList.remove('enfoque'); pintaFicha(null);
  }
  const paso = d => { const i = foco ? (ATR.indexOf(foco) + d + ATR.length) % ATR.length : 0; elige(ATR[i]); };
  sec.querySelector('[data-az-general]').addEventListener('click', vuelve);
  sec.querySelector('[data-az-ant]').addEventListener('click', () => paso(-1));
  sec.querySelector('[data-az-sig]').addEventListener('click', () => paso(1));
  sec.addEventListener('keydown', e => {
    if (e.key === 'Escape') vuelve();
    else if (foco && e.key === 'ArrowRight') paso(1);
    else if (foco && e.key === 'ArrowLeft') paso(-1);
  });

  /* ---------- arrastrar para girar ---------- */
  let arr = null, quieto = 0;
  lienzo.addEventListener('pointerdown', e => {
    arr = { x: e.clientX, y: e.clientY, id: e.pointerId, tipo: e.pointerType, movio: false };
    lienzo.setPointerCapture(e.pointerId); lienzo.classList.add('arrastra');
  });
  lienzo.addEventListener('pointermove', e => {
    if (!arr || e.pointerId !== arr.id) return;
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y; arr.x = e.clientX; arr.y = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 1) arr.movio = true;
    meta_.az = THREE.MathUtils.clamp(meta_.az - dx * .22, -80, 80);
    if (arr.tipo !== 'touch') meta_.el = THREE.MathUtils.clamp(meta_.el + dy * .16, 6, 74);
    amort = 7; quieto = 0;
  });
  const suelta = e => { if (!arr || e.pointerId !== arr.id) return; arr = null; lienzo.classList.remove('arrastra'); amort = 3; };
  lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);

  /* ---------- entrada ---------- */
  let entrando = false;
  async function entra() {
    if (entrando) return; entrando = true;
    sec.classList.remove('listo'); vuelve();
    sec.classList.add('entra');
    if (reducir) { U.uT.value = 1; copia(cam, general); copia(meta_, general); sec.classList.add('listo'); entrando = false; return; }
    // la cámara baja desde lo alto mientras el polvo se asienta
    copia(cam, general); cam.az = general.az - 26; cam.el = 64; cam.d = general.d * 1.65;
    copia(meta_, general); amort = .55;
    U.uT.value = 0; U.uAlpha.value = 0;
    tween(U.uAlpha, 'value', 1, 1.2);
    setTimeout(() => sec.classList.add('listo'), 3900);
    await tween(U.uT, 'value', 1, 5.4, x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    amort = 1.8; entrando = false;
  }
  sec.querySelector('[data-az-repetir]').addEventListener('click', () => { entrando = false; entra(); });

  /* ---------- recorrido en dron ---------- */
  // Guion de cámara por claves: segundos desde la anterior, posición, a dónde mira, lente (fov).
  // Entre claves, curvas de Hermite con velocidad continua; el alabeo sale de la curvatura del
  // vuelo: la cámara se inclina hacia dentro de cada giro, como un dron de carreras.
  const hud = sec.querySelector('[data-az-vuelo]');
  const rotulo = hud.querySelector('.az-vuelo-rotulo');
  const hecho = hud.querySelector('.az-vuelo-barra .hecho');
  const marcasT = hud.querySelector('.az-vuelo-barra .marcas');
  const reloj = hud.querySelector('.az-vuelo-tiempo');
  const btnPausa = hud.querySelector('[data-az-pausa]');
  const V3 = (a) => new THREE.Vector3(...a);
  let vuelo = null, rotT = 0;

  function guion(p0, l0, cierre) {
    const K = [{ t: 0, p: p0.clone(), l: l0.clone(), f: 30 }];
    const k = (dt, p, l, f, extra = {}) => K.push({ t: K[K.length - 1].t + dt, p: V3(p), l: V3(l), f, ...extra });
    // despegue: picada desde la vista general hacia el poniente
    k(5.5, [-2.6, 3.4, 8.4], [-6.4, .3, 1.9], 36);
    // Laka Laka: a ras de la vía, vuelta cerrada en la punta del parque
    k(3.0, [-5.3, .85, 3.9], [-7.6, .25, 1.4], 42, { id: 6 });
    k(2.1, [-6.9, .52, 2.35], [-8.5, .3, 1.2], 44);
    k(2.0, [-8.55, .6, 1.25], [-6.2, .3, .3], 44);
    k(2.0, [-7.4, .62, .15], [-5.2, .4, 1.3], 42);
    k(2.2, [-4.9, .58, 1.05], [-2.67, .3, 2.56], 40, { fin: true });
    // carrusel: media vuelta a la altura del segundo piso
    k(1.6, [-3.67, .38, 2.31], [-2.67, .34, 2.56], 40, { id: 5 });
    k(1.6, [-2.77, .62, 3.56], [-2.67, .3, 2.56], 40);
    k(1.6, [-1.85, 1.1, 2.9], [-2.67, .2, 2.4], 40);
    // Don Goyo: sube pegado a la torre, se asoma y cae con ella
    k(2.2, [-2.6, .8, .2], [-3.14, 1.0, -.78], 40, { id: 3 });
    k(2.2, [-2.35, 1.4, -.1], [-3.14, 1.7, -.78], 42);
    k(2.0, [-2.45, 2.35, -.2], [-3.14, 2.05, -.78], 42);
    k(1.0, [-2.55, 2.55, -.35], [-3.25, 1.4, -1.1], 44);
    k(2.2, [-2.5, 1.0, -.3], [-3.4, .6, -1.3], 50);
    k(1.6, [-3.65, .66, -.1], [-3.8, .45, -1.4], 46, { id: 2 });
    k(1.2, [-3.95, .52, -.95], [-3.7, .42, -1.7], 46);
    // a bordo de Serpentikah: colgado bajo la vía, donde van los pasajeros
    const via = rutas && rutas.rutas && rutas.rutas.serpentikah;
    if (via) {
      const n = via.length;
      const cerca = (x, z) => via.reduce((b, p, i) => ((p[0] - x) ** 2 + (p[2] - z) ** 2 < (via[b][0] - x) ** 2 + (via[b][2] - z) ** 2 ? i : b), 0);
      const i0 = cerca(-3.86, -1.66), pasos = (cerca(-.45, -1.4) - i0 + n) % n, vel = .9;
      for (let j = 0; j <= pasos; j += 3) {
        const a = via[(i0 + j) % n], b = via[(i0 + j + 8) % n];
        k(j ? 3 * .05 / vel : 1.1, [a[0], a[1] - .06, a[2]], [b[0], b[1] - .05, b[2]], 54);
      }
    }
    // Malacatonche: media vuelta baja alrededor del pórtico
    k(1.8, [-.31, .7, -2.71], [.59, .6, -3.31], 44, { id: 4 });
    k(1.6, [-.16, .5, -3.96], [.59, .65, -3.31], 44);
    k(1.6, [.89, .7, -4.31], [.89, .6, -3.31], 44);
    // sobre el techo del foro, de bajada hacia la rueda
    k(2.0, [2.2, 1.5, -3.6], [2.6, 1.0, -1.6], 42, { fin: true });
    k(2.0, [3.0, 1.35, -1.2], [2.0, 1.1, 2.4], 42);
    // la rueda: a través de ella, bajo el cubo, y un giro para verla completa
    k(2.4, [2.4, 1.1, .6], [1.82, 1.05, 3.24], 44, { id: 1 });
    k(1.6, [1.82, 1.05, 2.3], [1.82, 1.08, 3.8], 48);
    k(1.1, [1.85, 1.1, 3.45], [2.45, 1.45, 3.3], 54);
    k(1.2, [2.9, 1.3, 4.3], [1.82, 1.5, 3.24], 46);
    k(2.6, [.6, 2.4, 7.0], [1.82, 1.6, 3.24], 40);
    // de regreso a la vista general
    k(6.0, cierre.p.toArray(), cierre.l.toArray(), 30, { fin: true });
    return K;
  }

  function muestrea(K, hz = 30) {
    const T = K[K.length - 1].t, n = Math.ceil(T * hz) + 1;
    const get = [c => c.p, c => c.l, c => new THREE.Vector3(c.f, 0, 0)];
    // tangentes de Catmull-Rom no uniformes; cero en los extremos (arranca y llega quieto)
    const tan = g => K.map((c, i) => {
      if (i === 0 || i === K.length - 1) return new THREE.Vector3();
      const h0 = c.t - K[i - 1].t, h1 = K[i + 1].t - c.t;
      const d0 = g(c).clone().sub(g(K[i - 1])).divideScalar(h0), d1 = g(K[i + 1]).clone().sub(g(c)).divideScalar(h1);
      return d0.multiplyScalar(h1).add(d1.multiplyScalar(h0)).divideScalar(h0 + h1);
    });
    const M = get.map(tan);
    const out = [new Float32Array(n * 3), new Float32Array(n * 3), new Float32Array(n * 3)];
    const v = new THREE.Vector3();
    let s = 0;
    for (let j = 0; j < n; j++) {
      const t = Math.min(T, j / hz);
      while (s < K.length - 2 && t > K[s + 1].t) s++;
      const h = K[s + 1].t - K[s].t, u = (t - K[s].t) / h, u2 = u * u, u3 = u2 * u;
      const a = 2 * u3 - 3 * u2 + 1, b = (u3 - 2 * u2 + u) * h, c = -2 * u3 + 3 * u2, d = (u3 - u2) * h;
      get.forEach((g, m) => {
        v.copy(g(K[s])).multiplyScalar(a).addScaledVector(M[m][s], b).addScaledVector(g(K[s + 1]), c).addScaledVector(M[m][s + 1], d);
        out[m][j * 3] = v.x; out[m][j * 3 + 1] = v.y; out[m][j * 3 + 2] = v.z;
      });
    }
    const [P, L, F3] = out, F = new Float32Array(n), R = new Float32Array(n);
    for (let j = 0; j < n; j++) F[j] = F3[j * 3];
    // alabeo: aceleración lateral / velocidad horizontal, suavizado
    for (let j = 1; j < n - 1; j++) {
      const i = j * 3;
      const vx = (P[i + 3] - P[i - 3]) * hz / 2, vz = (P[i + 5] - P[i - 1]) * hz / 2;
      const ax = (P[i + 3] - 2 * P[i] + P[i - 3]) * hz * hz, az_ = (P[i + 5] - 2 * P[i + 2] + P[i - 1]) * hz * hz;
      const lat = (vz * ax - vx * az_) / Math.max(Math.hypot(vx, vz), .3);
      R[j] = THREE.MathUtils.clamp(Math.atan(lat / 4), -.42, .42);
    }
    for (let pase = 0; pase < 3; pase++) {
      const r = R.slice();
      for (let j = 0; j < n; j++) { let sum = 0, c = 0; for (let o = -6; o <= 6; o++) { const q = j + o; if (q >= 0 && q < n) { sum += r[q]; c++; } } R[j] = sum / c; }
    }
    // rótulos: de la clave con atracción hasta la siguiente con otra atracción o con fin
    const rot = [];
    K.forEach((c, i) => {
      if (!c.id) return;
      let e = K.length - 1; for (let q = i + 1; q < K.length; q++) if (K[q].id || K[q].fin) { e = q; break; }
      rot.push({ id: c.id, t0: Math.max(0, c.t - .8), t1: K[e].t - .4 });
    });
    return { T, n, hz, P, L, F, R, rot };
  }

  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  function pintaRotulo(id) {
    if (!vuelo || id === vuelo.rotId) return;
    vuelo.rotId = id;
    clearTimeout(rotT); rotulo.classList.remove('vis');
    if (id) { U.uFocus.value = id; tween(U.uFocusMix, 'value', .55, .8); } else tween(U.uFocusMix, 'value', 0, .8);
    rotT = setTimeout(() => {
      if (!id) return;
      const a = ATR[id - 1];
      rotulo.querySelector('.n').textContent = n2(a.id);
      rotulo.querySelector('.nom').textContent = a.nombre;
      rotulo.querySelector('.dato').textContent = `${a.tipo} · ${a.dato}`;
      rotulo.classList.add('vis');
    }, 380);
  }
  function despega() {
    if (vuelo) return;
    // dentro de la página: si la sección no está completa en pantalla, se alinea al borde antes de despegar
    // (scrollTo y no scrollIntoView, que respetaría el scroll-padding de la barra fija)
    const borde = sec.getBoundingClientRect().top;
    if (Math.abs(borde) > 2) window.scrollTo({ top: window.scrollY + borde, behavior: reducir ? 'auto' : 'smooth' });
    vuelve();
    // si la entrada sigue en curso, se completa de golpe
    for (let k = tweens.length - 1; k >= 0; k--) if (tweens[k].obj === U.uT || tweens[k].obj === U.uAlpha) { const w = tweens[k]; w.obj[w.key] = w.b; tweens.splice(k, 1); w.res(); }
    U.uT.value = 1; U.uAlpha.value = 1; sec.classList.add('entra', 'listo');
    if (reducir) {
      // sin movimiento: las atracciones una por una, en el orden del recorrido
      vuelo = { pasos: [6, 5, 3, 2, 4, 1], T: 30, t: 0, pausa: false, rotId: -1, rot: [] };
      vuelo.rot = vuelo.pasos.map((id, i) => ({ id, t0: i * 5, t1: i * 5 + 4.8 }));
    } else {
      coloca(cam); camera.updateMatrixWorld();
      coloca(general, tmp);
      const S = muestrea(guion(camera.position.clone(), cam.t.clone(), { p: tmp.position.clone(), l: general.t.clone() }));
      vuelo = { ...S, t: 0, pausa: false, rotId: -1 };
    }
    meta_.foco = 0;
    marcasT.innerHTML = vuelo.rot.map(r => `<i style="left:${(r.t0 + .8) / vuelo.T * 100}%"></i>`).join('');
    btnPausa.textContent = 'Pausa'; btnPausa.setAttribute('aria-pressed', 'false');
    des.x = des.y = desMeta.x = desMeta.y = 0;
    if (esMovil()) U.uSize.value = 1.75;   // en el teléfono la lente es más abierta: puntos más finos
    sec.classList.add('vuelo'); hud.removeAttribute('aria-hidden');
    btnPausa.focus({ preventScroll: true });
  }
  function aterriza() {
    if (!vuelo) return;
    if (!vuelo.pasos) {
      // la órbita retoma desde donde quedó la cámara
      const p = camera.position, t0 = general.t, d = Math.max(.5, p.distanceTo(t0));
      cam.t.copy(t0); cam.d = d;
      cam.el = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp((p.y - t0.y) / d, -1, 1)));
      cam.az = THREE.MathUtils.radToDeg(Math.atan2(p.x - t0.x, p.z - t0.z));
      copia(meta_, general); amort = 1.1; quieto = 0;
    }
    vuelo = null; meta_.foco = 0; clearTimeout(rotT);
    U.uSize.value = esMovil() ? 2.3 : 2.1;
    rotulo.classList.remove('vis'); tween(U.uFocusMix, 'value', 0, .8);
    if (foco) vuelve(); else copia(meta_, general);
    sec.classList.remove('vuelo'); hud.setAttribute('aria-hidden', 'true');
    sec.querySelector('[data-az-play]').focus({ preventScroll: true });
  }
  const pausa = () => {
    if (!vuelo) return;
    vuelo.pausa = !vuelo.pausa;
    btnPausa.textContent = vuelo.pausa ? 'Seguir' : 'Pausa'; btnPausa.setAttribute('aria-pressed', String(vuelo.pausa));
  };
  sec.querySelector('[data-az-play]').addEventListener('click', despega);
  btnPausa.addEventListener('click', pausa);
  hud.querySelector('[data-az-salir]').addEventListener('click', aterriza);
  document.addEventListener('keydown', e => {
    if (!vuelo) return;
    if (e.key === 'Escape') { e.preventDefault(); aterriza(); }
    else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); pausa(); }
  });
  if (new URLSearchParams(location.search).has('depura')) window.azDepura = { vuela: despega, salta: t => { if (vuelo) vuelo.t = t; }, pausa };

  /* ---------- ciclo ---------- */
  let visible = false, vivo = false, last = performance.now(), primera = true;
  const proy = new THREE.Vector3();
  const ciclo = now => {
    if (!visible) { vivo = false; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (let k = tweens.length - 1; k >= 0; k--) {
      const w = tweens[k], p = Math.min(1, (now - w.t0) / w.dur);
      w.obj[w.key] = w.a + (w.b - w.a) * w.ease(p);
      if (p >= 1) { tweens.splice(k, 1); w.res(); }
    }
    U.uTime.value = now / 1000;
    const f = 1 - Math.exp(-dt * amort);
    const W_ = sec.clientWidth, H_ = sec.clientHeight;
    if (vuelo) {
      if (!vuelo.pausa) vuelo.t = Math.min(vuelo.T, vuelo.t + dt);
      const r = vuelo.rot.find(x => vuelo.t >= x.t0 && vuelo.t < x.t1);
      pintaRotulo(r ? r.id : 0);
      hecho.style.transform = `scaleX(${vuelo.t / vuelo.T})`;
      reloj.textContent = `${mmss(vuelo.t)} / ${mmss(vuelo.T)}`;
      if (vuelo.pasos && r && meta_.foco !== r.id) {
        const v = ATR[r.id - 1].vista; meta_.foco = r.id;
        meta_.t.set(...v.t); meta_.az = v.az; meta_.el = v.el; meta_.d = esMovil() ? v.d * 1.35 : v.d; amort = 30;
      }
    }
    if (vuelo && !vuelo.pasos) {
      // cámara de dron: muestra del guion + un temblor leve, como en el aire
      const x = vuelo.t * vuelo.hz, j = Math.min(Math.floor(x), vuelo.n - 2), u = x - j, i = j * 3;
      const ip = (A, o) => A[i + o] + (A[i + 3 + o] - A[i + o]) * u;
      const w = now / 1000, tiembla = .0045 * Math.min(1, vuelo.t / 2) * Math.min(1, (vuelo.T - vuelo.t) / 2);
      camera.position.set(ip(vuelo.P, 0) + Math.sin(w * 1.7) * tiembla, ip(vuelo.P, 1) + Math.sin(w * 2.3 + 1) * tiembla, ip(vuelo.P, 2) + Math.sin(w * 1.3 + 2) * tiembla);
      proy.set(ip(vuelo.L, 0), ip(vuelo.L, 1), ip(vuelo.L, 2));
      camera.lookAt(proy);
      camera.rotateZ(vuelo.R[j] + (vuelo.R[j + 1] - vuelo.R[j]) * u);
      const lente = vuelo.F[j] + (vuelo.F[j + 1] - vuelo.F[j]) * u;
      camera.fov = Math.min(80, lente * Math.min(1.6, Math.max(1, 1 / Math.sqrt(camera.aspect))));
      camera.setViewOffset(W_, H_, 0, 0, W_, H_);
      camera.updateMatrixWorld();
      if (vuelo.t >= vuelo.T) { copia(cam, general); aterriza(); }
    } else {
      // deriva lenta cuando nadie toca el parque
      quieto += dt;
      let az = meta_.az;
      if (!foco && !vuelo && !arr && !reducir && quieto > 5 && !entrando) az = meta_.az + Math.sin((quieto - 5) * .07) * 9;
      cam.t.lerp(meta_.t, f); cam.az += (az - cam.az) * f; cam.el += (meta_.el - cam.el) * f; cam.d += (meta_.d - cam.d) * f;
      des.x += (desMeta.x - des.x) * f; des.y += (desMeta.y - des.y) * f;
      camera.fov += (30 - camera.fov) * Math.min(1, f * 1.5);
      camera.setViewOffset(W_, H_, -des.x * W_ / 2, des.y * H_ / 2, W_, H_);
      coloca(cam); camera.updateMatrixWorld();
      if (vuelo && vuelo.t >= vuelo.T) aterriza();
    }
    renderer.render(scene, camera);
    // marcadores pegados a su juego
    const w = sec.clientWidth, h = sec.clientHeight;
    ATR.forEach((a, i) => {
      proy.copy(a.v).project(camera);
      const ok = proy.z < 1 && Math.abs(proy.x) < 1.05 && Math.abs(proy.y) < 1.05;
      const mk = marcas[i];
      mk.classList.toggle('vis', ok);
      if (ok) mk.style.transform = `translate3d(${(proy.x * .5 + .5) * w}px, ${(-proy.y * .5 + .5) * h}px, 0)`;
    });
    requestAnimationFrame(ciclo);
  };
  const enciende = () => { if (!vivo && visible) { vivo = true; last = performance.now(); requestAnimationFrame(ciclo); } };
  new IntersectionObserver(es => {
    for (const e of es) {
      visible = e.isIntersecting;
      if (visible && primera && e.intersectionRatio > .3) { primera = false; entra(); }
      enciende();
    }
  }, { threshold: [0, .3] }).observe(sec);
  addEventListener('resize', ajusta);
  ajusta(); copia(cam, general);
  if (reducir) U.uT.value = 1;
}
