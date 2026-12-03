// PRODI Sports & Entertainment Group · v4 · Cierre con luz (banner de salida de la portada)
// Tres barras rojas continuas, iguales y con la misma separación, iluminan la pared del
// fondo y una sola frase. Un solo cuadro en dos pasadas WebGL2 (sin animación; se vuelve
// a dibujar solo si cambia el tamaño o llega la tipografía):
//   1. La luz en la pared y la niebla: cada barra es una fuente lineal y su cortina es un
//      trapecio de bordes suaves que se abre hacia abajo. La luz se apaga suave antes del
//      piso y de los costados: queda un margen negro alrededor. El canal alfa guarda cuánta
//      luz llega a cada punto.
//   2. A resolución completa: el emisor continuo de cada barra (difusor, halo, variación
//      del acrílico), la frase y el grano. La frase es una máscara: su color sale solo de
//      la luz que le llega. El texto real se queda en el HTML (transparente) para leerlo,
//      seleccionarlo, traducirlo y para los lectores de pantalla.
// Sin WebGL2, la sección muestra un gradiente fijo y la frase en rojo (cierre-luz.css).
(() => {
'use strict';

// Tres barras del mismo largo con la misma separación.
const NB = 3;
const APERTURA = [.17, .065];   // cuánto se abre cada lado del trapecio por px de caída (escritorio, celular)

const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const COMUN = `#version 300 es
precision highp float;
#define NB ${NB}
float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
float n1(float x){ float i = floor(x), f = fract(x); f = f*f*(3. - 2.*f); return mix(h1(i), h1(i + 1.), f); }
float h2(vec2 p){ vec3 q = fract(p.xyx*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
vec3 tm(vec3 c){ return 1. - exp(-c); }
vec3 pantalla(vec3 a, vec3 b){ return 1. - (1. - a)*(1. - b); }
`;

const FS1 = COMUN + `
uniform vec2 uRes, uSize;
uniform int uNB;
uniform vec4 uBar[NB];   // x0, x1, y
uniform float uK;        // apertura del trapecio
uniform vec4 uMuro;      // pared: -, -, margen a los lados, desvanecido a los lados
uniform vec2 uAlcance;   // hasta dónde llega la luz: en la pared (hasta la frase) y sobre las letras
out vec4 o;
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 3; i++){ s += a*n2(p); p = p*2.07 + vec2(13.7, 5.3); a *= .5; } return s/.875; }
float erfa(float x){ x = clamp(x, -3., 3.); return tanh(x*(1.128 + .1009*x*x)); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)/uRes*uSize;   // px CSS, y hacia abajo
  float W = uSize.x, H = uSize.y;
  // niebla y textura de la pared, más espesa al centro
  float hz = .66 + .34*fbm(vec2(p.x*.0040, p.y*.0028));
  float den = 1. + .32*exp(-pow((p.x - W*.5)/(W*.26), 2.) - pow((p.y - H*.6)/(H*.32), 2.));
  float E = 0., T = 0., G = 0.;
  for (int i = 0; i < NB; i++){
    if (i >= uNB) break;
    vec4 b = uBar[i];
    float fi = float(i);
    float d = p.y - b.z, dp = max(d, 0.);
    float dx = max(max(b.x - p.x, p.x - b.y), 0.);
    // resplandor del emisor en la niebla y el lente; hacia arriba lo tapa la carcasa
    float ds = length(vec2(dx, d < 0. ? d*1.8 : d));
    G += .5*exp(-ds/(W*.005)) + .13*exp(-ds/(W*.026));
    // cortina: trapecio. Los lados se abren hacia afuera con la profundidad,
    // así entre barras queda una cuña oscura que se cierra hacia abajo.
    float L = b.y - b.x, e = uK*dp;
    float pen = 1.2 + .015*dp;
    float trap = smoothstep(b.x - e - pen, b.x + pen, p.x)*smoothstep(b.y + e + pen, b.y - pen, p.x);
    float w = 1.5 + .25*dp;
    float halo = .5*(erfa((p.x - b.x)/w) - erfa((p.x - b.y)/w));
    float hx = trap*pow(L/(L + e), .6)*.85 + halo*.2;
    // la luz se va apagando con la distancia a la barra, sin corte: se acaba antes del piso
    float cerca = .62 + .5*exp(-dp/(H*.07));
    float vy = cerca*exp(-pow(dp/uAlcance.x, 4.));
    float vt = cerca*exp(-pow(dp/uAlcance.y, 4.));
    float pie = smoothstep(-1.5, 2.5, d);
    // donde dos cortinas se enciman la niebla ya está iluminada: suman, pero no al doble
    float x = min(hx*vy*pie*.7, .98), xt = min(hx*vt*pie*.7, .98);
    E += x - E*x;
    T += xt - T*xt;
  }
  E /= .7; T /= .7;
  // a los lados también queda margen negro
  float lados = smoothstep(uMuro.z, uMuro.z + uMuro.w, p.x)*smoothstep(W - uMuro.z, W - uMuro.z - uMuro.w, p.x);
  E *= lados; T *= lados;
  vec3 col = vec3(1., .075, .058)*E*hz*den*.5 + vec3(1., .1, .12)*G*.85;
  vec2 v = p/uSize - .5;
  col *= 1. - .5*dot(v*vec2(1.25, .55), v*vec2(1.25, .55));
  o = vec4(tm(col), 1. - exp(-T*.9));
}`;

const FS2 = COMUN + `
uniform sampler2D uL, uM;
uniform vec2 uRes;
uniform float uDpr, uGrosor, uSemilla;
uniform int uNB;
uniform vec4 uBar[NB];
uniform vec4 uFranja;   // y de las barras: desde, hasta
uniform vec4 uTxt;      // caja del texto
uniform vec3 uFondo;    // color de fondo de la sección (el negro del sitio)
out vec4 o;
void main(){
  vec2 uv = gl_FragCoord.xy/uRes;
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)/uDpr;
  float px = 1./uDpr;
  vec4 L = texture(uL, uv);
  vec3 col = L.rgb;
  // texto: superficie clara sin luz propia; refleja la que le cae y queda detrás de la niebla
  if (p.x > uTxt.x && p.x < uTxt.z && p.y > uTxt.y && p.y < uTxt.w){
    float irr = -log(1. - min(L.a, .995))/.9;
    irr *= mix(1.12, .92, clamp((p.y - uTxt.y)/(uTxt.w - uTxt.y), 0., 1.));   // la luz viene de arriba
    float m = textureLod(uM, uv, 0.).r;
    float mb = textureLod(uM, uv, 4.).r*.6 + textureLod(uM, uv, 5.5).r*.4;
    vec3 letra = pantalla(tm(vec3(1., .085, .1)*irr*2.7), col*.45);
    col = mix(col, letra, m);
    col = pantalla(col, tm(vec3(1., .07, .08)*mb*irr*.45));
  }
  // emisores continuos, a resolución completa
  if (p.y > uFranja.x && p.y < uFranja.y){
    float e = 0., hw = uGrosor*.5;
    for (int i = 0; i < NB; i++){
      if (i >= uNB) break;
      vec4 b = uBar[i];
      if (b.w <= .001) continue;
      float dy = p.y - b.z;
      float dx = max(max(b.x - p.x, p.x - b.y), 0.);
      float dentro = smoothstep(px, -px, dx);
      float u = p.x - b.x;
      float difusor = smoothstep(hw + px*.7, hw - px*.7, abs(dy))*dentro;
      float centro = exp(-dy*dy/(hw*hw*.18))*dentro;
      float acri = 1. + .07*(n1(u*.11 + float(i)*5.1) - .5) + .03*(n1(u*.6 + float(i)*2.3) - .5);
      float puntas = .88 + .12*smoothstep(0., 5., min(p.x - b.x, b.y - p.x));
      float ds = length(vec2(dx, dy < 0. ? dy*1.4 : dy));
      float halo = .85*exp(-ds/(hw*1.3 + .6)) + .25*exp(-ds/(hw*5.));
      e += b.w*((difusor*4.2 + centro*3.)*acri*puntas + halo*.8);
    }
    col = pantalla(col, tm(vec3(1., .085, .105)*e));
  }
  // la luz se suma sobre el negro del sitio: los márgenes quedan del mismo tono que la página
  col = pantalla(col, uFondo);
  // grano de película (el negro sigue negro) y tramado contra bandas
  col *= 1. + (h2(gl_FragCoord.xy + uSemilla) - .5)*.1;
  col += (h2(gl_FragCoord.yx*1.37 + uSemilla*.71) - .5)/255.;
  o = vec4(max(col, 0.), 1.);
}`;

// Cada sección con [data-cl] tiene su propio lienzo
function luz(sec) {
const cv = sec.querySelector('.cl-lienzo');
if (!cv) return;
const textos = [...sec.querySelectorAll('[data-cl-luz]')];
const mc = document.createElement('canvas'), mx = mc.getContext('2d');
const fBar = new Float32Array(NB*4);
let gl = null, P1 = null, P2 = null, texL = null, texM = null, fb = null, listo = false;
let W = 0, H = 0, dpr = 1, cw = 0, ch = 0, fw = 0, fh = 0, yBar = 0, yMuro = 0, grosor = 3, renglon1 = 0;
let barras = [], txt = [0, 0, 0, 0], fondo = [0, 0, 0];

function programa(fs) {
  const p = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const nombre = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '');
    u[nombre] = gl.getUniformLocation(p, nombre);
  }
  return { p, u };
}

function textura(min) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

// Crea programas y texturas. Se vuelve a llamar si el navegador recupera el contexto.
function preparar() {
  gl = gl || cv.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl || gl.isContextLost()) return false;
  try { P1 = programa(FS1); P2 = programa(FS2); }
  catch (e) { console.error(e); return false; }
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  texL = textura(gl.LINEAR); texM = textura(gl.LINEAR_MIPMAP_LINEAR);
  fb = gl.createFramebuffer();
  fw = fh = 0;
  return true;
}

