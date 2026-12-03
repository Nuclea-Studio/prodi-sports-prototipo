// PRODI Sports & Entertainment Group · v4 · Pantalla de carga, alternativa B (3D)
// Lenguaje de la entrada de Andor (2022): oscuridad, objetos en primer plano
// revelados por barridos de luz de color y, al final, el logo en metal que se
// asienta en un contorno fino. Todo modelado aquí en WebGL (Three.js 0.160):
//   balón (Atlas, rojo) · pelota de béisbol (Pericos, verde) ·
//   bola de golf con tee (Gira, azul) · rueda de la fortuna (Aztlán, morado) ·
//   logo PRODI extruido desde el vector del logo, con reflejos tornasol.
// Se muestra con ?carga=b. Con "reducir movimiento" no aparece.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const raiz = document.documentElement;
const capa = document.querySelector('[data-carga="b"]');
let terminado = false;
const fin = () => {
  if (terminado) return; terminado = true;
  raiz.classList.remove('cargando', 'carga-b');
  if (capa) capa.remove();
  document.dispatchEvent(new Event('carga-fin'));
};

/* ---------------------------------------------------------------- utilidades */
const TAU = Math.PI * 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ------------------------------------------------------------------ modelos */
// Balón: 12 pentágonos negros y 20 hexágonos blancos; costuras hundidas y paneles ligeramente inflados
function balon(det) {
  const f = (1 + Math.sqrt(5)) / 2;
  const P = [[0, 1, f], [0, -1, f], [0, 1, -f], [0, -1, -f], [1, f, 0], [-1, f, 0], [1, -f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]].map(p => V(...p));
  const cen = P.map(p => [p.clone().normalize(), 1]);
  for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) {
    if (Math.abs(P[a].distanceTo(P[b]) - 2) < .01 && Math.abs(P[b].distanceTo(P[c]) - 2) < .01 && Math.abs(P[a].distanceTo(P[c]) - 2) < .01) cen.push([P[a].clone().add(P[b]).add(P[c]).normalize(), 0]);
  }
  let g = mergeVertices(new THREE.IcosahedronGeometry(1, det).deleteAttribute('normal').deleteAttribute('uv'));
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), v = V(0, 0, 0);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    let b1 = -2, b2 = -2, t1 = 0;
    for (const [c, t] of cen) { const d = v.dot(c); if (d > b1) { b2 = b1; b1 = d; t1 = t; } else if (d > b2) b2 = d; }
    const gap = Math.acos(Math.min(1, b2)) - Math.acos(Math.min(1, b1));
    const surco = Math.exp(-Math.pow(gap / .022, 2));
    const r = 1 - .018 * surco + .006 * smooth(.02, .2, gap);
    v.multiplyScalar(r); pos.setXYZ(i, v.x, v.y, v.z);
    const base = t1 ? .03 : .42, k = 1 - .75 * surco;
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = base * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, clearcoat: .45, clearcoatRoughness: .3, envMapIntensity: .04 });
  return new THREE.Mesh(g, m);
}

// Pelota de béisbol: piel clara, costura hundida y puntadas rojas en V
function beisbol(seg) {
  const A = .62, B = .38, C = 2 * Math.sqrt(A * B);
  const curva = t => V(A * Math.cos(t) + B * Math.cos(3 * t), A * Math.sin(t) - B * Math.sin(3 * t), C * Math.sin(2 * t));
  const der = t => V(-A * Math.sin(t) - 3 * B * Math.sin(3 * t), A * Math.cos(t) - 3 * B * Math.cos(3 * t), 2 * C * Math.cos(2 * t));
  const S = []; for (let k = 0; k < 720; k++) S.push(curva(k / 720 * TAU).normalize());
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .75));
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), v = V(0, 0, 0);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let dm = 9; for (const s of S) { const d = v.distanceToSquared(s); if (d < dm) dm = d; }
    dm = Math.sqrt(dm);
    const surco = Math.exp(-Math.pow(dm / .018, 2));
    v.multiplyScalar(1 - .012 * surco); pos.setXYZ(i, v.x, v.y, v.z);
    const k = 1 - .35 * surco;
    col[i * 3] = .36 * k; col[i * 3 + 1] = .35 * k; col[i * 3 + 2] = .33 * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const grupo = new THREE.Group();
  grupo.add(new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .62, sheen: .25, sheenRoughness: .6, envMapIntensity: .06 })));
  const N = 108, puntada = new THREE.CapsuleGeometry(.0065, .046, 3, 6);
  const im = new THREE.InstancedMesh(puntada, new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: .55, envMapIntensity: .3 }), N * 2);
  const q = new THREE.Quaternion(), Y = V(0, 1, 0), m4 = new THREE.Matrix4(), uno = V(1, 1, 1);
  let n = 0;
  for (let k = 0; k < N; k++) {
    const t = k / N * TAU, p = curva(t), d = der(t).normalize(), bn = p.clone().normalize().cross(d).normalize();
    for (const s of [-1, 1]) {
      const c = p.clone().add(bn.clone().multiplyScalar(.042 * s)).normalize().multiplyScalar(1.004);
      const dir = bn.clone().multiplyScalar(s).add(d.clone().multiplyScalar(.55)).normalize();
      q.setFromUnitVectors(Y, dir); m4.compose(c, q, uno); im.setMatrixAt(n++, m4);
    }
  }
  grupo.add(im);
  return grupo;
}

