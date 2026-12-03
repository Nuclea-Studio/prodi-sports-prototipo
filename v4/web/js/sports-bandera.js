// Sección Sports · bandera, de Marlon (bundle seccion/sports-bandera, 3 dic 2026). Integrada tal
// cual: usa el Lenis del sitio, sin la guía de trabajo, y se pausa lejos de la pantalla.
(() => {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = () => innerWidth <= 860;
  const sec = document.querySelector('[data-sp]');
  const pista = document.querySelector('[data-sp-pista]');
  if (!sec || !pista) return;
  const capsula = sec.querySelector('[data-capsula]');

  const partes = [...sec.querySelectorAll('.sp-parte')];
  const imgs = partes.map(p => p.querySelector('.sp-img'));
  const txts = partes.map(p => p.querySelector('.sp-txt'));
  const vids = partes.map(p => p.querySelector('video'));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const tan = Math.tan(12 * Math.PI / 180);   // ángulo itálico del logo PRODI

  // letras con física
  const letras = [];
  sec.querySelectorAll('[data-fisica]').forEach(h => {
    const t = h.textContent; h.textContent = ''; h.setAttribute('aria-label', t);
    t.split(' ').forEach((pal, k) => {
      if (k) h.appendChild(document.createTextNode(' '));
      const w = document.createElement('span'); w.className = 'pal'; w.setAttribute('aria-hidden', 'true');
      [...pal].forEach(c => {
        const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.appendChild(s);
        letras.push({ el: s, y: 0, vy: 0, r: 0, vr: 0, i: letras.length });
      });
      h.appendChild(w);
    });
  });

  // velocidad del scroll (Lenis si carga; si no, scroll nativo)
  let vel = 0;
  const lenis = reducido ? null : (window.prodiLenis || null);   // el Lenis del sitio
  if (lenis) lenis.on('scroll', e => { vel = e.velocity; });
  else { let y0 = scrollY; addEventListener('scroll', () => { vel = clamp(scrollY - y0, -80, 80); y0 = scrollY; }, { passive: true }); }

  const guia = false;

  // apertura al pasar el cursor
  let hover = -1;
  const peso = [1, 1, 1];
  partes.forEach((p, i) => {
    p.addEventListener('mouseenter', () => { hover = i; jugar(i); });
    p.addEventListener('mouseleave', () => { if (hover === i) hover = -1; parar(i); });
    p.addEventListener('focus', () => { hover = i; jugar(i); });
    p.addEventListener('blur', () => { if (hover === i) hover = -1; parar(i); });
  });
  function jugar(i) {
    if (reducido) return;
    const v = vids[i];
    if (v.preload === 'none') {
      v.preload = 'auto'; v.load();
      // arranca en el mismo cuadro que la imagen fija, para que no haya salto
      if (v.dataset.inicio) {
        v.addEventListener('loadedmetadata', () => { v.currentTime = +v.dataset.inicio; }, { once: true });
        v.addEventListener('seeked', () => { v.dataset.listo = '1'; if (hover === i) v.classList.add('va'); }, { once: true });
      }
    }
    const pr = v.play();
    if (pr) pr.then(() => { if (!v.dataset.inicio || v.dataset.listo) v.classList.add('va'); }).catch(() => {});
  }
  function parar(i) { vids[i].classList.remove('va'); setTimeout(() => { if (hover !== i) vids[i].pause(); }, 900); }

  // entrada: corte diagonal escalonado al llegar
  let entrada = reducido ? 1 : 0, t0 = null;
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && t0 === null) t0 = performance.now(); }), { threshold: 0.15 }).observe(pista);
  const expo = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);

  let velS = 0, cerca = true;
  new IntersectionObserver(es => es.forEach(e => { cerca = e.isIntersecting; }), { rootMargin: '30% 0px' }).observe(pista);
  function cuadro(now) {
    if (!cerca) { requestAnimationFrame(cuadro); return; }
    velS += ((reducido ? 0 : vel) - velS) * 0.12; vel *= 0.9;
    const v = clamp(velS, -60, 60);
    if (t0 !== null && entrada < 1) entrada = clamp((now - t0) / 2200, 0, 1);

    if (!movil()) {
      const W = sec.clientWidth, H = sec.clientHeight, s = H * tan;
      // cápsula: 0 = encogida con contorno, 1 = a sangre. Crece en el primer 65 % del recorrido fijo
      const rp = pista.getBoundingClientRect();
      const pp = clamp(-rp.top / Math.max(rp.height - H, 1), 0, 1);
      const ec = reducido ? 1 : (t => t * t * (3 - 2 * t))(clamp(pp / 0.65, 0, 1));
      const k = 0.82 + 0.18 * ec;                  // escala (zoom out → completo)
      const radio = (1 - ec) * 16 / k;             // esquinas redondeadas que se pierden al llenar
      capsula.style.transform = `scale(${k.toFixed(4)})`;
      capsula.style.clipPath = ec >= 0.999 ? 'none' : `inset(0 round ${radio.toFixed(1)}px)`;
      partes.forEach((_, i) => { const obj = (hover === -1 || guia) ? 1 : (i === hover ? 1.15 : 0.925); peso[i] += (obj - peso[i]) * 0.08; });
      const sum = peso[0] + peso[1] + peso[2], span = W + s;
      let x = -s; const b = [x];
      peso.forEach(w => { x += span * w / sum; b.push(x); });
      const gap = -1;                   // sin costura: las partes se tocan (se enciman 1px)
      partes.forEach((p, i) => {
        // entrada tipo acordeón: la bandera se desenvuelve de izquierda a derecha,
        // las tres partes siempre pegadas, solo crecen juntas
        const E = expo(entrada);
        const des = x => -s + (x + s) * E;
        const a = des(b[i] + (i ? gap : -60)), z = des(b[i + 1] - (i < 2 ? gap : -60));
        const zz = z;
        const e = clamp(E * 1.5 - i * 0.18, 0, 1);   // los nombres aparecen escalonados
        p.style.clipPath = `polygon(${a + s}px 0, ${zz + s}px 0, ${zz}px ${H}px, ${a}px ${H}px)`;
        // nombre abajo a la izquierda, pegado al corte diagonal
        const y = H - Math.min(Math.max(H * 0.07, 32), 64) - 60;
        txts[i].style.left = Math.max(a + s * (1 - y / H) + 34, 40) + 'px';
        txts[i].style.opacity = clamp(e * 1.4 - 0.4, 0, 1);
        txts[i].style.transform = `translate3d(${(1 - e) * 30}px, ${v * 0.8}px, 0) skewY(${clamp(-v * 0.12, -6, 6)}deg)`;
        // imagen centrada en su parte, deriva leve y desenfoque por velocidad
        const blur = Math.min(Math.abs(v) * 0.2, 9);
        // la imagen ocupa solo la caja de su parte, así el centro del video queda al centro de la diagonal
        imgs[i].style.left = Math.max(a, -s) + 'px';
        imgs[i].style.width = (zz + s - Math.max(a, -s)) + 'px';
        imgs[i].style.transform = `translate3d(0, ${v * 0.5}px, 0) scale(${1.06 - 0.03 * (peso[i] - 1)})`;
        const blanco = p.classList.contains('blanco');
        const sat = (blanco ? 0.28 : 0.72) + 0.6 * (peso[i] - 1);
        const luz = (blanco ? 1.12 : 0.82) + 0.25 * (peso[i] - 1);
        imgs[i].style.filter = `saturate(${sat.toFixed(3)}) brightness(${luz.toFixed(3)})${blanco ? ' contrast(.92)' : ''}` + (blur > 0.3 ? ` blur(${blur.toFixed(1)}px)` : '');
        // el nombre se acomoda al ancho visible de su parte
        txts[i].style.maxWidth = Math.max(zz - Math.max(a + s * 0.15 + 34, 40) - 24, 120) + 'px';
      });
    }

    if (!reducido) letras.forEach(l => {
      const oy = clamp(v * (0.6 + (l.i % 6) * 0.06), -16, 16), orr = clamp(v * 0.3, -15, 15);
      l.vy += (oy - l.y) * 0.07; l.vy *= 0.78; l.y += l.vy;
      l.vr += (orr - l.r) * (0.05 + (l.i % 5) * 0.005); l.vr *= 0.8; l.r += l.vr;
      l.el.style.transform = `translate3d(0, ${l.y.toFixed(2)}px, 0) skewX(${(-l.r).toFixed(2)}deg)`;
    });
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
})();