function sinLuz() { listo = false; sec.classList.remove('cl-gl'); sec.classList.add('cl-sin-gl'); }
function arrancar() {
  if (!preparar()) { sinLuz(); return; }
  listo = true;
  sec.classList.remove('cl-sin-gl'); sec.classList.add('cl-gl');
  medir();
}

function medir() {
  if (!listo) return;
  W = sec.clientWidth; H = sec.clientHeight;
  if (!W || !H) return;
  const bg = getComputedStyle(sec).backgroundColor.match(/[\d.]+/g);
  fondo = bg && bg.length >= 3 ? bg.slice(0, 3).map(v => v/255) : [0, 0, 0];
  dpr = Math.min(devicePixelRatio || 1, 2);
  cw = Math.round(W*dpr); ch = Math.round(H*dpr);
  if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
  const s1 = Math.min(dpr, Math.sqrt(1500000/(W*H)));     // un solo cuadro: puede ir con más detalle
  const nw = Math.max(64, Math.round(W*s1)), nh = Math.max(64, Math.round(H*s1));
  if (nw !== fw || nh !== fh) {
    fw = nw; fh = nh;
    gl.bindTexture(gl.TEXTURE_2D, texL);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, fw, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texL, 0);
  }
  // mismo largo y misma separación, lejos de los costados; la cuña entre barras se cierra antes de la frase.
  // En celular la frase ocupa casi todo el ancho: las barras se abren un poco para cubrirla.
  const movil = W < 700;
  const m0 = movil ? .085 : .15, sep = (movil ? .05 : .03)*W;
  const largo = ((1 - 2*m0)*W - 2*sep)/3;
  barras = [0, 1, 2].map(i => ({ x0: m0*W + i*(largo + sep), x1: m0*W + i*(largo + sep) + largo }));
  yBar = Math.round(Math.min(Math.max(H*.165, 72), 168));
  yMuro = H - Math.max(yBar*.85, 56);          // la pared termina antes del borde: margen negro abajo
  grosor = Math.min(Math.max(W*.0029, 2.2), 5.5);
  mascara();
  dibujar();
}

