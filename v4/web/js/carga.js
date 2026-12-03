// PRODI Sports & Entertainment Group · v4 · Pantalla de carga, alternativa A
// Nube de puntos (retomada del respaldo v3, aprobada el 1 dic 2026) que se
// transforma en balón (Atlas), pelota de béisbol (Pericos), bola de golf con
// tee (Gira) y rueda de la fortuna (Aztlán), cambiando de color en cada una.
// Al final la figura explota hacia la cámara y deja ver la portada, como en
// ousmaneballondor.fr. Fondo negro; el logo de PRODI muy grande y muy tenue.
// Antes, una sala de espera: mientras la página precarga (Three.js, la firma sonora,
// el video de la portada y las fuentes) se ve el logo; al dar "Empezar" arrancan
// juntas la nube de puntos y la firma sonora (el navegador solo deja sonar audio
// tras un clic). Se ve al entrar directo o al recargar, no al navegar dentro del sitio
// (la regla vive en el <head> de index.html). ?carga=0 la desactiva y ?carga=1 la fuerza.
// Con "reducir movimiento" no se muestra.

const raiz = document.documentElement;
const capa = document.querySelector('[data-carga="a"]');

const fin = () => {
  document.querySelectorAll('[inert]').forEach(e => { e.inert = false; });
  raiz.classList.remove('cargando');
  if (capa) capa.remove();
  document.dispatchEvent(new Event('carga-fin'));
};

if (!raiz.classList.contains('cargando') || !capa) {
  if (capa) capa.remove();
} else {
  arranca().catch(() => fin());
}

