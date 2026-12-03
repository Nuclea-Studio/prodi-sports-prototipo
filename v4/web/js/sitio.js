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
    window.prodiLenis = lenis;   // lo usan secciones con su propio movimiento (p. ej. la bandera de Deporte)
    const corre = t => { lenis.raf(t); requestAnimationFrame(corre); };
    requestAnimationFrame(corre);
    // durante la pantalla de carga no se puede bajar
    if (raiz.classList.contains('cargando')) { lenis.stop(); document.addEventListener('carga-fin', () => lenis.start(), { once: true }); }
    // anclas internas con el mismo desplazamiento suave
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || a.target) return;
      const u = new URL(a.href, location.href);
      const misma = x => x.replace(/index\.html$/, '');
      if (misma(u.pathname) !== misma(location.pathname) || !u.hash || u.hash === '#') return;
      const destino = document.querySelector(u.hash);
      if (!destino) return;
      e.preventDefault();
      setTimeout(() => lenis.scrollTo(destino, { duration: 1.4 }), cortina && cortina.classList.contains('abierta') ? 450 : 0);
      history.pushState(null, '', u.hash);
    });
  }

  // La barra se vuelve sólida al bajar
  const claras = [...document.querySelectorAll('.claro, .nav-claro')];
  const solida = () => {
    if (!nav) return;
    nav.classList.toggle('solida', window.scrollY > 40 || document.body.classList.contains('sin-apertura'));
    // sobre una sección clara el velo se aclara y el menú pasa a negro
    nav.classList.toggle('sobre-claro', claras.some(c => { const r = c.getBoundingClientRect(); return r.top <= 38 && r.bottom >= 38; }));
  };
  solida();
  window.addEventListener('scroll', solida, { passive: true });

  // Menú móvil
  const atras = [...document.querySelectorAll('body > main, body > footer, body > .salto')];
  const estado = abre => { atras.forEach(el => { el.inert = abre; }); if (abre) setTimeout(() => { const a = cortina.querySelector('.c-princ a'); if (a) a.focus({ preventScroll: true }); }, 350); else if (cortina.contains(document.activeElement)) menu.focus({ preventScroll: true }); cortina.classList.toggle('abierta', abre); menu.setAttribute('aria-expanded', String(abre)); menu.setAttribute('aria-label', abre ? 'Cerrar menú' : 'Abrir menú'); document.body.classList.toggle('menu-abierto', abre); document.body.style.overflow = abre ? 'hidden' : ''; if (lenis) abre ? lenis.stop() : lenis.start(); };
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

  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const ancho = window.matchMedia('(min-width: 861px)');

  // Apertura "Lo que nos identifica también se construye": entra al verse
  const abre = document.querySelector('.rec-abre');
  if (abre) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { abre.classList.add('entra'); io.disconnect(); } }, { threshold: .5, rootMargin: '0px 0px -22% 0px' });
      io.observe(abre.querySelector('h2'));
    } else abre.classList.add('entra');
  }

  // Ecosistema en diagonal, con la misma lógica que la bandera de Deporte (js/sports-bandera.js):
  // - la cápsula arranca encogida (82 %, esquinas redondeadas sobre el claro) y llega a pantalla
  //   completa en el primer 65 % del recorrido fijo;
  // - las tarjetas son cortes a 12° (el ángulo del logo PRODI) que se tocan; al entrar se
  //   desenvuelven de izquierda a derecha y los textos llegan escalonados;
  // - con el cursor, la señalada gana ancho. En móvil son bandas diagonales apiladas (CSS).
  const dg = document.querySelector('[data-diag]');
  if (dg) {
    const caja = dg.querySelector('.dg-sticky'), capsula = dg.querySelector('.dg-capsula');
    const partes = [...dg.querySelectorAll('.dg-parte')], txts = partes.map(p => p.querySelector('.dg-txt')), imgs = partes.map(p => p.querySelector('.dg-img'));
    const n = partes.length, tan = Math.tan(12 * Math.PI / 180), cl = (v, a, b) => Math.min(b, Math.max(a, v));
    const expo = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t), suave = t => t * t * (3 - 2 * t);
    const peso = partes.map(() => 1), arriba = 1.24, abajo = (n - arriba) / (n - 1);
    let hover = -1, entrada = sinMov ? 1 : 0, t0 = null, cerca = false, vivo = false, eraMovil = null;
    partes.forEach((p, i) => {
      p.addEventListener('mouseenter', () => { hover = i; }); p.addEventListener('mouseleave', () => { if (hover === i) hover = -1; });
      p.addEventListener('focus', () => { hover = i; }); p.addEventListener('blur', () => { if (hover === i) hover = -1; });
    });
    const limpia = () => { capsula.style.transform = capsula.style.clipPath = ''; partes.forEach((p, i) => { p.style.clipPath = ''; imgs[i].style.cssText = ''; txts[i].style.cssText = ''; }); };
    const cuadro = now => {
      if (!cerca) { vivo = false; return; }
      const movil = innerWidth <= 860;
      if (movil !== eraMovil) { eraMovil = movil; if (movil) limpia(); }
      if (t0 !== null && entrada < 1) entrada = cl((now - t0) / 2200, 0, 1);
      if (!movil) {
        const W = caja.clientWidth, H = caja.clientHeight, s = H * tan;
        const rp = dg.getBoundingClientRect();
        const ec = sinMov ? 1 : suave(cl(cl(-rp.top / Math.max(rp.height - H, 1), 0, 1) / .65, 0, 1));
        const k = .82 + .18 * ec, radio = (1 - ec) * 16 / k;
        capsula.style.transform = `scale(${k.toFixed(4)})`;
        capsula.style.clipPath = ec >= .999 ? 'none' : `inset(0 round ${radio.toFixed(1)}px)`;
        partes.forEach((_, i) => { const obj = hover === -1 ? 1 : (i === hover ? arriba : abajo); peso[i] += (obj - peso[i]) * .08; });
        // los cortes se reparten por abajo, donde va el texto: las cuatro miden lo mismo en la base;
        // la primera tiene la orilla izquierda recta y la última sigue más allá del borde derecho
        const suma = peso.reduce((x, y) => x + y, 0), b = [0];
        peso.forEach(w => b.push(b[b.length - 1] + W * w / suma));
        const E = expo(entrada), des = x => -s + (x + s) * E;
        partes.forEach((p, i) => {
          const A = des(b[i]) - (i ? 1 : 0), Z = des(b[i + 1]) + (i < n - 1 ? 1 : s + 60);
          const izqA = i ? A + s : -60, izqB = i ? A : -60;
          p.style.clipPath = `polygon(${izqA.toFixed(1)}px 0, ${(Z + s).toFixed(1)}px 0, ${Z.toFixed(1)}px ${H}px, ${izqB.toFixed(1)}px ${H}px)`;
          imgs[i].style.left = izqB + 'px';
          imgs[i].style.width = (Z + s - izqB) + 'px';
          imgs[i].style.transform = `scale(${(1.04 - .03 * (peso[i] - 1)).toFixed(4)})`;
          // texto abajo a la izquierda, dentro de su corte: de la diagonal por arriba del texto a la diagonal por abajo
          const t = txts[i], alto = t.offsetHeight, bajo = parseFloat(getComputedStyle(t).bottom), yArr = H - bajo - alto, yAbj = H - bajo;
          const izq = i ? A + s * (1 - yArr / H) + 28 : 32;
          const der = Math.min((i < n - 1 ? des(b[i + 1]) : W + s) + s * (1 - yAbj / H) - 28, W - 40);
          t.style.left = izq.toFixed(1) + 'px';
          t.style.maxWidth = Math.max(der - izq, 150).toFixed(1) + 'px';
          const e = cl(E * 1.5 - i * .14, 0, 1);
          t.style.opacity = cl(e * 1.4 - .4, 0, 1).toFixed(3);
          t.style.transform = `translate3d(${((1 - e) * 30).toFixed(1)}px, 0, 0)`;
        });
      }
      requestAnimationFrame(cuadro);
    };
    const enciende = () => { if (!vivo && cerca) { vivo = true; requestAnimationFrame(cuadro); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && t0 === null) t0 = performance.now(); }), { threshold: .15 }).observe(dg);
      new IntersectionObserver(es => es.forEach(e => { cerca = e.isIntersecting; enciende(); }), { rootMargin: '30% 0px' }).observe(dg);
    } else { entrada = 1; cerca = true; enciende(); }
  }

  // Dos puertas (Deporte y Entretenimiento): sus videos se preparan al acercarse y corren
  // mientras se ven; la que tiene el cursor encima se abre más
  const puertas = document.querySelector('[data-puertas]');
  if (puertas && 'IntersectionObserver' in window) {
    const vs = [...puertas.querySelectorAll('video')];
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) vs.forEach(v => { if (v.dataset.poster && !v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); }); }), { rootMargin: '150% 0px' }).observe(puertas);
    new IntersectionObserver(es => es.forEach(e => { if (sinMov) return; vs.forEach(v => { if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }); }), { threshold: .2 }).observe(puertas);
    new IntersectionObserver(es => es.forEach(e => puertas.classList.toggle('entra', e.isIntersecting || puertas.classList.contains('entra'))), { threshold: .35 }).observe(puertas);
  }

  // Scroll asistido (escritorio, rueda o trackpad): la cintilla de marcas, las puertas y el
  // estadio quedan encuadrados; al soltar se cambia el destino de la misma inercia
  if (lenis) {
    let quieto = null, dir = 1, ultimaRueda = 0, inicioGesto = 0;
    const banda = document.querySelector('[data-banda]');
    const paradaBanda = () => { if (!banda || !ancho.matches) return null; return banda.getBoundingClientRect().bottom + window.scrollY - innerHeight; };
    const completas = [...document.querySelectorAll('[data-puertas], [data-estadio]')];
    const encuadra = () => {
      if (!ancho.matches) return;
      const yt = lenis.targetScroll;
      // pantallas completas: si se suelta cerca, quedan encuadradas
      for (const el of completas) {
        const E = el.getBoundingClientRect().top + window.scrollY;
        if (Math.abs(yt - E) < innerHeight * .55 && Math.abs(yt - E) > 4) { lenis.scrollTo(E, { lerp: .075 }); return; }
      }
      // si en un mismo gesto se baja desde antes de la cintilla, el scroll se detiene en ella
      const B = paradaBanda();
      if (B !== null && dir > 0 && inicioGesto < B - 8 && yt > innerHeight * .12 && yt < B + innerHeight * 1.7 && Math.abs(yt - B) > 4) lenis.scrollTo(B, { lerp: .075 });
    };
    addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > .5) dir = e.deltaY > 0 ? 1 : -1;
      if (performance.now() - ultimaRueda > 320) inicioGesto = window.scrollY;
      ultimaRueda = performance.now();
      clearTimeout(quieto); quieto = setTimeout(encuadra, 110);
    }, { passive: true });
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
            if (e.data === 1) { sinSubs(); muestraT = setTimeout(() => est.classList.add('yt-listo'), conSonido ? 3000 : 2600); }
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
    // como en el Inicio: al empezar a bajar, los textos de la portada salen antes de que suba la cintilla
    if (dh.closest('.dep-portada')) { const baja = () => dh.classList.toggle('bajo', window.scrollY > innerHeight * .06); addEventListener('scroll', baja, { passive: true }); baja(); }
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

  // Deporte · Lo que cambia para Guadalajara: una tarjeta releva los renders (con su pie) y la otra
  // corre el video; ambas solo se mueven mientras se ven
  document.querySelectorAll('[data-galeria]').forEach(g => {
    const fotos = [...g.querySelectorAll('.ciu-marco img')], pie = g.querySelector('figcaption');
    if (fotos.length < 2 || !('IntersectionObserver' in window)) return;
    let i = 0, t = 0, vis = false;
    const pon = j => {
      fotos[i].classList.remove('on'); i = j; fotos[i].classList.add('on');
      pie.classList.add('cambia'); setTimeout(() => { pie.textContent = fotos[i].dataset.pie; pie.classList.remove('cambia'); }, 380);
    };
    const sigue = () => { clearTimeout(t); if (sinMov || !vis) return; t = setTimeout(() => { pon((i + 1) % fotos.length); sigue(); }, 4200); };
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; if (vis) sigue(); else clearTimeout(t); }), { threshold: .25 }).observe(g);
  });
  document.querySelectorAll('.ciu-video video').forEach(v => {
    v.addEventListener('playing', () => v.classList.add('lista'));
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(es => es.forEach(e => { if (sinMov) return; if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 }).observe(v);
  });

  // Entradas generales: los elementos suben y aparecen al llegar, en orden dentro de su grupo
  const grupos = [
    '#papel .tt > *', '.etapas .etapa', '#ecosistema .tt > *', '.ev-info > *', '.imp .izq > *', '.imp .der li',
    '.marcador .m-tit', '.m-cifras li',
    '#alianzas .tt > *', '.formatos li', '#alianzas .bloque > .botones',
    '.contacto .izq > *', '.contacto .der', '.cierre .grid > *', '.pie .pie-marca', '.pie .col',
    '.cv-in > *', '.cv-num', '.det-papel > *', '.det-extra > *', '.det-fuera', '.ciu-cuatro li', '.ciu-fotos figure', '.ciu-tl li',
    '.sec .tt > *', '.marca-cap .info > *', '.marca-cap .media > *', '.datos li'
  ];
  const vistos = new Set();
  grupos.forEach(sel => {
    const porPadre = new Map();
    document.querySelectorAll(sel).forEach(el => {
      if (vistos.has(el) || el.closest('.rec-abre, .cortina, .portada, .banda-marcas')) return;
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
    // el número reserva desde el inicio el ancho de su valor final (la unidad de al lado no se mueve)
    el.textContent = fin; const w = el.getBoundingClientRect().width;
    if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
    el.style.minWidth = Math.ceil(w) + 'px';
    const paso = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = desde + (n - desde) * e;
      const txt = dec ? v.toFixed(dec) : (coma ? Math.round(v).toLocaleString('en-US') : String(Math.round(v)));
      el.textContent = m[1] + txt + m[3];
      if (p < 1) requestAnimationFrame(paso); else el.style.minWidth = '';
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

  // Lo que se anima en bucle se pausa cuando no se ve (cintilla, brillo del titular, degradados)
  if ('IntersectionObserver' in window) {
    const enBucle = [...document.querySelectorAll('[data-banda], [data-portada], [data-patro], .sec:has(.g)')];
    const iob = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('pausado', !e.isIntersecting)), { rootMargin: '10% 0px' });
    enBucle.forEach(el => iob.observe(el));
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
      const campos = [
        [form.nombre, v => v.trim().length > 1, 'Escribe tu nombre.'],
        [form.correo, v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), 'Escribe un correo válido.'],
        [form.mensaje, v => v.trim().length > 4, 'Cuéntanos brevemente qué te interesa.'],
        [form.aviso, (v, el) => el.checked, 'Acepta el aviso de privacidad para continuar.']
      ];
      let error = null;
      campos.forEach(([el, ok, txt]) => { if (!el) return; const bien = ok(el.value || '', el); el.setAttribute('aria-invalid', String(!bien)); if (!bien && !error) error = [el, txt]; });
      if (error) { if (aviso) aviso.textContent = error[1]; error[0].focus(); return; }
      if (aviso) aviso.textContent = 'Gracias. Este prototipo todavía no envía datos: en la versión final tu mensaje llegará al equipo correcto.';
    });
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });
  }
})();