// La frase se vuelve máscara: cada letra en la posición exacta que le dio el navegador
function mascara() {
  mc.width = cw; mc.height = ch;
  mx.fillStyle = '#000'; mx.fillRect(0, 0, cw, ch);
  mx.fillStyle = '#fff'; mx.textBaseline = 'alphabetic';
  const r0 = sec.getBoundingClientRect(), rg = document.createRange();
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  renglon1 = 0;
  for (const el of textos) {
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize)*dpr;
    mx.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const met = mx.measureText('Hg');
    const asc = met.fontBoundingBoxAscent ?? fs*.77, desc = met.fontBoundingBoxDescent ?? fs*.23;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      const s = n.data;
      for (let i = 0; i < s.length; i++) {
        if (/\s/.test(s[i])) continue;
        rg.setStart(n, i); rg.setEnd(n, i + 1);
        const rr = rg.getBoundingClientRect();
        if (!rr.width) continue;
        const top = (rr.top - r0.top)*dpr, alto = rr.height*dpr;
        mx.fillText(s[i], (rr.left - r0.left)*dpr, top + (alto - asc - desc)/2 + asc);
        if (!renglon1) renglon1 = rr.bottom - r0.top;     // dónde termina la frase
        x0 = Math.min(x0, rr.left - r0.left); y0 = Math.min(y0, rr.top - r0.top);
        x1 = Math.max(x1, rr.right - r0.left); y1 = Math.max(y1, rr.bottom - r0.top);
      }
    }
  }
  txt = x1 > x0 ? [x0 - 48, y0 - 48, x1 + 48, y1 + 48] : [0, 0, 0, 0];
  gl.bindTexture(gl.TEXTURE_2D, texM);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, mc);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.generateMipmap(gl.TEXTURE_2D);
  mc.width = mc.height = 1;   // libera la memoria del lienzo auxiliar
}