/* ---------- Figuras (de respaldo-v3/index.html, makeShapes) ---------- */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function figuras(N) {
  const rnd = mulberry(1916), TAU = Math.PI * 2, S = {};
  const mk = () => ({ pos: new Float32Array(N * 3), hi: new Float32Array(N) });
  const put = (o, i, x, y, z, h = 0) => { o.pos[i * 3] = x; o.pos[i * 3 + 1] = y; o.pos[i * 3 + 2] = z; o.hi[i] = h; };
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const onSphere = () => { const u = rnd() * 2 - 1, t = rnd() * TAU, r = Math.sqrt(1 - u * u); return [r * Math.cos(t), u, r * Math.sin(t)]; };
  const segsFill = (o, start, count, segs, h, jit = .014) => {
    const L = segs.map(s => Math.hypot(s[3] - s[0], s[4] - s[1], s[5] - s[2])), T = L.reduce((a, b) => a + b, 0);
    for (let k = 0; k < count; k++) {
      let r = rnd() * T, j = 0; while (r > L[j] && j < L.length - 1) { r -= L[j]; j++; }
      const s = segs[j], t = rnd();
      put(o, start + k, s[0] + (s[3] - s[0]) * t + (rnd() - .5) * jit, s[1] + (s[4] - s[1]) * t + (rnd() - .5) * jit, s[2] + (s[5] - s[2]) * t + (rnd() - .5) * jit, h);
    }
  };
  const ring = (cx, cy, cz, rx, ry, n, plane) => {
    const s = [];
    for (let k = 0; k < n; k++) {
      const a = k / n * TAU, b = (k + 1) / n * TAU;
      if (plane === 'xz') s.push([cx + Math.cos(a) * rx, cy, cz + Math.sin(a) * ry, cx + Math.cos(b) * rx, cy, cz + Math.sin(b) * ry]);
      else s.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cz, cx + Math.cos(b) * rx, cy + Math.sin(b) * ry, cz]);
    }
    return s;
  };
  const rotX = (o, a) => { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < N; i++) { const y = o.pos[i * 3 + 1], z = o.pos[i * 3 + 2]; o.pos[i * 3 + 1] = y * c - z * s; o.pos[i * 3 + 2] = y * s + z * c; } };
  const shuffle = o => { for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); for (let k = 0; k < 3; k++) { const t = o.pos[i * 3 + k]; o.pos[i * 3 + k] = o.pos[j * 3 + k]; o.pos[j * 3 + k] = t; } const h = o.hi[i]; o.hi[i] = o.hi[j]; o.hi[j] = h; } return o; };

  /* polvo: punto de partida */
  { const o = mk(); for (let i = 0; i < N; i++) put(o, i, (rnd() - .5) * 17, (rnd() - .5) * 10, (rnd() - .5) * 9 - 1.5, rnd() < .03 ? 1 : 0); S.polvo = shuffle(o); }

  /* Atlas: balón de fútbol (nuevo). Costuras = fronteras entre las 32 caras
     del icosaedro truncado (12 pentágonos y 20 hexágonos) sobre la esfera. */
  {
    const o = mk(), r = 1.5, f = (1 + Math.sqrt(5)) / 2;
    const V = [[0, 1, f], [0, -1, f], [0, 1, -f], [0, -1, -f], [1, f, 0], [-1, f, 0], [1, -f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]];
    const pent = V.map(norm), hex = [];
    for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) {
      const d = (p, q) => Math.hypot(V[p][0] - V[q][0], V[p][1] - V[q][1], V[p][2] - V[q][2]);
      if (Math.abs(d(a, b) - 2) < .01 && Math.abs(d(b, c) - 2) < .01 && Math.abs(d(a, c) - 2) < .01) hex.push(norm([V[a][0] + V[b][0] + V[c][0], V[a][1] + V[b][1] + V[c][1], V[a][2] + V[b][2] + V[c][2]]));
    }
    const cen = [...pent.map(c => [c, 1]), ...hex.map(c => [c, 0])];
    // pentágonos densos y hexágonos ralos: el contraste de densidad dibuja el balón
    const nSeam = Math.floor(N * .32), nPent = Math.floor(N * .5), nHex = N - nSeam - nPent;
    let i = 0, cs = 0, cp = 0, ch = 0, guard = 0;
    while (i < N && guard++ < N * 60) {
      const p = onSphere();
      let b1 = -2, b2 = -2, t1 = 0;
      for (const [c, t] of cen) { const d = dot(p, c); if (d > b1) { b2 = b1; b1 = d; t1 = t; } else if (d > b2) b2 = d; }
      const gap = Math.acos(Math.min(1, b2)) - Math.acos(Math.min(1, b1));
      if (gap < .035) { if (cs < nSeam) { put(o, i++, p[0] * r * 1.01, p[1] * r * 1.01, p[2] * r * 1.01, 1); cs++; } }
      else if (t1 === 1) { if (cp < nPent) { put(o, i++, p[0] * r, p[1] * r, p[2] * r, 1); cp++; } }
      else if (ch < nHex) { put(o, i++, p[0] * r, p[1] * r, p[2] * r, 0); ch++; }
    }
    while (i < N) { const p = onSphere(); put(o, i++, p[0] * r, p[1] * r, p[2] * r, .06); }
    rotX(o, .35); S.balon = shuffle(o);
  }

  /* Pericos: pelota de béisbol con costuras */
  {
    const o = mk(), r = 1.5; let i = 0; const nS = Math.floor(N * .52);
    for (let k = 0; k < nS; k++) { const p = onSphere(); put(o, i++, p[0] * r, p[1] * r, p[2] * r, 0); }
    const A = .62, B = .38, C = 2 * Math.sqrt(A * B);
    while (i < N) {
      const t = rnd() * TAU;
      const p = [A * Math.cos(t) + B * Math.cos(3 * t), A * Math.sin(t) - B * Math.sin(3 * t), C * Math.sin(2 * t)];
      const d = [-A * Math.sin(t) - 3 * B * Math.sin(3 * t), A * Math.cos(t) - 3 * B * Math.cos(3 * t), 2 * C * Math.cos(2 * t)];
      const bn = norm(cross(p, d)), side = rnd() < .5 ? -1 : 1, off = .05 + .035 * Math.abs(Math.sin(t * 46));
      const q = norm([p[0] + bn[0] * off * side, p[1] + bn[1] * off * side, p[2] + bn[2] * off * side]);
      put(o, i++, q[0] * r * 1.012, q[1] * r * 1.012, q[2] * r * 1.012, 1);
    }
    rotX(o, .45); S.beisbol = shuffle(o);
  }

  /* Gira de Golf: bola con hoyuelos sobre su tee */
  {
    const o = mk(), r = 1.32, cy = .3, D = 240; let i = 0;
    const cen = []; for (let k = 0; k < D; k++) { const y = 1 - 2 * (k + .5) / D, rr = Math.sqrt(1 - y * y), t = k * 2.39996323; cen.push([Math.cos(t) * rr, y, Math.sin(t) * rr]); }
    const nTee = Math.floor(N * .08), nSurf = Math.floor(N * .1), nD = N - nTee - nSurf;
    for (let k = 0; k < nD; k++) {
      const c = cen[Math.floor(rnd() * D)], up = Math.abs(c[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = norm(cross(c, up)), v = cross(c, u), ph = rnd() * TAU, rr = .074 + (rnd() - .5) * .012;
      const q = norm([c[0] + rr * (Math.cos(ph) * u[0] + Math.sin(ph) * v[0]), c[1] + rr * (Math.cos(ph) * u[1] + Math.sin(ph) * v[1]), c[2] + rr * (Math.cos(ph) * u[2] + Math.sin(ph) * v[2])]);
      put(o, i++, q[0] * r, q[1] * r + cy, q[2] * r, 0);
    }
    for (let k = 0; k < nSurf; k++) { const p = onSphere(); put(o, i++, p[0] * r * .992, p[1] * r * .992 + cy, p[2] * r * .992, .3); }
    for (let k = 0; k < nTee; k++) { const t = rnd(), yy = cy - r - .02 - t * .8, rad = t < .14 ? .3 * (1 - t / .14) + .06 : .06 - t * .02, th = rnd() * TAU; put(o, i++, Math.cos(th) * rad, yy, Math.sin(th) * rad, 1); }
    S.golf = shuffle(o);
  }

  /* Aztlán: rueda de la fortuna */
  {
    const o = mk(), R = 1.5, cy = .45; let i = 0;
    const cnt = f => Math.floor(N * f);
    const rims = [...ring(0, cy, .16, R, R, 72), ...ring(0, cy, -.16, R, R, 72)];
    const n1 = cnt(.3); segsFill(o, i, n1, rims, 1, .01); i += n1;
    const n2 = cnt(.07); segsFill(o, i, n2, ring(0, cy, 0, R * .8, R * .8, 60), .5); i += n2;
    const sp = []; for (let k = 0; k < 18; k++) { const a = k / 18 * TAU, x = Math.cos(a) * R, y = cy + Math.sin(a) * R; sp.push([0, cy, .16, x, y, .16], [0, cy, -.16, x, y, -.16]); }
    const n3 = cnt(.16); segsFill(o, i, n3, sp, 0, .008); i += n3;
    const gd = []; const g = .1;
    for (let k = 0; k < 18; k++) {
      const a = k / 18 * TAU, x = Math.cos(a) * R, y = cy + Math.sin(a) * R - .2;
      const c = [[-g, -g, -g], [g, -g, -g], [g, g, -g], [-g, g, -g], [-g, -g, g], [g, -g, g], [g, g, g], [-g, g, g]];
      [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(e => gd.push([x + c[e[0]][0], y + c[e[0]][1], c[e[0]][2], x + c[e[1]][0], y + c[e[1]][1], c[e[1]][2]]));
    }
    const n4 = cnt(.17); segsFill(o, i, n4, gd, .85, .006); i += n4;
    const legs = [[0, cy, .22, -1.05, -1.75, .6], [0, cy, .22, 1.05, -1.75, .6], [0, cy, -.22, -1.05, -1.75, -.6], [0, cy, -.22, 1.05, -1.75, -.6]];
    const n5 = cnt(.14); segsFill(o, i, n5, legs, 0, .01); i += n5;
    while (i < N) { const th = rnd() * TAU, rr = Math.sqrt(rnd()) * 2.3; put(o, i++, Math.cos(th) * rr, -1.76, Math.sin(th) * rr * .45, .18); }
    S.rueda = shuffle(o);
  }
  return S;
}

/* ---------- Animación ---------- */
async function arranca() {
  /* sala de espera: todo se precarga en paralelo y el botón se activa cuando está listo */
  const sala = capa.querySelector('.carga-espera');
  const btnSi = sala && sala.querySelector('.ce-empezar'), btnNo = sala && sala.querySelector('.ce-mudo');
  const pctEl = sala && sala.querySelector('.ce-pct'), barra = sala && sala.querySelector('.ce-barra i');
  const fuera = [...document.body.children].filter(e => e !== capa && e.tagName !== 'SCRIPT');
  fuera.forEach(e => { e.inert = true; });
  let hechos = 0, pct = 0, meta = 0;
  const TOTAL = 4;
  const cuenta = pr => pr.then(v => { hechos++; meta = hechos / TOTAL; return v; }, () => { hechos++; meta = hechos / TOTAL; });
  const pinta = () => { pct += (meta - pct) * .12; if (meta - pct < .002) pct = meta; if (pctEl) pctEl.textContent = Math.round(pct * 100) + '%'; if (barra) barra.style.transform = `scaleX(${pct.toFixed(3)})`; if (pct < 1) requestAnimationFrame(pinta); };
  requestAnimationFrame(pinta);
  // firma sonora: se decodifica antes, para que suene exacta con la animación
  const AC = window.AudioContext || window.webkitAudioContext;
  const actx = AC ? new AC() : null;
  const sonidoP = cuenta(actx ? fetch(capa.dataset.sonido).then(r => r.arrayBuffer()).then(b => new Promise((ok, mal) => actx.decodeAudioData(b, ok, mal))) : Promise.resolve(null));
  // video de la portada: que ya pueda reproducirse al estallar
  const hv = document.querySelector('video[data-hero]');
  const videoP = cuenta(hv ? new Promise(ok => { if (hv.readyState >= 3) return ok(); hv.addEventListener('canplaythrough', ok, { once: true }); hv.addEventListener('error', ok, { once: true }); try { hv.load(); } catch (e) { ok(); } }) : Promise.resolve());
  const fuentesP = cuenta(document.fonts ? document.fonts.ready : Promise.resolve());
  const threeP = cuenta(import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'));
  const THREE = await threeP;
  const canvas = capa.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(window.devicePixelRatio || 1, 2), movil = innerWidth < 768;
  renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight, false); renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, .1, 100); camera.position.z = 8.5;
  const N = movil ? 4500 : 9000, S = figuras(N);
  const from = new Float32Array(S.polvo.pos), to = new Float32Array(S.polvo.pos), hf = new Float32Array(S.polvo.hi), ht = new Float32Array(S.polvo.hi), rnd = new Float32Array(N);
  for (let i = 0; i < N; i++) rnd[i] = Math.random();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(S.polvo.pos), 3));
  const aFrom = new THREE.BufferAttribute(from, 3), aTo = new THREE.BufferAttribute(to, 3), aHf = new THREE.BufferAttribute(hf, 1), aHt = new THREE.BufferAttribute(ht, 1);
  geo.setAttribute('aFrom', aFrom); geo.setAttribute('aTo', aTo); geo.setAttribute('aHiFrom', aHf); geo.setAttribute('aHiTo', aHt); geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
  const U = {
    uProgress: { value: 1 }, uTime: { value: 0 }, uSize: { value: movil ? 3.1 : 2.9 }, uPR: { value: DPR }, uAlpha: { value: 0 }, uExplode: { value: 0 }, uFade: { value: 0 }, uLow: { value: .6 },
    uColor: { value: new THREE.Vector3(1, 1, 1) }, uBase: { value: new THREE.Vector3(1, 1, 1) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aFrom; attribute vec3 aTo; attribute float aHiFrom; attribute float aHiTo; attribute float aRand;
      uniform float uProgress; uniform float uTime; uniform float uSize; uniform float uPR; uniform float uAlpha; uniform float uExplode; uniform float uFade; uniform float uLow;
      varying float vHi; varying float vA; varying float vS; varying float vE;
      void main(){
        float t = clamp(uProgress*1.35 - aRand*0.35, 0.0, 1.0); t = t*t*(3.0-2.0*t);
        vec3 p = mix(aFrom, aTo, t);
        float m = sin(t*3.14159265);
        p += normalize(p + vec3(0.0001)) * m * (0.35 + aRand*1.0);
        p += 0.02 * vec3(sin(uTime*0.9 + aRand*40.0), cos(uTime*0.8 + aRand*31.0), sin(uTime*0.7 + aRand*23.0));
        /* explosión: se contrae un instante (uExplode < 0) y luego cada punto sale
           disparado en su dirección, con velocidad propia, y pasa junto a la cámara */
        float e = uExplode;
        vec3 dir = normalize(p + vec3(0.0001));
        float v = 0.3 + pow(fract(aRand*7.31), 1.5) * 1.1;
        if (e < 0.0) p += dir * e * 3.0;
        else p += normalize(dir + (vec3(fract(aRand*91.7), fract(aRand*57.3), fract(aRand*23.9)) - 0.5) * 0.35) * e * v * 5.5;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        mv.z += max(e, 0.0) * v * (5.0 + fract(aRand*3.7) * 9.0);
        float z = -mv.z;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = z < 0.25 ? 0.0 : min(uSize * uPR * (0.65 + aRand*0.9) * (8.5 / z) * (1.0 + max(e, 0.0)*1.0), 20.0 * uPR);
        vS = gl_PointSize / uPR;
        vE = max(e, 0.0);
        vHi = mix(aHiFrom, aHiTo, t);
        vA = uAlpha * (1.0 - uFade) * (1.0 + max(e, 0.0)*0.6) * smoothstep(0.25, 1.4, z) * (0.45 + 0.55*fract(aRand*13.7)) * mix(uLow, 1.3, clamp(max(vHi, e*0.8), 0.0, 1.0));
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform vec3 uBase; varying float vHi; varying float vA; varying float vS; varying float vE;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
        /* antes del estallido, puntos suaves; al estallar se vuelven luz: halo gaussiano
           con un centro brillante, nunca discos sólidos (se veían como gotas de pintura) */
        float base = smoothstep(0.5, 0.0, d);
        float halo = exp(-d * d * 22.0), nucleo = exp(-d * d * 120.0);
        float a = mix(base, halo * 0.55 + nucleo * 0.9, clamp(vE * 1.6, 0.0, 1.0));
        vec3 col = mix(uBase, uColor, clamp(vHi, 0.0, 1.0));
        col = mix(col, vec3(1.0), nucleo * clamp(vE * 1.6, 0.0, 1.0) * 0.6);
        gl_FragColor = vec4(col, a * vA * 0.95);
      }`
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false;
  const group = new THREE.Group(); group.add(pts); scene.add(group);
  const escala = movil ? .62 : 1; group.scale.setScalar(escala);
  const acerca = { s: escala };

  /* el subtítulo en texto real ocupa el mismo ancho que "PRODI", como en el logo */
  const sub = capa.querySelector('.carga-sports span');
  const ajusta = () => {
    if (!sub) return;
    sub.style.letterSpacing = '0px';
    const W = sub.parentElement.clientWidth, w0 = sub.getBoundingClientRect().width, n = sub.textContent.length;
    if (W && w0) sub.style.letterSpacing = Math.max(0, (W - w0) / (n - 1)) + 'px';
  };
  ajusta();
  if (document.fonts) document.fonts.load('600 40px "Archivo"').then(ajusta).catch(() => {});
  addEventListener('resize', ajusta);

  /* interpolaciones propias (sin GSAP) */
  const tweens = [];
  const easeIO = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const easeIn = x => x * x * x;
  const easeOut3 = x => 1 - Math.pow(1 - x, 3), easeOut2 = x => 1 - (1 - x) * (1 - x);
  const tween = (obj, key, val, dur, ease = easeIO) => new Promise(res => tweens.push({ obj, key, a: obj[key], b: val, t0: performance.now(), dur: dur * 1000, ease, res }));
  const espera = s => new Promise(r => setTimeout(r, s * 1000));

  let sacude = 0, spin = 0, mx = 0, my = 0, tmx = 0, tmy = 0, vivo = true, last = performance.now();
  const mueve = e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; };
  addEventListener('pointermove', mueve);
  const loop = now => {
    if (!vivo) return;
    const dt = now - last; last = now;
    for (let k = tweens.length - 1; k >= 0; k--) {
      const w = tweens[k], p = Math.min(1, (now - w.t0) / w.dur);
      w.obj[w.key] = w.a + (w.b - w.a) * w.ease(p);
      if (p >= 1) { tweens.splice(k, 1); w.res(); }
    }
    U.uTime.value = now / 1000;
    spin += dt * .001; mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    acerca.s += (escala * 1.1 - acerca.s) * .004; group.scale.setScalar(acerca.s);
    group.rotation.y = Math.sin(spin * .55) * .62 + mx * .5; group.rotation.x = Math.sin(spin * .37) * .12 + my * .3;
    if (sacude > .002) { camera.position.x = (Math.random() - .5) * sacude * .14; camera.position.y = (Math.random() - .5) * sacude * .14; sacude *= .88; } else if (sacude) { camera.position.x = camera.position.y = 0; sacude = 0; }
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  };
  renderer.compile(scene, camera);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  const smooth = x => x * x * (3 - 2 * x);
  const morph = (name, dur) => {
    const p = U.uProgress.value;
    for (let i = 0; i < N; i++) {
      const t = smooth(Math.min(1, Math.max(0, p * 1.35 - rnd[i] * .35)));
      for (let k = 0; k < 3; k++) from[i * 3 + k] += (to[i * 3 + k] - from[i * 3 + k]) * t;
      hf[i] += (ht[i] - hf[i]) * t;
    }
    to.set(S[name].pos); ht.set(S[name].hi);
    aFrom.needsUpdate = aTo.needsUpdate = aHf.needsUpdate = aHt.needsUpdate = true;
    U.uProgress.value = 0;
    return tween(U.uProgress, 'value', 1, dur);
  };
  const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const color = (h, dur) => {
    capa.style.setProperty('--c', h);
    const c = hex(h), b = c.map(v => v + (1 - v) * .42);   // base: el mismo color, más claro
    ['x', 'y', 'z'].forEach((k, i) => { tween(U.uColor.value, k, c[i], dur); tween(U.uBase.value, k, b[i], dur); });
  };

  /* salir: la figura explota y deja ver la portada */
  let saliendo = false;
  const sal = async () => {
    if (saliendo) return; saliendo = true;
    // anticipación: la figura se contrae un instante, sin luz
    await tween(U.uExplode, 'value', -.13, .3, easeIn);
    // estallido: los puntos salen disparados hacia la cámara y llenan la pantalla;
    // el negro se desvanece detrás de ellos y queda la portada
    capa.classList.add('saliendo'); raiz.classList.add('explota');
    document.dispatchEvent(new Event('carga-explota'));
    sacude = .35;
    tween(camera.position, 'z', 4.6, 1.5, easeOut3);
    setTimeout(() => tween(U.uFade, 'value', 1, .8, easeIn), 600);
    await tween(U.uExplode, 'value', 1, 1.5, easeOut2);
    vivo = false; removeEventListener('pointermove', mueve);
    renderer.dispose(); geo.dispose(); mat.dispose();
    fin();
  };
  /* espera a que todo esté listo (máximo 10 s) y a que se elija cómo entrar */
  await Promise.race([Promise.all([sonidoP, videoP, fuentesP]), espera(10)]);
  meta = 1;
  const buffer = await Promise.race([sonidoP, Promise.resolve(null)]);
  const conSonido = await new Promise(ok => {
    if (!sala) return ok(false);
    sala.classList.add('ce-lista');
    if (btnSi) { btnSi.disabled = false; btnSi.querySelector('.ce-txt').textContent = 'Empezar'; btnSi.focus({ preventScroll: true }); btnSi.addEventListener('click', () => ok(true), { once: true }); }
    if (btnNo) { btnNo.disabled = false; btnNo.addEventListener('click', () => ok(false), { once: true }); }
  });
  if (sala) sala.classList.add('fuera');
  fuera.forEach(e => { e.inert = false; });
  capa.classList.add('corre');
  /* la firma sonora y la nube arrancan en el mismo instante; el golpe del audio
     (a los 0.3 s) coincide con la aparición de los puntos */
  let fuente = null, volumen = null, inicioSonido = 0;
  if (conSonido && actx && buffer) {
    try { await actx.resume(); } catch (e) {}
    volumen = actx.createGain(); volumen.gain.value = .9; volumen.connect(actx.destination);
    fuente = actx.createBufferSource(); fuente.buffer = buffer; fuente.connect(volumen);
    fuente.start(actx.currentTime + .02);
    inicioSonido = actx.currentTime;
  }
  last = performance.now();
  requestAnimationFrame(loop);
  setTimeout(() => { sacude = .22; acerca.s = escala * .94; }, 320);
  // la firma (7 s) acompaña toda la entrada y se apaga sola con la explosión; si alguien
  // salta la animación antes, el sonido se desvanece al estallar
  document.addEventListener('carga-explota', () => { if (volumen && actx.currentTime - inicioSonido < 5.4) volumen.gain.setTargetAtTime(0, actx.currentTime + .3, .45); }, { once: true });

  const salta = () => sal();
  setTimeout(() => {
    capa.addEventListener('click', salta);
    addEventListener('keydown', salta, { once: true });
    addEventListener('wheel', salta, { once: true, passive: true });
  }, 400);

  /* secuencia: balón → béisbol → golf → rueda → explosión */
  const PASOS = [['balon', '#F2002A', .16], ['beisbol', '#00A54F', .42], ['golf', '#2563EB', .8], ['rueda', '#9333EA', .6]];
  tween(U.uAlpha, 'value', 1, .35, easeOut3);
  for (let k = 0; k < PASOS.length && !saliendo; k++) {
    const [fig, col, bajo] = PASOS[k];
    color(col, .9); tween(U.uLow, 'value', bajo, .9);
    await morph(fig, k === 0 ? 1.0 : .85);
    if (!saliendo) await espera(k === PASOS.length - 1 ? .6 : .55);
  }
  sal();
}
