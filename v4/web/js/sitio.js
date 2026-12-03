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

  // Notas de producción (fotos, videos y animaciones por elegir): sin botón visible;
  // se muestran u ocultan con la tecla N para revisar pantalla a pantalla
  const CLAVE = 'v4-notas-produccion';
  const pinta = on => document.body.classList.toggle('ver-prod', on);
  try { pinta(localStorage.getItem(CLAVE) === '1'); } catch (e) {}
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() !== 'n' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
    const on = !document.body.classList.contains('ver-prod'); pinta(on);
    try { localStorage.setItem(CLAVE, on ? '1' : '0'); } catch (e) {}
  });

  // Video de apertura: aparece con opacidad solo cuando ya reproduce.
  // Con "reducir movimiento" activado no arranca solo y se queda el póster.
  const video = document.querySelector('video[data-hero]');
  if (video) {
    const marca = () => video.classList.add('lista');
    video.addEventListener('playing', marca);
    if (!video.paused && video.readyState >= 3) marca();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); }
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
