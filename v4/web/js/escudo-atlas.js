// Escudo del Atlas FC en nube de puntos, retomado de respaldo-v3/atlas.html (aprobado el 1 dic 2026).
// Los puntos se toman de los pixeles del escudo: la parte roja en rojo, la A en blanco y la negra
// en gris tenue; la A y los bordes llevan más puntos para que se lea nítido. Al llegar al bloque del Atlas, la nube pasa de polvo disperso al escudo; después
// gira apenas y sigue al cursor. Three.js se carga solo cuando el bloque está cerca, y el render se
// pausa fuera de pantalla. Con "reducir movimiento" se ve el escudo fijo (imagen).
const caja = document.querySelector('[data-escudo]');
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (caja) {
  if (reducido || !('IntersectionObserver' in window)) caja.classList.add('estatico');
  else {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); inicia().catch(() => caja.classList.add('estatico')); } }, { rootMargin: '60% 0px' });
    io.observe(caja);
  }
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

async function forma(src, N) {
  const img = new Image(); img.src = src; await img.decode();
  const W = 240, H = Math.round(W * img.height / img.width), c = document.createElement('canvas');
  c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H).data;
  // cada pixel en una de tres zonas: 1 rojo, 2 la A blanca, 3 negro (0 = fuera del escudo)
  const zona = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (d[i * 4 + 3] <= 150) continue;
    const r = d[i * 4] / 255, g = d[i * 4 + 1] / 255, b = d[i * 4 + 2] / 255, lum = .3 * r + .59 * g + .11 * b;
    zona[i] = lum < .2 ? 3 : (r > .6 && g < .3 ? 1 : 2);
  }
  // muestreo por pesos: la A va más densa, el negro más ralo, y los bordes (silueta y contorno
  // de la A) reciben más puntos para que el escudo se lea nítido
  const cand = [], peso = [];
  let suma = 0;
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
    const i = y * W + X, z = zona[i]; if (!z) continue;
    const borde = (X === 0 || zona[i - 1] !== z) || (X === W - 1 || zona[i + 1] !== z) || (y === 0 || zona[i - W] !== z) || (y === H - 1 || zona[i + W] !== z);
    suma += borde ? (z === 1 ? 2.4 : 3) : (z === 2 ? 1.3 : z === 1 ? 1.35 : .45);
    cand.push(X, y, z, borde ? 1 : 0); peso.push(suma);
  }
  const rnd = mulberry(1916), s = 3.6 / H;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), alfa = new Float32Array(N), tam = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    const u = rnd() * suma; let lo = 0, hi = peso.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (peso[m] < u) lo = m + 1; else hi = m; }
    const X = cand[lo * 4], y = cand[lo * 4 + 1], z = cand[lo * 4 + 2], borde = cand[lo * 4 + 3];
    const px = X - W / 2 + rnd() - .5, py = y - H / 2 + rnd() - .5, xn = px / (W / 2), yn = py / (H / 2);
    pos[k * 3] = px * s; pos[k * 3 + 1] = -py * s;
    // abombado como un escudo de verdad: al girar se nota el volumen en lugar de doblarse
    pos[k * 3 + 2] = .42 * (1 - xn * xn) - .12 * yn * yn + (rnd() - .5) * .06;
    if (z === 1) { col[k * 3] = 1; col[k * 3 + 1] = borde ? .12 : .05; col[k * 3 + 2] = borde ? .18 : .13; alfa[k] = 1; tam[k] = 1; }
    else if (z === 2) { col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = 1; alfa[k] = 1; tam[k] = 1; }
    else { const v = borde ? .62 : .2; col[k * 3] = v; col[k * 3 + 1] = v; col[k * 3 + 2] = v * 1.06; alfa[k] = borde ? .8 : .42; tam[k] = borde ? .95 : .8; }
  }
  // polvo de partida: una cáscara amplia alrededor del escudo
  const polvo = new Float32Array(N * 3), r2 = mulberry(51), TAU = Math.PI * 2;
  for (let i = 0; i < N; i++) { const u = r2() * 2 - 1, t = r2() * TAU, r = Math.sqrt(1 - u * u), R = 3.2 + r2() * 4.2; polvo[i * 3] = r * Math.cos(t) * R; polvo[i * 3 + 1] = u * R * .8; polvo[i * 3 + 2] = r * Math.sin(t) * R - 2; }
  return { pos, col, alfa, tam, polvo };
}

