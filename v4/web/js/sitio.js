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
    // Ecosistema: las tarjetas entran una por una al llegar
    const eco = document.querySelector('[data-eco]');
    if (eco) { if ('IntersectionObserver' in window) { const ie = new IntersectionObserver(es => { if (es[0].isIntersecting) { eco.classList.add('entra'); ie.disconnect(); } }, { threshold: .2, rootMargin: '0px 0px -12% 0px' }); ie.observe(eco); } else eco.classList.add('entra'); }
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
      const grano = paneles[i].classList.contains('rec-intro') ? 1 - suave(.25, 1, f) : 0;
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
    // Pistas: una sola pantalla por marca. Al llegar, el título y su texto alternan solos
    // con la misión y el papel de PRODI, y la cifra grande pasa por sus indicadores: quien
    // se detiene ve todo; quien sigue bajando pasa rápido. Entre marcas, fundido vertical.
    const ancho = window.matchMedia('(min-width: 861px)');
    const pistas = [...rec.querySelectorAll('[data-pista]')].map(el => ({
      el, fila: el.querySelector('.rec-fila'), slides: [...el.querySelectorAll('.rec-slide')],
      nav: [...el.querySelectorAll('.rec-nav li')], nv: el.querySelector('.rec-nav'), vista: el.querySelector('.rec-vista'), video: el.querySelector('.rs-video'), val: 0, meta: 0, dentro: false, cambio: false
    }));
    let pistaGira = false, pausaEncuadre = 0;
    // los pósters de los videos se cargan cuando la marca está cerca, no al abrir la página
    const ponPoster = P => { const v = P.video; if (v && v.dataset.poster && !v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); };
    // con teclado: al enfocar algo dentro de una marca, el scroll lleva a su pantalla
    pistas.forEach(P => P.slides.forEach(sl => sl.addEventListener('focusin', () => {
      if (!ancho.matches) return;
      const vh = innerHeight, T = P.el.getBoundingClientRect().top + window.scrollY, R = P.el.offsetHeight - vh;
      const y = T + .5 * R;
      pausaEncuadre = performance.now() + 1600;
      setTimeout(() => { if (lenis) lenis.scrollTo(y, { duration: .8, force: true, lock: true }); else window.scrollTo(0, y); }, 60);
    })));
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
    // alternancia: cada pocos segundos cambia el texto (marca ⇄ misión y papel de PRODI)
    // y la cifra grande pasa al siguiente indicador, que cuenta hacia arriba al aparecer
    const PASO = 4600;
    pistas.forEach(P => { P.ts = [...P.el.querySelectorAll('.rs-t')]; P.ns = [...P.el.querySelectorAll('.rs-n')]; P.k = 0; });
    const muestra = (P, k) => {
      P.k = k;
      const t = P.ts.length ? k % P.ts.length : 0, n = P.ns.length ? k % P.ns.length : 0;
      P.ts.forEach((el, j) => el.classList.toggle('on', j === t));
      P.ns.forEach((el, j) => { const on = j === n; if (on && !el.classList.contains('on')) { const b = el.querySelector('b'); if (b) setTimeout(() => cuenta(b), 150); } el.classList.toggle('on', on); });
      P.nav.forEach((li, j) => li.classList.toggle('on', j === t));
      // con la misión aparecen, abajo a la derecha, los demás indicadores (y cuentan)
      const sl = P.slides[0], mision = t === 1;
      if (sl && mision && !sl.classList.contains('mision')) sl.querySelectorAll('.rs-cifras b').forEach((b, j) => setTimeout(() => cuenta(b), 300 + j * 140));
      if (sl) sl.classList.toggle('mision', mision);
    };
    const alterna = (P, on) => {
      clearTimeout(P.tAlt); clearInterval(P.iAlt);
      if (on) {
        if (sinMov) return;
        P.tAlt = setTimeout(() => { muestra(P, P.k + 1); P.iAlt = setInterval(() => muestra(P, P.k + 1), PASO); }, PASO);
      } else P.tAlt = setTimeout(() => muestra(P, 0), 700);
    };
    // pantalla activa: entra su contenido, cuenta su primera cifra y empieza a alternar
    const marcaActiva = (sl, on) => {
      if (sl.classList.contains('activa') === on) return;
      sl.classList.toggle('activa', on);
      const P = pistas.find(x => x.slides.includes(sl));
      if (on) { const b = sl.querySelector('.rs-n.on b'); if (b) setTimeout(() => cuenta(b), 200); }
      if (P) alterna(P, on);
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
        P.cambio = false;
        P.slides.forEach(sl => marcaActiva(sl, P.llega));
        marcaVideo(P, P.video && P.video.closest('.rs-directo') ? P.visible : P.dentro);
      });
      if (sigue) requestAnimationFrame(pistaPinta); else pistaGira = false;
    };
    const pistaMide = () => {
      if (!ancho.matches) return;
      pistas.forEach(P => {
        const r = P.el.getBoundingClientRect();
        // la marca solo se activa cuando la pista ya llegó (no mientras entra o sale)
        const dentro = r.top < innerHeight * .12 && r.bottom > innerHeight * .88;
        if (dentro !== P.dentro) { P.dentro = dentro; P.cambio = true; P.el.classList.toggle('dentro', dentro); }
        P.visible = r.top < innerHeight && r.bottom > 0;
        // la entrada de los textos arranca cuando la marca va a medio camino, no cuando ya llegó
        P.llega = r.top < innerHeight * .5 && r.bottom > innerHeight * .5;
        if (r.top < innerHeight * 2.5 && r.bottom > -innerHeight) ponPoster(P);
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
      });
      if (!pistaGira) { pistaGira = true; requestAnimationFrame(pistaPinta); }
    };
    // en móvil van una debajo de otra: los elementos entran al aparecer
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (!ancho.matches) { if (!e.isIntersecting) delete e.target.dataset.contado; marcaActiva(e.target, e.isIntersecting); } }), { threshold: .3 });
      pistas.forEach(P => P.slides.forEach(sl => io.observe(sl)));
      const iov = new IntersectionObserver(es => es.forEach(e => { if (!ancho.matches) { const P = pistas.find(x => x.vista === e.target); if (P) marcaVideo(P, e.isIntersecting); } }), { threshold: .4 });
      pistas.forEach(P => { if (P.video) iov.observe(P.vista); });
      const iop = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const P = pistas.find(x => x.vista === e.target); if (P) ponPoster(P); } }), { rootMargin: '150% 0px' });
      pistas.forEach(P => iop.observe(P.vista));
    }
    // Encuadre al soltar: si el scroll se detiene a medio camino dentro del carrusel,
    // se acomoda solo en la pantalla más cercana (la marca o el papel de PRODI), o en
    // la marca anterior o siguiente si quedó en el fundido entre dos marcas
    if (lenis) {
      let quieto = null, dir = 1, ultimaRueda = 0, inicioGesto = 0;
      // la cintilla de marcas: parada al bajar desde la portada (completa al pie de la pantalla)
      const banda = document.querySelector('[data-banda]');
      const paradaBanda = () => { if (!banda || !ancho.matches) return null; return banda.getBoundingClientRect().bottom + window.scrollY - innerHeight; };
      // paradas: el centro de cada marca; al soltar, siempre se va a la siguiente
      // parada en la dirección del scroll (si apenas te moviste, regresa)
      const paradas = () => {
        const y = window.scrollY, vh = innerHeight, out = [];
        pistas.forEach(P => { const T = P.el.getBoundingClientRect().top + y, R = P.el.offsetHeight - vh; out.push(T + .5 * R); });
        return out;
      };
      const destino = y => {
        if (!ancho.matches) return null;
        const vh = innerHeight, ps = paradas();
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
      // con rueda o trackpad: al soltar se cambia el destino de la misma inercia hacia la
      // parada (sin frenar y volver a arrancar); se decide con el punto donde iba a quedar
      const encuadra = () => {
        if (performance.now() < pausaEncuadre) return;
        // si en un mismo gesto se baja desde antes de la cintilla, el scroll se detiene en ella
        const B = paradaBanda(), yt = lenis.targetScroll;
        // el estadio: si se suelta cerca, queda a pantalla completa
        const estS = document.querySelector('[data-estadio]');
        if (estS && ancho.matches) { const E = estS.getBoundingClientRect().top + window.scrollY; if (Math.abs(yt - E) < innerHeight * .55 && Math.abs(yt - E) > 4) { lenis.scrollTo(E, { lerp: .075 }); return; } }
        if (B !== null && dir > 0 && inicioGesto < B - 8 && yt > innerHeight * .12 && yt < B + innerHeight * 1.7 && Math.abs(yt - B) > 4) { lenis.scrollTo(B, { lerp: .075 }); return; }
        const y = yt, d = destino(y);
        if (d === null || Math.abs(d - y) < 4) return;
        lenis.scrollTo(d, { lerp: .075 });
      };
      addEventListener('wheel', e => {
        if (Math.abs(e.deltaY) > .5) dir = e.deltaY > 0 ? 1 : -1;
        if (performance.now() - ultimaRueda > 320) inicioGesto = window.scrollY;
        ultimaRueda = performance.now();
        clearTimeout(quieto); quieto = setTimeout(encuadra, 110);
      }, { passive: true });
      // con teclado o barra: el encuadre espera a que el scroll se detenga
      lenis.on('scroll', e => {
        if (performance.now() - ultimaRueda < 700) return;
        if (e && e.direction) dir = e.direction;
        clearTimeout(quieto);
        quieto = setTimeout(() => {
          if (performance.now() < pausaEncuadre || performance.now() - ultimaRueda < 700) return;
          const d = destino(window.scrollY);
          if (d === null || Math.abs(d - window.scrollY) < 4) return;
          pausaEncuadre = performance.now() + 1200;
          lenis.scrollTo(d, { duration: 1, easing: x => 1 - Math.pow(1 - x, 3) });
        }, 160);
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

  // Nuevo Estadio Atlas: video de YouTube de fondo, sin sonido y en loop. Con "Ver video"
  // se van los textos y arranca desde el inicio con sonido; "Cerrar" regresa al fondo.
  const est = document.querySelector('[data-estadio]');
  if (est) {
    const id = est.dataset.yt, inicio = +est.dataset.inicio || 0;
    const btnPlay = est.querySelector('.ev-play'), btnPausa = est.querySelector('.ev-pausa'), btnCerrar = est.querySelector('.ev-cerrar');
    let player = null, listo = false, conSonido = false, visible = false, pedido = false, muestraT = 0;
    // subtítulos apagados
    const sinSubs = () => { try { player.unloadModule('captions'); player.unloadModule('cc'); } catch (e) {} };
    const fondo = () => { if (!player || !listo) return; if (conSonido) return; player.mute(); if (visible && !sinMov) player.playVideo(); else player.pauseVideo(); };
    const crea = () => {
      if (player || !window.YT || !window.YT.Player) return;
      player = new window.YT.Player(est.querySelector('[data-yt-player]'), {
        videoId: id, host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: sinMov ? 0 : 1, mute: 1, controls: 0, cc_load_policy: 0, loop: 1, playlist: id, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, disablekb: 1, fs: 0, start: inicio },
        events: {
          onReady: () => { listo = true; const f = player.getIframe(); f.setAttribute('title', 'Video del Nuevo Estadio Atlas'); f.setAttribute('tabindex', '-1'); sinSubs(); fondo(); },
          onStateChange: e => {
            // el reproductor se muestra solo cuando ya corre (sus controles de carga no se asoman)
            clearTimeout(muestraT);
            if (e.data === 1) { sinSubs(); muestraT = setTimeout(() => est.classList.add('yt-listo'), conSonido ? 3000 : 450); }
            else if (!conSonido && (e.data === 3 || e.data === -1)) est.classList.remove('yt-listo');
            if (e.data === 0) { if (conSonido) cierra(); else { player.seekTo(inicio, true); player.playVideo(); } }
          }
        }
      });
    };
    const carga = () => {
      if (pedido) return; pedido = true;
      const previo = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (previo) previo(); crea(); };
      if (window.YT && window.YT.Player) crea();
      else { const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true; document.head.appendChild(sc); }
    };
    const abre = () => {
      carga(); conSonido = true; est.classList.add('reproduce'); est.classList.remove('yt-listo'); // la foto cubre el salto al inicio
      const va = () => { if (!listo) { setTimeout(va, 150); return; } player.seekTo(0, true); player.unMute(); player.setVolume(100); player.playVideo(); };
      va(); btnPausa.textContent = 'Pausa'; setTimeout(() => btnCerrar.focus({ preventScroll: true }), 500);
    };
    const cierra = () => {
      conSonido = false; est.classList.remove('reproduce', 'yt-listo');
      if (listo) { player.mute(); player.seekTo(inicio, true); }
      fondo(); btnPlay.focus({ preventScroll: true });
    };
    btnPlay.addEventListener('click', abre);
    // un clic en el fondo (fuera de enlaces y botones) hace lo mismo que "Ver video"
    est.addEventListener('click', e => { if (conSonido || e.target.closest('a, button, .ev-controles, .ev-info > *')) return; abre(); });
    btnCerrar.addEventListener('click', cierra);
    btnPausa.addEventListener('click', () => { if (!listo) return; if (player.getPlayerState() === 1) { player.pauseVideo(); btnPausa.textContent = 'Seguir'; } else { player.playVideo(); btnPausa.textContent = 'Pausa'; } });
    est.addEventListener('keydown', e => { if (e.key === 'Escape' && conSonido) cierra(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) carga(); }), { rootMargin: '120% 0px' }).observe(est);
      // fuera de pantalla se pausa; si estaba con sonido, vuelve a su estado de fondo
      new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (!visible && conSonido) cierra(); else fondo(); }), { threshold: .15 }).observe(est);
    } else carga();
  }

  // Deporte · portada: fútbol, béisbol y golf se relevan de fondo cada pocos segundos;
  // el siguiente video se carga justo antes de entrar. El titular entra en escalón.
  const dh = document.querySelector('[data-dep-hero]');
  if (dh) {
    const vids = [...dh.querySelectorAll('.dh-fondo video')], marcas = [...dh.querySelectorAll('.dh-dep li')];
    let k = 0, tRel = 0;
    const prepara = v => { if (v.dataset.poster && !v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); if (v.preload === 'none') { v.preload = 'auto'; v.load(); } };
    const pon = j => {
      const v = vids[j]; prepara(v);
      v.currentTime = 0; v.play().catch(() => {});
      vids.forEach((x, i) => x.classList.toggle('on', i === j));
      marcas.forEach((m, i) => m.classList.toggle('on', i === j));
      vids.forEach((x, i) => { if (i !== j) setTimeout(() => { if (!x.classList.contains('on')) x.pause(); }, 1800); });
      prepara(vids[(j + 1) % vids.length]);
    };
    const sigue = () => { clearTimeout(tRel); if (sinMov) return; tRel = setTimeout(() => { k = (k + 1) % vids.length; pon(k); sigue(); }, 6500); };
    if (!sinMov) { vids[0].play().catch(() => {}); sigue(); }
    requestAnimationFrame(() => setTimeout(() => dh.classList.add('entra'), 150));
    // pasar el cursor por un deporte lo muestra de inmediato
    marcas.forEach((m, i) => m.addEventListener('mouseenter', () => { if (sinMov || i === k) return; k = i; pon(i); sigue(); }));
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { vids[k].play().catch(() => {}); sigue(); } else { clearTimeout(tRel); vids.forEach(v => v.pause()); } }), { threshold: .1 }).observe(dh);
  }
  // Deporte · capítulos de marca: su video se prepara al acercarse y corre solo mientras se ve
  document.querySelectorAll('[data-cap]').forEach(cap => {
    const v = cap.querySelector('video'); if (!v || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && v.dataset.poster && !v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); }), { rootMargin: '150% 0px' }).observe(cap);
    new IntersectionObserver(es => es.forEach(e => { if (sinMov) return; if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 }).observe(cap);
  });

  // Entradas generales: los elementos suben y aparecen al llegar, en orden dentro de su grupo
  const grupos = [
    '#papel .tt > *', '.etapas .etapa', '#ecosistema .tt > *', '.ev-info > *', '.imp .izq > *', '.imp .der li',
    '#presencia .tit', '.lugares li', '.marcador .m-tit', '.m-cifras li',
    '#alianzas .tt > *', '.formatos li', '#alianzas .bloque > .botones',
    '.contacto .izq > *', '.contacto .der', '.cierre .grid > *', '.pie .pie-marca', '.pie .col',
    '.cv-in > *', '.cv-num', '.det-papel > *', '.det-extra > *', '.det-fuera', '.ciu-cuatro li', '.ciu-fotos figure', '.ciu-tl li',
    '.sec .tt > *', '.marca-cap .info > *', '.marca-cap .media > *', '.datos li'
  ];
  const vistos = new Set();
  grupos.forEach(sel => {
    const porPadre = new Map();
    document.querySelectorAll(sel).forEach(el => {
      if (vistos.has(el) || el.closest('.rec, .rec-abre, .cortina, .portada, .banda-marcas')) return;
      vistos.add(el);
      const k = porPadre.get(el.parentNode) || 0; porPadre.set(el.parentNode, k + 1);
      el.classList.add('rv'); el.style.setProperty('--rd', (Math.min(k, 8) * .09).toFixed(2) + 's');
    });
  });
  // cifras que cuentan hacia arriba al aparecer (con decimales, comas, prefijos y unidades)
  const contar = el => {
    const fin = el.dataset.fin || el.textContent; el.dataset.fin = fin;
    const m = fin.match(/^([^\d]*)([\d][\d.,]*)(.*)$/s);
    if (!m || sinMov) { el.textContent = fin; return; }
    const coma = m[2].includes(','), dec = (m[2].split('.')[1] || '').length, n = parseFloat(m[2].replace(/,/g, ''));
    const desde = (!coma && !dec && n >= 1900 && n <= 2100) ? n - 28 : 0;
    const t0 = performance.now(), dur = 2000 + Math.min(700, String(Math.round(n)).length * 120);
    const paso = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = desde + (n - desde) * e;
      const txt = dec ? v.toFixed(dec) : (coma ? Math.round(v).toLocaleString('en-US') : String(Math.round(v)));
      el.textContent = m[1] + txt + m[3];
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  const cuentan = [...document.querySelectorAll('[data-cuenta]')];
  if ('IntersectionObserver' in window && !sinMov) {
    const ir = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('vis'); ir.unobserve(e.target);
      e.target.querySelectorAll('[data-cuenta]').forEach((c, k) => setTimeout(() => contar(c), 250 + k * 120));
      if (e.target.matches('[data-cuenta]')) setTimeout(() => contar(e.target), 250);
    }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(el => ir.observe(el));
    cuentan.filter(c => !c.closest('.rv')).forEach(c => ir.observe(c));
  } else document.querySelectorAll('.rv').forEach(el => el.classList.add('vis'));

  // Cierre: el formulario se queda fijo y la invitación final entra encima, sin otra sección larga
  const final = document.querySelector('[data-final]');
  if (final) {
    const cto = final.querySelector('.contacto-fijo'), cierre = final.querySelector('.cierre');
    const mide = () => { cto.style.setProperty('--tope', Math.min(0, innerHeight - cto.offsetHeight) + 'px'); };
    const cubre = () => { const r = cierre.getBoundingClientRect(), vh = innerHeight; const c = Math.min(1, Math.max(0, (vh - r.top) / vh)); cto.style.setProperty('--cubre', c.toFixed(3)); };
    mide(); cubre();
    addEventListener('resize', () => { mide(); cubre(); });
    addEventListener('scroll', () => requestAnimationFrame(cubre), { passive: true });
  }

  // Contacto: el prototipo no envía datos hasta definir el servicio de la división
  const form = document.querySelector('[data-contacto]');
  if (form) {
    // si se llega desde un botón de patrocinio, el motivo ya viene elegido (?motivo=patrocinios)
    const motivo = new URLSearchParams(location.search).get('motivo');
    if (motivo) { const r = form.querySelector(`input[name="motivo"][value="${CSS.escape(motivo)}"]`); if (r) r.checked = true; }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const aviso = form.querySelector('.aviso');
      if (aviso) aviso.textContent = 'Prototipo: el formulario todavía no envía datos.';
    });
  }
})();