// Bola de golf: hoyuelos repartidos en espiral; tee blanco debajo
function golf(seg) {
  const D = 380, cen = [];
  for (let k = 0; k < D; k++) { const y = 1 - 2 * (k + .5) / D, r = Math.sqrt(1 - y * y), t = k * 2.39996323; cen.push(V(Math.cos(t) * r, y, Math.sin(t) * r)); }
  const R = .088, g = new THREE.SphereGeometry(1, seg, Math.round(seg * .75));
  const pos = g.attributes.position, v = V(0, 0, 0);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let dm = 9; for (const c of cen) { const d = v.distanceToSquared(c); if (d < dm) dm = d; }
    const d = Math.sqrt(dm) / R;
    const h = d < 1 ? .016 * (1 - d * d) : 0;
    v.multiplyScalar(1 - h); pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const grupo = new THREE.Group();
  grupo.add(new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0x5e5e5b, roughness: .4, clearcoat: .6, clearcoatRoughness: .22, envMapIntensity: .04 })));
  const perfil = [V(0, -1.02, 0), V(.28, -1.0, 0), V(.2, -1.12, 0), V(.07, -1.2, 0), V(.06, -2.1, 0), V(.02, -2.3, 0), V(0, -2.3, 0)].map(p => new THREE.Vector2(p.x, p.y));
  const tee = new THREE.Mesh(new THREE.LatheGeometry(perfil, 48), new THREE.MeshPhysicalMaterial({ color: 0xe9e4da, roughness: .5, clearcoat: .4, envMapIntensity: .2 }));
  grupo.add(tee);
  return grupo;
}

// Rueda de la fortuna: aros, rayos, góndolas, bulbos y patas en A
function rueda() {
  const grupo = new THREE.Group(), R = 1.5, met = new THREE.MeshStandardMaterial({ color: 0xbfc2c7, metalness: .9, roughness: .32, envMapIntensity: .5 });
  const cil = (a, b, r) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), met); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
  for (const z of [-.16, .16]) {
    const aro = new THREE.Mesh(new THREE.TorusGeometry(R, .028, 10, 160), met); aro.position.z = z; grupo.add(aro);
    const ani = new THREE.Mesh(new THREE.TorusGeometry(R * .82, .016, 8, 140), met); ani.position.z = z; grupo.add(ani);
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU; grupo.add(cil(V(0, 0, z), V(Math.cos(a) * R, Math.sin(a) * R, z), .009)); }
  }
  grupo.add(cil(V(0, 0, -.3), V(0, 0, .3), .07));
  const gond = new THREE.BoxGeometry(.16, .14, .2), gm = new THREE.MeshStandardMaterial({ color: 0x9fa3aa, metalness: .6, roughness: .4, envMapIntensity: .4 });
  const bulbo = new THREE.SphereGeometry(.014, 8, 6), bm = new THREE.MeshBasicMaterial({ color: 0xd9b8ff });
  for (let k = 0; k < 24; k++) {
    const a = k / 24 * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R;
    const g = new THREE.Mesh(gond, gm); g.position.set(x, y - .14, 0); grupo.add(g);
    grupo.add(cil(V(x, y, 0), V(x, y - .07, 0), .006));
  }
  for (let k = 0; k < 96; k++) { const a = k / 96 * TAU; for (const z of [-.16, .16]) { const b = new THREE.Mesh(bulbo, bm); b.position.set(Math.cos(a) * (R + .035), Math.sin(a) * (R + .035), z); grupo.add(b); } }
  for (const z of [-.24, .24]) { grupo.add(cil(V(0, 0, z), V(-1.05, -2.2, z * 2.6), .035)); grupo.add(cil(V(0, 0, z), V(1.05, -2.2, z * 2.6), .035)); }
  return grupo;
}

