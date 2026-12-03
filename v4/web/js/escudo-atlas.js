// Escudo del Atlas FC en nube de puntos, retomado de respaldo-v3/atlas.html (aprobado el 1 dic 2026).
// Los puntos se toman de los pixeles del escudo: la parte roja en rojo, la A en blanco y la negra
// en gris tenue. Al llegar al bloque del Atlas, la nube pasa de polvo disperso al escudo; después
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
  const W = 200, H = Math.round(W * img.height / img.width), c = document.createElement('canvas');
  c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H).data, px = [];
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const i = (y * W + X) * 4; if (d[i + 3] > 150) px.push([X, y, d[i] / 255, d[i + 1] / 255, d[i + 2] / 255]); }
  const rnd = mulberry(1916), pos = new Float32Array(N * 3), col = new Float32Array(N * 3), s = 3.3 / H;
  for (let k = 0; k < N; k++) {
    const p = px[Math.floor(rnd() * px.length)];
    pos[k * 3] = (p[0] - W / 2 + rnd() - .5) * s; pos[k * 3 + 1] = -(p[1] - H / 2 + rnd() - .5) * s; pos[k * 3 + 2] = (rnd() - .5) * .3;
    const lum = .3 * p[2] + .59 * p[3] + .11 * p[4];
    if (lum < .2) { col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = .26; }               // lado negro: gris tenue
    else if (p[2] > .6 && p[3] < .3) { col[k * 3] = 1; col[k * 3 + 1] = .05; col[k * 3 + 2] = .12; } // rojo
    else { col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = 1; }                           // la A blanca
  }
  // polvo de partida: una cáscara amplia alrededor del escudo
  const polvo = new Float32Array(N * 3), r2 = mulberry(51), TAU = Math.PI * 2;
  for (let i = 0; i < N; i++) { const u = r2() * 2 - 1, t = r2() * TAU, r = Math.sqrt(1 - u * u), R = 5 + r2() * 7; polvo[i * 3] = r * Math.cos(t) * R; polvo[i * 3 + 1] = u * R * .7; polvo[i * 3 + 2] = r * Math.sin(t) * R - 3; }
  return { pos, col, polvo };
}

async function inicia() {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const canvas = caja.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR); renderer.setClearColor(0, 0);
  const N = innerWidth < 768 ? 4200 : 8000;
  const F = await forma(caja.dataset.escudo, N);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100); cam.position.z = 8.5;
  const rnd = new Float32Array(N); for (let i = 0; i < N; i++) rnd[i] = Math.random();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(F.polvo), 3));
  geo.setAttribute('aFrom', new THREE.BufferAttribute(F.polvo, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(F.pos, 3));
  geo.setAttribute('aCol', new THREE.BufferAttribute(F.col, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
  const U = { uProgress: { value: 0 }, uTime: { value: 0 }, uSize: { value: innerWidth < 768 ? 2.6 : 2.3 }, uPR: { value: DPR }, uAlpha: { value: 0 } };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aCol; attribute float aRand;
      uniform float uProgress; uniform float uTime; uniform float uSize; uniform float uPR; uniform float uAlpha;
      varying vec3 vC; varying float vA;
      void main(){
        float t = clamp(uProgress*1.35 - aRand*.35, 0., 1.); t = t*t*(3.-2.*t);
        vec3 p = mix(aFrom, aTo, t);
        p += normalize(p + vec3(.0001)) * sin(t*3.14159) * (.3 + aRand*.9);
        p += .018*vec3(sin(uTime*.9 + aRand*40.), cos(uTime*.8 + aRand*31.), sin(uTime*.7 + aRand*23.));
        vec4 mv = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*mv;
        gl_PointSize = uSize*uPR*(.65 + aRand*.9)*(8.5/-mv.z);
        vC = mix(vec3(.45), aCol, t);
        vA = uAlpha*(.45 + .55*fract(aRand*13.7));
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
  addEventListener('pointermove', e => { const r = caja.getBoundingClientRect(); tmx = (e.clientX - (r.left + r.width / 2)) / innerWidth; tmy = (e.clientY - (r.top + r.height / 2)) / innerHeight; }, { passive: true });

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
    grupo.rotation.y = Math.sin(now / 1000 * .35) * .38 + mx * .9;
    grupo.rotation.x = my * .5;
    renderer.render(scene, cam);
  };
  requestAnimationFrame(cuadro);
}
