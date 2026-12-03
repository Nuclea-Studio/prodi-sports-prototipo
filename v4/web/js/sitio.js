// PRODI Sports & Entertainment Group · v4 · estructura base
// Solo lo indispensable: navegación, menú móvil, notas de producción y
// formulario de contacto sin envío. Las animaciones llegan en la etapa 4.
(() => {
  const nav = document.querySelector('[data-nav]');
  const menu = nav && nav.querySelector('.menu');
  const cortina = document.getElementById('cortina');
  const raiz = document.documentElement;

  // Scroll suavizado (Lenis): la rueda ya no avanza a saltos, así las secciones
  // ligadas al scroll se mueven continuas. Con "reducir movimiento" no se usa.
  let lenis = null;
  if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new window.Lenis({ lerp: .09, wheelMultiplier: .9, smoothWheel: true });
    const corre = t => { lenis.raf(t); requestAnimationFrame(corre); };
    requestAnimationFrame(corre);
    // durante la pantalla de carga no se puede bajar
    if (raiz.classList.contains('cargando')) { lenis.stop(); document.addEventListener('carga-fin', () => lenis.start(), { once: true }); }
    // anclas internas con el mismo desplazamiento suave
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || a.target) return;
      const u = new URL(a.href, location.href);
      if (u.pathname !== location.pathname || !u.hash || u.hash === '#') return;
      const destino = document.querySelector(u.hash);
      if (!destino) return;
      e.preventDefault();
      setTimeout(() => lenis.scrollTo(destino, { duration: 1.4 }), cortina && cortina.classList.contains('abierta') ? 450 : 0);
      history.pushState(null, '', u.hash);
    });
  }

  // La barra se vuelve sólida al bajar
  const claras = [...document.querySelectorAll('.claro')];
  const solida = () => {
    if (!nav) return;
    nav.classList.toggle('solida', window.scrollY > 40 || document.body.classList.contains('sin-apertura'));
    // sobre una sección clara el velo se aclara y el menú pasa a negro
    nav.classList.toggle('sobre-claro', claras.some(c => { const r = c.getBoundingClientRect(); return r.top <= 38 && r.bottom >= 38; }));
  };
  solida();
  window.addEventListener('scroll', solida, { passive: true });

  // Menú móvil
  const estado = abre => { cortina.classList.toggle('abierta', abre); menu.setAttribute('aria-expanded', String(abre)); menu.setAttribute('aria-label', abre ? 'Cerrar menú' : 'Abrir menú'); document.body.classList.toggle('menu-abierto', abre); document.body.style.overflow = abre ? 'hidden' : ''; if (lenis) abre ? lenis.stop() : lenis.start(); };
  const cerrar = () => { if (cortina && cortina.classList.contains('abierta')) estado(false); };
  if (menu && cortina) {
    menu.addEventListener('click', () => estado(!cortina.classList.contains('abierta')));
    cortina.addEventListener('click', e => { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  }
  // Menú vivo: la luz del fondo toma el color de la marca que se señala y sigue
  // al puntero muy despacio
  if (cortina) {
    const actual = cortina.querySelector('[aria-current="page"]');
    const base = (actual && actual.closest('[data-luz]')) ? actual.closest('[data-luz]').dataset.luz : '#f2002a';
    const pone = c => cortina.style.setProperty('--luz', c);
    const señala = e => { const el = e.target.closest && e.target.closest('[data-luz]'); pone(el ? el.dataset.luz : base); };
    pone(base);
    cortina.addEventListener('pointerover', señala);
    cortina.addEventListener('focusin', señala);
    cortina.addEventListener('pointermove', e => {
      cortina.style.setProperty('--px', ((e.clientX / innerWidth - .5) * 8).toFixed(2) + 'vw');
      cortina.style.setProperty('--py', ((e.clientY / innerHeight - .5) * 8).toFixed(2) + 'vh');
    });
  }

  // Portada del Inicio: entrada del titular, texto al bajar y marcas ligadas al scroll
  const titular = document.querySelector('.titular');
  if (titular) {
    let listo = false;
    const portadaEl = titular.closest('[data-portada]');
    // el texto de complemento y los botones aparecen solos poco después del titular
    const anima = () => { if (!listo) { listo = true; titular.classList.add('anima'); titular.dispatchEvent(new Event('entra')); if (portadaEl) setTimeout(() => portadaEl.classList.add('lista'), 2500); } };
    // Si hay pantalla de carga, el titular entra cuando la figura explota
    const fuentes = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('900 100px "Inter Tight"'), document.fonts.load('800 100px "Inter Tight"')]).catch(() => null) : Promise.resolve();
    const tras = () => fuentes.then(anima);
    if (document.documentElement.classList.contains('cargando')) { document.addEventListener('carga-explota', () => setTimeout(tras, 420), { once: true }); document.addEventListener('carga-fin', tras, { once: true }); setTimeout(anima, 15000); }
    else { tras(); setTimeout(anima, 1400); }
    // Al terminar la entrada, el titular queda "vivo": respira y el degradado fluye
    const ultima = titular.querySelector('.l4 > span');
    let vivo = false;
    const despierta = () => { if (!vivo) { vivo = true; titular.classList.add('vivo'); } };
    if (ultima) ultima.addEventListener('animationend', e => { if (e.animationName === 'tit-peso') despierta(); });
    titular.addEventListener('animationstart', () => setTimeout(despierta, 3700), { once: true });
  }
  const lineas = [...document.querySelectorAll('.titular .l')];
  const sinMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Como en Palomino: cada línea llega desde un lado mientras sube tras su máscara,
  // no se detiene del todo (sigue derivando muy lento) y al bajar las líneas se
  // separan en horizontal: la primera hacia la derecha, la última hacia la izquierda.
  if (lineas.length && !sinMov) {
    const lado = [-1, 1, -1, 1];            // de dónde entra cada línea
    const abre = [.22, .07, -.06, -.16];     // separación por píxel de scroll
    const tarda = [0, .1, .95, 1.05];          // primero "Construir afición.", luego "Impulsar el juego." 
    const expo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
    let t0 = null;
    if (titular) titular.addEventListener('entra', () => { t0 = performance.now(); }, { once: true });
    const mueve = now => {
      const y = window.scrollY, vw = window.innerWidth / 100;
      if (y < window.innerHeight * 1.8) {
        const t = t0 === null ? 0 : (now - t0) / 1000;
        lineas.forEach((l, i) => {
          const p = Math.max(0, t - tarda[i]) / 1.75;
          const llega = lado[i] * 14 * vw * (1 - expo(p));              // barrido de entrada
          const deriva = -lado[i] * 1.4 * vw * Math.sin(t / 8);          // sigue, muy lento
          l.style.transform = `translate3d(${(llega + deriva + y * abre[i]).toFixed(1)}px, 0, 0)`;
        });
      }
      requestAnimationFrame(mueve);
    };
    requestAnimationFrame(mueve);
  }
  const portada = document.querySelector('[data-portada]');
  const marq = document.querySelector('[data-marquesina]');
  if (portada || marq) {
    let pendiente = false;
    const tick = () => {
      pendiente = false;
      const y = window.scrollY;
      if (portada) portada.classList.toggle('bajo', y > window.innerHeight * .12);
      if (marq) {
        const g = marq.querySelector('.grupo');
        const w = g ? g.getBoundingClientRect().width : 0;
        if (w) marq.style.transform = `translate3d(${-((y * .3) % w)}px, 0, 0)`;
      }
    };
    window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(tick); } }, { passive: true });
    tick();
  }

  // Recorrido por el ecosistema: la escena fija cambia de foto y de color poco a
  // poco según el panel que se lee (sin cortes: el color se mezcla en el último
  // tramo de cada panel hacia el del siguiente, como nynjfwc26.com).
  const rec = document.querySelector('[data-recorrido]');
  if (rec) {
    const paneles = [...rec.querySelectorAll('.rec-panel')];
    const medios = [...rec.querySelectorAll('.rec-medio')];
    const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
    const cols = paneles.map(p => rgb(p.dataset.color || '#f2002a'));
    const med = paneles.map(p => +p.dataset.medio || 0);
    const kt = paneles.map(p => p.dataset.tinteK ? +p.dataset.tinteK : 1);
    const kv = paneles.map(p => p.dataset.veloK ? +p.dataset.veloK : 1);
    const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const video = rec.querySelector('.rec-medio video');
    let pend = false, enVista = false;
    const abre = document.querySelector('.rec-abre');
    // el titular de apertura entra cuando su pantalla está a la vista
    if (abre && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { abre.classList.add('entra'); io.disconnect(); } }, { threshold: .5, rootMargin: '0px 0px -22% 0px' });
      io.observe(abre.querySelector('h2'));
    } else if (abre) abre.classList.add('entra');
    // la salida del titular sigue al scroll con inercia, para que se sienta suave
    let saleVal = 0, saleMeta = 0, saleGira = false;
    const saleAnima = () => {
      saleVal += (saleMeta - saleVal) * (lenis ? .2 : .1);
      if (Math.abs(saleMeta - saleVal) < .001) saleVal = saleMeta;
      abre.style.setProperty('--sale', saleVal.toFixed(4));
      if (saleVal !== saleMeta) requestAnimationFrame(saleAnima); else saleGira = false;
    };
    const pinta = () => {
      pend = false;
      if (abre) {
        // 0 mientras se lee; llega a 1 antes de que el siguiente título entre a la pantalla
        const a = abre.getBoundingClientRect(), viaje = a.height - innerHeight;
        saleMeta = sinMov ? 0 : suave(.25, 1, -a.top / Math.max(1, viaje));
        if (!saleGira) { saleGira = true; requestAnimationFrame(saleAnima); }
      }
      const r = rec.getBoundingClientRect();
      enVista = r.top < innerHeight && r.bottom > 0;
      rec.classList.toggle('en-vista', enVista);
      if (video) { if (enVista && !sinMov && video.paused) video.play().catch(() => {}); else if (!enVista && !video.paused) video.pause(); }
      if (!enVista) return;
      const c = innerHeight * .5;
      let i = paneles.findIndex(p => { const b = p.getBoundingClientRect(); return b.top <= c && b.bottom > c; });
      if (i < 0) i = paneles[0].getBoundingClientRect().top > c ? 0 : paneles.length - 1;
      const b = paneles[i].getBoundingClientRect();
      const f = (c - b.top) / b.height;
      const j = Math.min(i + 1, paneles.length - 1);
      const t = j === i ? 0 : suave(.6, 1, f);
      const col = cols[i].map((v, k) => Math.round(v + (cols[j][k] - v) * t));
      rec.style.setProperty('--tinte', `rgb(${col.join(',')})`);
      rec.style.setProperty('--tinte-k', (kt[i] + (kt[j] - kt[i]) * t).toFixed(3));
      rec.style.setProperty('--velo-k', (kv[i] + (kv[j] - kv[i]) * t).toFixed(3));
      const op = new Array(medios.length).fill(0);
      op[med[i]] += 1 - t; op[med[j]] += t;
      medios.forEach((m, k) => { m.style.opacity = Math.min(1, op[k]).toFixed(3); });
      // ruido discreto en las introducciones; se pierde al bajar a la primera marca
      const grano = paneles[i].classList.contains('rec-intro') && !paneles[i].classList.contains('rec-vive') ? 1 - suave(.25, 1, f) : 0;
      rec.style.setProperty('--grano', grano.toFixed(3));
      // entre pantallas la escena pasa por negro: al final de cada introducción se
      // oscurece antes de que llegue la pista, y al inicio de la siguiente se aclara
      const esIntro = paneles[i].classList.contains('rec-intro');
      let negro = 0;
      if (esIntro) negro = Math.max(i > 0 ? 1 - suave(0, .12, f) : 0, suave(.62, .95, f));
      else negro = 1;
      rec.style.setProperty('--negro-k', negro.toFixed(3));
      // el titular de la introducción pasa a peso ligero unos segundos después de llegar
      if (paneles[i].classList.contains('rec-intro') && !paneles[i].dataset.ligera && b.top <= innerHeight * .2) {
        paneles[i].dataset.ligera = '1';
        const p = paneles[i];
        p.classList.add('entra');
        setTimeout(() => p.classList.add('color'), sinMov ? 0 : 1700);
        setTimeout(() => p.classList.add('ligera'), sinMov ? 0 : 2200);
      }
    };
    // Pistas: cada marca tiene dos pantallas (la marca y el papel de PRODI) que pasan
    // en horizontal; entre marcas el scroll es vertical, con fundido sin cortes. El
    // movimiento sigue al scroll con inercia y cada capa corre a su propio ritmo.
    const ancho = window.matchMedia('(min-width: 861px)');
    const pistas = [...rec.querySelectorAll('[data-pista]')].map(el => ({
      el, fila: el.querySelector('.rec-fila'), slides: [...el.querySelectorAll('.rec-slide')],
      nav: [...el.querySelectorAll('.rec-nav li')], nv: el.querySelector('.rec-nav'), vista: el.querySelector('.rec-vista'), video: el.querySelector('.rs-video'), val: 0, meta: 0, dentro: false, cambio: false
    }));
    let pistaGira = false;
    // cifras que cuentan hacia arriba cuando llega su pantalla (los años parten de unos
    // años antes; lo que no es número, como "Gratis" o "Marca", se queda igual)
    const cuenta = el => {
      const fin = el.dataset.fin || el.textContent; el.dataset.fin = fin;
      const m = fin.match(/^([^\d]*)([\d][\d.,]*)(.*)$/s);
      if (!m || sinMov) { el.textContent = fin; return; }
      const coma = m[2].includes(','), n = parseFloat(m[2].replace(/,/g, ''));
      const desde = (!coma && n >= 1900 && n <= 2100) ? n - 28 : 0;
      const t0 = performance.now(), dur = 2100 + Math.min(600, String(Math.round(n)).length * 120);
      cancelAnimationFrame(el._c);
      const paso = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        const v = Math.round(desde + (n - desde) * e);
        el.textContent = m[1] + (coma ? v.toLocaleString('en-US') : v) + m[3];
        if (p < 1) el._c = requestAnimationFrame(paso);
      };
      el._c = requestAnimationFrame(paso);
    };
    // pantalla activa: entra su contenido y sus cifras cuentan
    const marcaActiva = (sl, on) => {
      if (sl.classList.contains('activa') === on) return;
      sl.classList.toggle('activa', on);
      // cuentan solas una vez por visita a la marca (no se reinician con el vaivén del scroll)
      if (on && !sl.dataset.contado) { sl.dataset.contado = '1'; sl.querySelectorAll('.rs-num b, .rs-cifras b').forEach((b, k) => setTimeout(() => cuenta(b), 200 + k * 160)); }
    };
    // video de la marca: empieza con la foto y arranca un segundo después de llegar
    const marcaVideo = (P, on) => {
      const v = P.video; if (!v || sinMov || P.vidOn === on) return;
      P.vidOn = on; clearTimeout(v._t);
      const espera = v.closest('.rs-directo') ? 0 : 1000;
      if (on) v._t = setTimeout(() => { v.play().then(() => v.classList.add('lista')).catch(() => {}); }, espera);
      else v._t = setTimeout(() => v.pause(), 1200);
    };
    rec.querySelectorAll('.rs-video').forEach(v => v.addEventListener('playing', () => v.classList.add('lista')));
    const pistaPinta = () => {
      let sigue = false;
      pistas.forEach(P => {
        const n = P.slides.length;
        P.val += (P.meta - P.val) * (lenis ? .16 : .075);
        if (Math.abs(P.meta - P.val) < .0005) P.val = P.meta; else sigue = true;
        P.cambio = false;
        P.fila.style.transform = `translate3d(${(-P.val * innerWidth).toFixed(1)}px, 0, 0)`;
        P.slides.forEach((sl, k) => {
          const d = k - P.val, a = Math.min(1, Math.abs(d));
          sl.style.setProperty('--d', d.toFixed(4));
          sl.style.setProperty('--a', a.toFixed(4));
          marcaActiva(sl, a < .32 && P.dentro);
        });
        marcaVideo(P, P.video && P.video.closest('.rs-directo') ? P.visible : P.dentro);
        const on = Math.round(P.val);
        P.nav.forEach((li, k) => li.classList.toggle('on', k === on));
        if (P.nv) P.nv.style.setProperty('--avance', (P.val / Math.max(1, n - 1)).toFixed(4));
      });
      if (sigue) requestAnimationFrame(pistaPinta); else pistaGira = false;
    };
    const pistaMide = () => {
      if (!ancho.matches) return;
      pistas.forEach(P => {
        const n = P.slides.length, r = P.el.getBoundingClientRect();
        // la marca solo se activa cuando la pista ya llegó (no mientras entra o sale)
        const dentro = r.top < innerHeight * .12 && r.bottom > innerHeight * .88;
        if (dentro !== P.dentro) { P.dentro = dentro; P.cambio = true; P.el.classList.toggle('dentro', dentro); }
        P.visible = r.top < innerHeight && r.bottom > 0;
        if (!P.visible) P.slides.forEach(sl => delete sl.dataset.contado);
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        // entre marcas no hay desplazamiento completo: la que se va se queda casi en su
        // lugar (deriva lenta hacia arriba) y se desvanece, y la que llega aparece
        // encima desde un poco más abajo; es un fundido, sin cambio brusco de dirección
        const vh = innerHeight, v = P.vista;
        const entra = Math.min(1, Math.max(0, r.top / vh));
        const sale = Math.min(1, Math.max(0, (vh - r.bottom) / vh));
        const dy = (sale - entra) * vh * .78;
        const op = (1 - suave(.05, .8, entra)) * (1 - suave(.2, .95, sale));
        v.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
        v.style.opacity = op.toFixed(3);
        // horizontal solo a la mitad del recorrido de la pista: antes y después hay
        // una pausa larga para leer y para que el cambio de dirección no maree
        P.meta = suave(.34, .7, p) * (n - 1);
      });
      if (!pistaGira) { pistaGira = true; requestAnimationFrame(pistaPinta); }
    };
    // en móvil van una debajo de otra: los elementos entran al aparecer
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (!ancho.matches) { if (!e.isIntersecting) delete e.target.dataset.contado; marcaActiva(e.target, e.isIntersecting); } }), { threshold: .3 });
      pistas.forEach(P => P.slides.forEach(sl => io.observe(sl)));
      const iov = new IntersectionObserver(es => es.forEach(e => { if (!ancho.matches) { const P = pistas.find(x => x.vista === e.target); if (P) marcaVideo(P, e.isIntersecting); } }), { threshold: .4 });
      pistas.forEach(P => { if (P.video) iov.observe(P.vista); });
    }
    // papel de PRODI ⇄ cifras: alternan solos mientras la marca está activa
    const rotas = [...rec.querySelectorAll('.rs-rota')].map(el => ({ el, sl: el.closest('.rec-slide'), tabs: [...el.querySelectorAll('.rs-tabs button')], panes: [...el.querySelectorAll('.rs-pane')], barra: el.querySelector('.rs-tabs'), i: 0, t: 0, quieto: false }));
    const pon = (R, i) => { R.i = i; R.t = 0; R.tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); }); R.panes.forEach((p, k) => p.classList.toggle('on', k === i)); };
    rotas.forEach(R => {
      R.tabs.forEach((b, k) => b.addEventListener('click', () => pon(R, k)));
      R.el.addEventListener('pointerenter', () => { R.quieto = true; });
      R.el.addEventListener('pointerleave', () => { R.quieto = false; });
    });
    const DUR = [7, 5];
    let rotaAntes = performance.now();
    const rotaPaso = now => {
      const dt = Math.min(.1, (now - rotaAntes) / 1000); rotaAntes = now;
      rotas.forEach(R => {
        if (!R.sl.classList.contains('activa')) { if (R.i || R.t) pon(R, 0); R.barra.style.setProperty('--p', 0); return; }
        if (!R.quieto && !sinMov) R.t += dt;
        const d = DUR[R.i] || 6;
        if (R.t >= d) pon(R, (R.i + 1) % R.panes.length);
        R.barra.style.setProperty('--p', (R.t / d).toFixed(3));
      });
      requestAnimationFrame(rotaPaso);
    };
    if (rotas.length) requestAnimationFrame(rotaPaso);
    // Encuadre al soltar: si el scroll se detiene a medio camino dentro del carrusel,
    // se acomoda solo en la pantalla más cercana (la marca o el papel de PRODI), o en
    // la marca anterior o siguiente si quedó en el fundido entre dos marcas
    if (lenis) {
      let quieto = null, encuadrando = false, dir = 1;
      // paradas: la marca y el papel de PRODI de cada pista; al soltar, siempre se va a
      // la siguiente parada en la dirección del scroll (si apenas te moviste, regresa)
      const paradas = () => {
        const y = window.scrollY, vh = innerHeight, out = [];
        pistas.forEach(P => { const T = P.el.getBoundingClientRect().top + y, R = P.el.offsetHeight - vh; out.push(T + .17 * R, T + .84 * R); });
        return out;
      };
      const destino = () => {
        if (!ancho.matches) return null;
        const y = window.scrollY, vh = innerHeight, ps = paradas();
        if (!ps.length) return null;
        // entrando desde la introducción: si ya se asoma la primera marca, se completa
        if (y < ps[0]) return (dir > 0 && y > ps[0] - vh * 1.1) ? ps[0] : null;
        if (y > ps[ps.length - 1]) return null;
        let k = 0; while (k < ps.length - 1 && ps[k + 1] <= y) k++;
        const a = ps[k], b = ps[k + 1]; if (b === undefined) return null;
        const f = (y - a) / (b - a);
        if (f < .02 || f > .98) return null;
        return (dir > 0 ? f > .08 : f > .92) ? b : a;
      };
      lenis.on('scroll', e => {
        if (encuadrando) return;
        if (e && e.direction) dir = e.direction;
        clearTimeout(quieto);
        quieto = setTimeout(() => {
          const d = destino();
          if (d === null || Math.abs(d - window.scrollY) < 4) return;
          encuadrando = true;
          lenis.scrollTo(d, { duration: 1, easing: x => 1 - Math.pow(1 - x, 3), onComplete: () => { encuadrando = false; } });
          setTimeout(() => { encuadrando = false; }, 1400);
        }, 140);
      });
    }
    const pinta0 = pinta;
    const pide = () => { if (!pend) { pend = true; requestAnimationFrame(() => { pinta0(); pistaMide(); }); } };
    ancho.addEventListener('change', () => { pistas.forEach(P => { P.fila.style.transform = ''; P.vista.style.removeProperty('--pan'); P.vista.style.transform = ''; P.vista.style.opacity = ''; P.slides.forEach(sl => { sl.style.removeProperty('--d'); sl.style.removeProperty('--a'); if (!ancho.matches) sl.classList.add('activa'); }); }); pide(); });
    addEventListener('scroll', pide, { passive: true });
    addEventListener('resize', pide);
    pinta(); pistaMide();
  }

  // Texto de la portada: se parte en renglones para que suba uno por uno tras su máscara
  const intro = document.querySelector('.portada-txt .t-intro');
  if (intro) {
    const texto = intro.textContent.trim().replace(/\s+/g, ' ');
    const parte = () => {
      intro.textContent = '';
      const ws = texto.split(' ').map((w, k) => { const e = document.createElement('span'); e.textContent = w; intro.append(e); if (k < texto.split(' ').length - 1) intro.append(' '); return e; });
      const filas = [];
      ws.forEach(e => { const t = e.offsetTop; const f = filas[filas.length - 1]; if (f && Math.abs(f.t - t) < 4) f.w.push(e.textContent); else filas.push({ t, w: [e.textContent] }); });
      intro.textContent = '';
      filas.forEach((f, k) => { const l = document.createElement('span'); l.className = 'lin'; l.style.setProperty('--k', k); const i = document.createElement('span'); i.textContent = f.w.join(' '); l.append(i); intro.append(l, ' '); });
      intro.classList.add('partido');
    };
    const listo = () => { try { parte(); } catch (e) { intro.textContent = texto; } };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(listo);
    let ancho = innerWidth, espera;
    addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; clearTimeout(espera); espera = setTimeout(listo, 200); });
  }

  // Del plano a la tribuna: la línea avanza con el scroll y cada paso aparece al alcanzarlo
  const ciclo = document.querySelector('[data-ciclo]');
  if (ciclo) {
    const pasos = [...ciclo.querySelectorAll('.paso')];
    const vertical = window.matchMedia('(max-width: 1100px)');
    let pendC = false;
    const avanza = () => {
      pendC = false;
      const vh = innerHeight;
      let p;
      if (vertical.matches) {
        const r = ciclo.getBoundingClientRect();
        p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .2)));
      } else {
        // escritorio: la sección está fija; la línea avanza con el scroll dentro de ella
        const sec = ciclo.closest('[data-papel]'), r = sec.getBoundingClientRect();
        p = Math.min(1, Math.max(0, (-r.top - vh * .15) / ((r.height - vh) * .72)));
      }
      if (sinMov) p = 1;
      ciclo.style.setProperty('--avance', p.toFixed(4));
      pasos.forEach((el, k) => el.classList.toggle('ve', p > (vertical.matches ? k / pasos.length : k / pasos.length * .92) + .015));
    };
    addEventListener('scroll', () => { if (!pendC) { pendC = true; requestAnimationFrame(avanza); } }, { passive: true });
    addEventListener('resize', avanza);
    avanza();
  }

  // Video de apertura: aparece con opacidad solo cuando ya reproduce.
  // Con "reducir movimiento" activado no arranca solo y se queda el póster.
  const video = document.querySelector('video[data-hero]');
  if (video) {
    const marca = () => video.classList.add('lista');
    video.addEventListener('playing', marca);
    if (!video.paused && video.readyState >= 3) marca();
    // no arranca hasta que llegas (su mejor cuadro es el inicial): con la pantalla de
    // carga, al explotar; sin ella, de inmediato. Mientras, se ve su primer cuadro.
    const arranca = () => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; try { video.currentTime = 0; } catch (e) {} video.play().catch(() => {}); };
    if (raiz.classList.contains('cargando')) { document.addEventListener('carga-explota', arranca, { once: true }); document.addEventListener('carga-fin', () => { if (video.paused) arranca(); }, { once: true }); }
    else arranca();
  }

  // Contacto: el prototipo no envía datos hasta definir el servicio de la división
  const form = document.querySelector('[data-contacto]');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const aviso = form.querySelector('.aviso');
      if (aviso) aviso.textContent = 'Prototipo: el formulario todavía no envía datos.';
    });
  }
})();