// Logo PRODI extruido desde el contorno vectorizado (las letras de la carga)
function logo() {
  const letras = [...capa.querySelectorAll('.b-letras path')].map(p => p.getAttribute('d')).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff" fill-rule="evenodd" d="${letras}"/></svg>`;
  const datos = new SVGLoader().parse(svg);
  const formas = []; datos.paths.forEach(p => formas.push(...SVGLoader.createShapes(p)));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  formas.forEach(f => f.getPoints().forEach(p => { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }));
  const g = new THREE.ExtrudeGeometry(formas, { depth: 20, bevelEnabled: true, bevelThickness: 3.5, bevelSize: 1.6, bevelSegments: 5, curveSegments: 6 });
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.translate(-cx, -cy, -10);
  const m = new THREE.MeshPhysicalMaterial({ color: 0x9a9a9a, metalness: 1, roughness: .26, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 620], clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: .35 });
  const mesh = new THREE.Mesh(g, m);
  const fov = (innerWidth < 768 ? 42 : 30) * Math.PI / 180, visible = 2 * 8.6 * Math.tan(fov / 2) * (innerWidth / innerHeight);
  const s = Math.min(6.2, visible * .84) / (x1 - x0);   // siempre entra completo mesh.scale.set(s, s, s); mesh.rotation.x = Math.PI;   // el SVG va con y hacia abajo
  mesh.userData = { x0, x1, y0, y1, s, mat: m };
  return mesh;
}

