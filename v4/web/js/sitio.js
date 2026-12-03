// PRODI Sports & Entertainment Group · v4 · estructura base
// Solo lo indispensable: navegación, menú móvil, notas de producción y
// formulario de contacto sin envío. Las animaciones llegan en la etapa 4.
(() => {
  const nav = document.querySelector('[data-nav]');
  const menu = nav && nav.querySelector('.menu');
  const cortina = document.getElementById('cortina');

  // La barra se vuelve sólida al bajar
  const solida = () => nav && nav.classList.toggle('solida', window.scrollY > 40 || document.body.classList.contains('sin-apertura'));
  solida();
  window.addEventListener('scroll', solida, { passive: true });

  // Menú móvil
  const estado = abre => { cortina.classList.toggle('abierta', abre); menu.setAttribute('aria-expanded', String(abre)); menu.setAttribute('aria-label', abre ? 'Cerrar menú' : 'Abrir menú'); document.body.classList.toggle('menu-abierto', abre); document.body.style.overflow = abre ? 'hidden' : ''; };
  const cerrar = () => { if (cortina && cortina.classList.contains('abierta')) estado(false); };
  if (menu && cortina) {
    menu.addEventListener('click', () => estado(!cortina.classList.contains('abierta')));
    cortina.addEventListener('click', e => { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  }

  // Notas de producción: fotos, videos y animaciones por elegir
  const CLAVE = 'v4-notas-produccion';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'prod-btn';
  const pinta = on => { document.body.classList.toggle('ver-prod', on); btn.textContent = on ? 'Ocultar notas de producción' : 'Ver notas de producción'; btn.setAttribute('aria-pressed', String(on)); };
  let inicial = false;
  try { inicial = localStorage.getItem(CLAVE) === '1'; } catch (e) {}
  pinta(inicial);
  btn.addEventListener('click', () => { const on = !document.body.classList.contains('ver-prod'); pinta(on); try { localStorage.setItem(CLAVE, on ? '1' : '0'); } catch (e) {} });
  document.body.appendChild(btn);

  // Video de apertura: aparece con opacidad solo cuando ya reproduce; botón de pausa
  const video = document.querySelector('video[data-hero]');
  if (video) {
    const vbtn = document.querySelector('[data-video-btn]');
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const marca = () => video.classList.add('lista');
    video.addEventListener('playing', marca);
    if (!video.paused && video.readyState >= 3) marca();
    const pintaBtn = () => { if (!vbtn) return; const p = video.paused; vbtn.setAttribute('aria-label', p ? 'Reproducir el video' : 'Pausar el video'); vbtn.classList.toggle('pausado', p); };
    if (quieto) { video.removeAttribute('autoplay'); video.pause(); }
    if (vbtn) {
      vbtn.hidden = false;
      vbtn.addEventListener('click', () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
      video.addEventListener('play', pintaBtn); video.addEventListener('pause', pintaBtn); pintaBtn();
    }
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