async function inicia() {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const canvas = caja.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR); renderer.setClearColor(0, 0);
  const N = innerWidth < 768 ? 7000 : 13000;
  const F = await forma(caja.dataset.escudo, N);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .1, 100); cam.position.z = 15.1;   // lente cerrada: menos deformación
  const rnd = new Float32Array(N); for (let i = 0; i < N; i++) rnd[i] = Math.random();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(F.polvo), 3));
  geo.setAttribute('aFrom', new THREE.BufferAttribute(F.polvo, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(F.pos, 3));
  geo.setAttribute('aCol', new THREE.BufferAttribute(F.col, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute('aA', new THREE.BufferAttribute(F.alfa, 1));
  geo.setAttribute('aS', new THREE.BufferAttribute(F.tam, 1));
  const U = { uProgress: { value: 0 }, uTime: { value: 0 }, uSize: { value: innerWidth < 768 ? 2.2 : 1.9 }, uPR: { value: DPR }, uAlpha: { value: 0 } };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aCol; attribute float aRand; attribute float aA; attribute float aS;
      uniform float uProgress; uniform float uTime; uniform float uSize; uniform float uPR; uniform float uAlpha;
      varying vec3 vC; varying float vA;
      void main(){
        float t = clamp(uProgress*1.35 - aRand*.35, 0., 1.); t = t*t*(3.-2.*t);
        vec3 p = mix(aFrom, aTo, t);
        p += normalize(p + vec3(.0001)) * sin(t*3.14159) * (.3 + aRand*.9);
        p += .018*vec3(sin(uTime*.9 + aRand*40.), cos(uTime*.8 + aRand*31.), sin(uTime*.7 + aRand*23.));
        vec4 mv = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*mv;
        gl_PointSize = uSize*uPR*aS*(.7 + aRand*.7)*(15.1/-mv.z);
        vC = mix(vec3(.45), aCol, t);
        vA = uAlpha*mix(.5, aA, t)*(.55 + .45*fract(aRand*13.7));
      }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if(d > .5) discard; gl_FragColor = vec4(vC, smoothstep(.5, 0., d)*vA); }`
  }));
  pts.frustumCulled = false;
  const grupo = new THREE.Group(); grupo.add(pts); scene.add(grupo);

  const mide = () => { const r = caja.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / Math.max(1, r.height); cam.updateProjectionMatrix(); };
  mide(); addEventListener('resize', mide);
  caja.classList.add('listo');

  // se arma al verse (una vez) y solo dibuja mientras está en pantalla
  let visible = false, armado = false, t0 = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible && !armado && e.intersectionRatio > .3) { armado = true; t0 = performance.now(); }
  }), { threshold: [0, .3, .6] }).observe(caja);
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });

  const suave = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const cuadro = now => {
    requestAnimationFrame(cuadro);
    if (!visible) return;
    if (armado) {
      const p = Math.min(1, (now - t0) / 2600);
      U.uProgress.value = suave(p);
      U.uAlpha.value = Math.min(1, (now - t0) / 700);
    }
    U.uTime.value = now / 1000;
    mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    const lim = (v, m) => Math.max(-m, Math.min(m, v));
    grupo.rotation.y = lim(Math.sin(now / 1000 * .3) * .16 + mx * .3, .34);
    grupo.rotation.x = lim(my * .16 + Math.sin(now / 1000 * .21) * .03, .14);
    renderer.render(scene, cam);
  };
  requestAnimationFrame(cuadro);
}
