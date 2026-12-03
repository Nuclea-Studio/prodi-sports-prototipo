/* Protagonistas · banda tipo Stories. Sin dependencias.
   Datos: MARCAS (marcas) y H (historias, en orden verde, blanco, rojo). */
(() => {
  const RAIZ = document.getElementById('protagonistas');
  if (!RAIZ) return;
  const IMG = RAIZ.dataset.img || 'img/';
  const MARCAS = {
    pericos: { n: 'Pericos de Puebla', sub: 'Béisbol · LMB 2026', logo: IMG + 'logo-pericos.png', barra: '#00a54f',
               ir: { t: 'pericosdepuebla.com', u: 'https://www.pericosdepuebla.com/' } },
    gira:    { n: 'Gira de Golf Profesional Mexicana', sub: 'Golf · Temporada 2026‑27', logo: IMG + 'logo-gira.png', barra: '#f4f5f5',
               ir: { t: 'giramx.golf', u: 'https://www.giramx.golf/' } },
    atlas:   { n: 'Atlas FC', sub: 'Fútbol · Liga MX', logo: IMG + 'logo-atlas.png', barra: '#f2002a',
               ir: { t: 'atlasfc.com.mx', u: 'https://www.atlasfc.com.mx/' } }
  };
  const F_ATLAS = 'Foto y datos: plantel oficial, atlasfc.com.mx';
  const F_GIRA = 'Foto y puntos: ranking oficial de la Gira, 3 dic 2026';
  const F_PERICOS = 'Foto: pericosdepuebla.com · Números: LMB 2026';
  const SEDES = ['Club Campestre de la Ciudad de México', 'Atlas Country Club', 'Valle Alto Club de Golf'];
  const F_SIN = 'Foto pendiente: no hay retrato oficial con Pericos';

  // Orden verde, blanco, rojo, repetido: la bandera aparece al recorrer la fila.
  const H = [
    { m: 'pericos', nom: 'Samar Leyva', corto: 'Samar Leyva', dato: '.300 · 46 CP', circ: IMG + 'pericos-leyva-c.jpg', foto: IMG + 'pericos-leyva.jpg',
      cifra: '.300', cifraTxt: 'de promedio en 2026', linea: 'Su jonrón de tres carreras en el quinto puso a Puebla al frente de la serie ante Campeche.', fuente: F_PERICOS },
    { m: 'gira', nom: 'José de Jesús Rodríguez', corto: 'J. J. Rodríguez', dato: 'Nº 1 · 2026‑27', circ: IMG + 'gira-rodriguez-c.jpg', golf: '1',
      cifra: '418,675', cifraTxt: 'puntos tras tres torneos', linea: 'Primero de la lista 2026‑27. Jugador del año de la Gira en 2025‑26.', fuente: F_GIRA },
    { m: 'atlas', nom: 'Camilo Vargas', corto: 'Camilo Vargas', dato: 'Portero · 12', circ: IMG + 'atlas-vargas-c.jpg', foto: IMG + 'atlas-vargas.jpg',
      cifra: '12', grande: '12', cifraTxt: 'Portero · Colombia', linea: '', fuente: F_ATLAS },
    { m: 'pericos', nom: 'Antonio Santos', corto: 'Antonio Santos', dato: 'Abridor · 10‑3', circ: IMG + 'pericos-santos-c.jpg', foto: IMG + 'pericos-santos.jpg',
      cifra: '10‑3', cifraTxt: 'ganados y perdidos en 2026', linea: 'El abridor con más victorias de la rotación verde, con 3.95 de efectividad.', fuente: F_PERICOS },
    { m: 'gira', nom: 'Santiago de la Fuente', corto: 'S. de la Fuente', dato: 'Nº 2 · 2026‑27', circ: IMG + 'gira-delafuente-c.jpg', golf: '2',
      cifra: '333,300', cifraTxt: 'puntos tras tres torneos', linea: 'Segundo lugar de la lista, empatado con Jorge García.', fuente: F_GIRA },
    { m: 'atlas', nom: 'Aldo Rocha', corto: 'Aldo Rocha', dato: 'Medio · 26', circ: IMG + 'atlas-rocha-c.jpg', foto: IMG + 'atlas-rocha.jpg',
      cifra: '26', grande: '26', cifraTxt: 'Mediocampista · México', linea: '', fuente: F_ATLAS },
    { m: 'pericos', nom: 'Cristhian Adames', corto: 'C. Adames', dato: '.330 · 68 CP', ini: 'CA',
      cifra: '.330', cifraTxt: 'de promedio en 2026', linea: 'El promedio más alto entre los titulares, con 68 carreras impulsadas.', fuente: F_SIN },
    { m: 'gira', nom: 'Juan Camilo Vesga', corto: 'J. C. Vesga', dato: 'Nº 4 · 2026‑27', circ: IMG + 'gira-vesga-c.jpg', golf: '4',
      cifra: '307,633', cifraTxt: 'puntos tras tres torneos', linea: 'Cuarto de la lista 2026‑27.', fuente: F_GIRA },
    { m: 'atlas', nom: 'Luís Esteves', corto: 'Luís Esteves', dato: 'Medio · 10', circ: IMG + 'atlas-esteves-c.jpg', foto: IMG + 'atlas-esteves.jpg',
      cifra: '10', grande: '10', cifraTxt: 'Mediocampista · Portugal', linea: '', fuente: F_ATLAS },
    { m: 'pericos', nom: 'Luis Castro', corto: 'Luis Castro', dato: '.325 · 11 HR', ini: 'LC',
      cifra: '.325', cifraTxt: 'de promedio en 2026', linea: 'Once jonrones y 52 carreras impulsadas en la temporada.', fuente: F_SIN },
    { m: 'gira', nom: 'Alejandro Madariaga', corto: 'A. Madariaga', dato: 'Nº 5 · 2026‑27', circ: IMG + 'gira-madariaga-c.jpg', golf: '5',
      cifra: '256,067', cifraTxt: 'puntos tras tres torneos', linea: 'Quinto de la lista 2026‑27.', fuente: F_GIRA },
    { m: 'atlas', nom: 'Ryan Mmaee', corto: 'Ryan Mmaee', dato: 'Delantero · 8', circ: IMG + 'atlas-mmaee-c.jpg', foto: IMG + 'atlas-mmaee.jpg',
      cifra: '8', grande: '8', cifraTxt: 'Delantero · Marruecos', linea: '', fuente: F_ATLAS }
  ];

  const $ = (s) => document.getElementById(s);
  const fila = $('pr-fila'), pr = $('protagonistas');
  const visto = new Set();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- fila ----
  H.forEach((h, i) => {
    const li = document.createElement('li');
    const foto = h.ini
      ? `<span class="st-sin" aria-hidden="true">${h.ini}</span>`
      : `<img src="${h.circ}" alt="" loading="${i < 8 ? 'eager' : 'lazy'}" decoding="async">`;
    li.innerHTML = `
      <button class="st m-${h.m}" type="button" data-i="${i}" style="--i:${i}" aria-label="Ver historia de ${h.nom}, ${MARCAS[h.m].n}${h.ini ? ' (sin foto todavía)' : ''}">
        <span class="st-aro">
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle class="hilo" cx="50" cy="50" r="48"/><circle class="anillo" cx="50" cy="50" r="48"/></svg>
          <span class="st-foto">${foto}</span>
          <i class="st-tri" aria-hidden="true"></i>
        </span>
        <span class="st-nom">${h.corto}</span>
        <span class="st-dato">${h.dato}</span>
      </button>`;
    fila.appendChild(li);
  });

  // el aro se dibuja cuando la banda entra a la vista
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { pr.classList.add('pr-entra'); io.disconnect(); } });
  }, { threshold: .35 });
  io.observe(pr);

  // flechas de la fila
  const flA = $('pr-ant'), flS = $('pr-sig');
  const paso = () => Math.max(fila.clientWidth * .8, 200);
  flA.addEventListener('click', () => fila.scrollBy({ left: -paso(), behavior: 'smooth' }));
  flS.addEventListener('click', () => fila.scrollBy({ left: paso(), behavior: 'smooth' }));
  const extremos = () => {
    flA.disabled = fila.scrollLeft < 8;
    flS.disabled = fila.scrollLeft + fila.clientWidth > fila.scrollWidth - 8;
  };
  fila.addEventListener('scroll', extremos, { passive: true });
  addEventListener('resize', extremos);
  extremos();
  fila.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const bs = [...fila.querySelectorAll('.st')];
    const k = bs.indexOf(document.activeElement);
    if (k < 0) return;
    const n = bs[Math.min(bs.length - 1, Math.max(0, k + (e.key === 'ArrowRight' ? 1 : -1)))];
    n.focus(); n.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    e.preventDefault();
  });

  // ---- visor ----
  const vi = $('pr-visor');
  if (vi.parentElement !== document.body) document.body.appendChild(vi);
  const cuadro = $('pr-vi-cuadro'), barras = $('pr-vi-barras');
  const DUR = 6500;
  let actual = -1, objetivo = -1, t0 = 0, acumulado = 0, pausado = false, raf = 0, origen = null;

  barras.innerHTML = H.map((h) => `<span style="--b:${MARCAS[h.m].barra}"><i></i></span>`).join('');
  const bs = [...barras.children];

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function pinta(i) {
    const h = H[i], M = MARCAS[h.m];
    let media = '';
    if (h.golf) {
      media = `<div class="vi-golf"><div class="ret"><img src="${h.circ}" alt="${esc(h.nom)}"></div><div class="rank" aria-hidden="true"><small>Nº</small>${h.golf}</div><ul class="sedes sube" style="--d:5" aria-label="Torneos de la temporada">${SEDES.map((s) => `<li class="${s.startsWith('Atlas') ? 'casa' : ''}">${s}</li>`).join('')}</ul></div>`;
    } else if (h.ini) {
      media = `<div class="vi-sin"><span class="aviso">Foto pendiente</span><span class="ini" aria-hidden="true">${h.ini}</span></div>`;
    } else {
      media = `<div class="vi-media"><img src="${h.foto}" alt="${esc(h.nom)}"></div><div class="vi-tinte"></div>`;
    }
    const grande = h.grande ? `<div class="vi-cifra" aria-hidden="true">${h.grande}</div>` : '';
    const dato = h.grande ? `<div class="vi-dato sube" style="--d:2"><span>${h.cifraTxt}</span></div>`
                          : `<div class="vi-dato sube" style="--d:2"><b>${h.cifra}</b><span>${h.cifraTxt}</span></div>`;
    cuadro.className = `vi-cuadro m-${h.m}`;
    cuadro.innerHTML = `${media}<div class="vi-velo"></div>${grande}
      <div class="vi-texto">
        <span class="vi-marca sube" style="--d:0">${M.n}</span>
        <h2 class="vi-nom sube" style="--d:1">${esc(h.nom)}</h2>
        ${dato}
        ${h.linea ? `<p class="vi-linea sube" style="--d:3">${h.linea}</p>` : ''}
        <div class="vi-pie sube" style="--d:4">
          <span class="vi-fuente">${h.fuente}</span>
          <a class="vi-ir" href="${M.ir.u}" target="_blank" rel="noopener">${M.ir.t}<i aria-hidden="true"></i></a>
        </div>
      </div>`;
    $('pr-vi-tarjeta').className = `vi-tarjeta m-${h.m}`;
    $('pr-vi-logo').src = M.logo;
    $('pr-vi-quien').textContent = M.n;
    $('pr-vi-sub').textContent = M.sub;
    $('pr-vi-fondo').src = h.foto || h.circ || '';
    $('pr-vi-fondo').parentElement.style.opacity = h.foto ? '.35' : (h.circ ? '.18' : '0');
    vi.setAttribute('aria-label', `Historia de ${h.nom}`);
    $('pr-vi-ant').disabled = i === 0;
    $('pr-vi-sig').disabled = false;
  }

  function ve(i, dir) {
    if (i < 0) i = 0;
    if (i >= H.length) { cierra(); return; }
    if (i === objetivo && dir) return;
    objetivo = i;
    const cambiar = () => {
      actual = i; acumulado = 0; t0 = performance.now();
      vi.classList.remove('corre');
      pinta(i);
      bs.forEach((b, k) => { b.classList.toggle('ya', k < i); b.firstChild.style.transform = k < i ? 'scaleX(1)' : 'scaleX(0)'; });
      void cuadro.offsetWidth;
      vi.classList.add('corre');
      marcaVisto(i);
    };
    if (actual >= 0 && dir) {
      cuadro.classList.add('sale');
      setTimeout(cambiar, reduce ? 0 : 220);
    } else cambiar();
  }

  function marcaVisto(i) {
    visto.add(i);
    const b = fila.querySelector(`.st[data-i="${i}"]`);
    if (b) setTimeout(() => b.classList.add('visto'), 900);
  }

  function ciclo(now) {
    if (actual < 0) return;
    if (!pausado) {
      const p = Math.min(1, (acumulado + now - t0) / DUR);
      bs[actual].firstChild.style.transform = `scaleX(${p})`;
      if (p >= 1) { ve(actual + 1, 1); }
    }
    raf = requestAnimationFrame(ciclo);
  }

  function pausa(si) {
    if (si === pausado) return;
    const now = performance.now();
    if (si) acumulado += now - t0; else t0 = now;
    pausado = si;
    $('pr-vi-pausa').classList.toggle('en-pausa', si);
    $('pr-vi-pausa').setAttribute('aria-label', si ? 'Reanudar' : 'Pausar');
    const img = cuadro.querySelector('.vi-media img');
    if (img) img.style.animationPlayState = si ? 'paused' : 'running';
  }

  function abre(i, desde) {
    origen = desde;
    const r = desde.querySelector('.st-aro').getBoundingClientRect();
    vi.style.setProperty('--ox', `${r.left + r.width / 2}px`);
    vi.style.setProperty('--oy', `${r.top + r.height / 2}px`);
    vi.hidden = false;
    vi.classList.remove('cierra');
    actual = -1; objetivo = -1; pausado = false; $('pr-vi-pausa').classList.remove('en-pausa');
    ve(i);
    requestAnimationFrame(() => requestAnimationFrame(() => vi.classList.add('abierto')));
    document.documentElement.style.overflow = 'hidden';
    cancelAnimationFrame(raf); raf = requestAnimationFrame(ciclo);
    setTimeout(() => $('pr-vi-x').focus({ preventScroll: true }), 300);
  }

  function cierra() {
    if (vi.hidden) return;
    const b = fila.querySelector(`.st[data-i="${Math.max(0, actual)}"]`) || origen;
    if (b) {
      b.scrollIntoView({ block: 'nearest', inline: 'center' });
      const r = b.querySelector('.st-aro').getBoundingClientRect();
      vi.style.setProperty('--ox', `${r.left + r.width / 2}px`);
      vi.style.setProperty('--oy', `${r.top + r.height / 2}px`);
    }
    cancelAnimationFrame(raf);
    const fin = actual; actual = -1; objetivo = -1;
    vi.classList.remove('abierto', 'corre');
    vi.classList.add('cierra');
    document.documentElement.style.overflow = '';
    setTimeout(() => { vi.hidden = true; vi.classList.remove('cierra'); }, reduce ? 0 : 560);
    if (b) b.focus({ preventScroll: true });
    return fin;
  }

  fila.addEventListener('click', (e) => {
    const b = e.target.closest('.st');
    if (b) abre(+b.dataset.i, b);
  });
  $('pr-vi-x').addEventListener('click', cierra);
  $('pr-vi-pausa').addEventListener('click', () => pausa(!pausado));
  $('pr-vi-ant').addEventListener('click', () => ve(objetivo - 1, -1));
  $('pr-vi-sig').addEventListener('click', () => ve(objetivo + 1, 1));

  // toque: mantener pausa; toque corto a la izquierda regresa y a la derecha avanza
  let abajo = 0, x0 = 0, y0 = 0;
  const tarjeta = $('pr-vi-tarjeta');
  tarjeta.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a,button')) return;
    abajo = performance.now(); x0 = e.clientX; y0 = e.clientY; pausa(true);
  });
  tarjeta.addEventListener('pointerup', (e) => {
    if (!abajo) return;
    const dt = performance.now() - abajo, dx = e.clientX - x0, dy = e.clientY - y0;
    abajo = 0; pausa(false);
    if (dy > 90 && Math.abs(dy) > Math.abs(dx)) { cierra(); return; }
    if (Math.abs(dx) > 50) { ve(objetivo + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    if (dt < 260) {
      const r = tarjeta.getBoundingClientRect();
      if (e.clientX - r.left < r.width * .34) ve(objetivo - 1, -1); else ve(objetivo + 1, 1);
    }
  });
  tarjeta.addEventListener('pointercancel', () => { abajo = 0; pausa(false); });
  vi.addEventListener('click', (e) => { if (e.target === vi) cierra(); });

  addEventListener('keydown', (e) => {
    if (vi.hidden) return;
    if (e.key === 'Escape') cierra();
    else if (e.key === 'ArrowRight') ve(objetivo + 1, 1);
    else if (e.key === 'ArrowLeft') ve(objetivo - 1, -1);
    else if (e.key === ' ') { e.preventDefault(); pausa(!pausado); }
  });
  document.addEventListener('visibilitychange', () => { if (!vi.hidden) pausa(document.hidden); });
})();