/* --------------------------------------------------------------- escena */
function arranca() {
  const movil = innerWidth < 768;
  const canvas = capa.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  const DPR = Math.min(devicePixelRatio || 1, movil ? 1.5 : 2);
  renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight, false);
  renderer.setClearColor(0x050505, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;
  const camera = new THREE.PerspectiveCamera(movil ? 42 : 30, innerWidth / innerHeight, .05, 100);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .42, .6, .7);
  composer.addPass(bloom); composer.addPass(new OutputPass());

  // Luces: barrido de color, contra luz de color y un brillo blanco que acompaña al barrido
  const barrido = new THREE.SpotLight(0xffffff, 0, 0, .3, 1, 0); scene.add(barrido, barrido.target);
  const contra = new THREE.DirectionalLight(0xffffff, 0); contra.position.set(.4, 3, -3.2); scene.add(contra, contra.target);
  const brillo = new THREE.PointLight(0xffffff, 0, 0, 0); scene.add(brillo);

  const seg = movil ? 150 : 240;
  const TOMAS = [
    { obj: balon(movil ? 48 : 72), color: 0xff1a33, cam: [0, .35, 2.25], mira: [0, .2, 0], pos: [0, -.55, 0], giro: [.3, .25] },
    { obj: beisbol(seg), color: 0x14c76a, cam: [.15, .3, 2.2], mira: [0, .15, 0], pos: [0, -.55, 0], giro: [.6, -.3], contra: 2.4 },
    { obj: golf(seg), color: 0x3d7bff, cam: [0, .42, 2.35], mira: [0, .22, 0], pos: [0, -.62, 0], giro: [.15, .35] },
    { obj: rueda(), color: 0xa855f7, cam: [1.25, .75, 2.5], mira: [.35, .55, 0], pos: [0, -.2, 0], giro: [.1, -.12], luz: 1.1 }
  ];
  TOMAS.forEach(t => { t.obj.visible = false; t.obj.position.set(...t.pos); t.obj.rotation.set(t.giro[0], 0, 0); scene.add(t.obj); });
  const L = logo(); L.visible = false; scene.add(L);

  /* interpolaciones */
  const tweens = [];
  const easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const tween = (o, k, b, dur, ease = easeIO) => new Promise(res => tweens.push({ o, k, a: o[k], b, t0: performance.now(), dur: dur * 1000, ease, res }));
  const espera = s => new Promise(r => setTimeout(r, s * 1000));

  let actual = null, vivo = true, t0 = performance.now();
  const sweep = { x: -5, y: 2.3, z: .7 };
  const loop = now => {
    if (!vivo) return;
    for (let k = tweens.length - 1; k >= 0; k--) { const w = tweens[k], p = Math.min(1, (now - w.t0) / w.dur); w.o[w.k] = w.a + (w.b - w.a) * w.ease(p); if (p >= 1) { tweens.splice(k, 1); w.res(); } }
    const dt = (now - t0) / 1000; t0 = now;
    if (actual && actual.obj) actual.obj.rotation.y += dt * actual.giro[1];
    barrido.position.set(sweep.x, sweep.y, sweep.z); brillo.position.set(sweep.x * .8, sweep.y * .6, sweep.z + .4);
    composer.render();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight, false); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  /* salida */
  let saliendo = false;
  const sal = async () => {
    if (saliendo) return; saliendo = true;
    capa.classList.add('saliendo');
    await espera(1);
    vivo = false; composer.dispose(); renderer.dispose();
    fin();
  };
  capa.addEventListener('click', sal);
  addEventListener('keydown', sal, { once: true });
  addEventListener('wheel', sal, { once: true, passive: true });

  /* una toma: el objeto aparece en la oscuridad y la luz de su color lo barre de lado */
  const toma = async (t, dur) => {
    TOMAS.forEach(o => o.obj.visible = false); t.obj.visible = true; actual = t;
    camera.position.set(...t.cam); camera.lookAt(...t.mira);
    const c = new THREE.Color(t.color);
    barrido.color.copy(c); contra.color.copy(c); brillo.color.set(0xffffff);
    barrido.target.position.set(...t.pos); contra.target.position.set(...t.pos);
    barrido.intensity = t.luz || .55; contra.intensity = t.contra || 4.2; brillo.intensity = .06;
    sweep.x = -4.5; sweep.y = 2.9; sweep.z = .25;
    tween(renderer, 'toneMappingExposure', .62, .35);
    tween(sweep, 'x', 4.5, dur, x => x);
    tween(camera.position, 'z', t.cam[2] - .28, dur, x => x);
    await espera(dur - .35);
    await tween(renderer, 'toneMappingExposure', 0, .35);
  };

  /* el logo: emerge del negro con luces que recorren sus biseles y se asienta en contorno */
  const finoSvg = capa.querySelector('.b-fino');
  const colocaFino = () => {
    // proyecta las esquinas de la cara frontal del logo para alinear el contorno 2D
    const { x0, x1, y0, y1, s } = L.userData, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, z = 13.5 * s;
    const pr = (x, y) => { const v = V((x - cx) * s, -(y - cy) * s, z).project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };
    const [ax, ay] = pr(x0, y0), [bx, by] = pr(x1, y1);
    finoSvg.setAttribute('viewBox', `${x0} ${y0} ${x1 - x0} ${y1 - y0}`);
    Object.assign(finoSvg.style, { left: ax + 'px', top: ay + 'px', width: (bx - ax) + 'px', height: (by - ay) + 'px' });
  };
  const logoFase = async () => {
    TOMAS.forEach(o => o.obj.visible = false); actual = null; L.visible = true;
    camera.position.set(0, -1.1, 9.4); camera.lookAt(0, 0, 0);
    contra.color.set(0xff2a48); contra.intensity = 1.6; contra.target.position.set(0, 0, 0);
    barrido.color.set(0xfff1e0); barrido.intensity = 7; barrido.target.position.set(0, 0, 0);
    brillo.color.set(0xff6f61); brillo.intensity = 1.6;
    sweep.x = -7; sweep.y = 1.2; sweep.z = 2.4;
    tween(renderer, 'toneMappingExposure', 1, .5);
    tween(camera.position, 'y', 0, 2.2);
    tween(camera.position, 'z', 8.6, 2.2);
    await tween(sweep, 'x', 7, 1.9, x => x);
    // se asienta: el metal se apaga y queda el contorno fino con brillo
    camera.position.set(0, 0, 8.6); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
    colocaFino(); finoSvg.classList.add('on');
    tween(barrido, 'intensity', 1.2, .9); tween(brillo, 'intensity', .3, .9);
    await espera(1.3);
    sal();
  };

  (async () => {
    const DUR = movil ? 1.35 : 1.45;
    for (const t of TOMAS) { if (saliendo) return; await toma(t, DUR); }
    if (saliendo) return;
    await espera(.25);
    if (!saliendo) await logoFase();
  })().catch(e => { console.error(e); fin(); });
}

/* arranque (al final del módulo, cuando todo está definido) */
if (capa) {
  if (!raiz.classList.contains('cargando') || !raiz.classList.contains('carga-b')) capa.remove();
  else { try { arranca(); } catch (e) { console.error(e); fin(); } }
}