function dibujar() {
  if (!W) return;
  fBar.fill(0);
  barras.forEach((b, i) => fBar.set([b.x0, b.x1, yBar, 1], i*4));
  const nb = Math.min(barras.length, NB);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.viewport(0, 0, fw, fh);
  gl.useProgram(P1.p);
  gl.uniform2f(P1.u.uRes, fw, fh); gl.uniform2f(P1.u.uSize, W, H);
  gl.uniform1i(P1.u.uNB, nb);
  gl.uniform4fv(P1.u.uBar, fBar);
  gl.uniform1f(P1.u.uK, APERTURA[W < 700 ? 1 : 0]);
  const alcance = Math.max((renglon1 || H*.45) - yBar, H*.15);   // en la pared, la luz llega hasta la frase
  gl.uniform4f(P1.u.uMuro, yMuro, 0, Math.max(14, W*.035), W*.06);
  gl.uniform2f(P1.u.uAlcance, alcance, alcance*2);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, cw, ch);
  gl.useProgram(P2.p);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texL);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texM);
  gl.uniform1i(P2.u.uL, 0); gl.uniform1i(P2.u.uM, 1);
  gl.uniform2f(P2.u.uRes, cw, ch);
  gl.uniform1f(P2.u.uDpr, dpr); gl.uniform1f(P2.u.uGrosor, grosor);
  gl.uniform1f(P2.u.uSemilla, 0);
  gl.uniform1i(P2.u.uNB, nb);
  gl.uniform4fv(P2.u.uBar, fBar);
  gl.uniform4f(P2.u.uFranja, yBar - 40, yBar + 40, 0, 0);
  gl.uniform4fv(P2.u.uTxt, txt);
  gl.uniform3fv(P2.u.uFondo, fondo);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.activeTexture(gl.TEXTURE0);
}

// Un solo cuadro: se dibuja cuando la sección se acerca a la pantalla (no compite con la
// carga de la portada) y solo se repite si cambia el tamaño o llega la tipografía.
new ResizeObserver(medir).observe(sec);
if (document.fonts) { document.fonts.ready.then(medir); document.fonts.addEventListener('loadingdone', medir); }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); sinLuz(); });
cv.addEventListener('webglcontextrestored', arrancar);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); arrancar(); }
  }, { rootMargin: '100% 0px' });
  io.observe(sec);
} else arrancar();
}

document.querySelectorAll('[data-cl]').forEach(luz);
})();
