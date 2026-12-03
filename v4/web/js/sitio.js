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

  // Portada del Inicio: entrada del titular, texto al bajar y marcas ligadas al scroll
  const titular = document.querySelector('.titular');
  if (titular) {
    let listo = false;
    const anima = () => { if (!listo) { listo = true; titular.classList.add('anima'); } };
    // Si hay pantalla de carga, el titular entra cuando la figura explota
    const fuentes = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('900 100px "Inter Tight"'), document.fonts.load('800 100px "Inter Tight"')]).catch(() => null) : Promise.resolve();
    const tras = () => fuentes.then(anima);
    if (document.documentElement.classList.contains('cargando')) { document.addEventListener('carga-fin', tras, { once: true }); setTimeout(anima, 15000); }
    else { tras(); setTimeout(anima, 1400); }
    // Al terminar la entrada, el titular queda "vivo": respira y el degradado fluye
    const ultima = titular.querySelector('.l4 > span');
    let vivo = false;
    const despierta = () => { if (!vivo) { vivo = true; titular.classList.add('vivo'); } };
    if (ultima) ultima.addEventListener('animationend', e => { if (e.animationName === 'tit-entra') despierta(); });
    titular.addEventListener('animationstart', () => setTimeout(despierta, 2600), { once: true });
  }
  const lineas = [...document.querySelectorAll('.titular .l')];
  const deriva = [-.035, .05, -.045, .07];
  const sinMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const portada = document.querySelector('[data-portada]');
  const marq = document.querySelector('[data-marquesina]');
  if (portada || marq) {
    let pendiente = false;
    const tick = () => {
      pendiente = false;
      const y = window.scrollY;
      if (portada) portada.classList.toggle('bajo', y > window.innerHeight * .12);
      if (!sinMov && y < window.innerHeight * 1.8) lineas.forEach((l, i) => { l.style.transform = `translate3d(${(y * deriva[i]).toFixed(1)}px, 0, 0)`; });
      if (marq) {
        const g = marq.querySelector('.grupo');
        const w = g ? g.getBoundingClientRect().width : 0;
        if (w) marq.style.transform = `translate3d(${-((y * .3) % w)}px, 0, 0)`;
      }
    };
    window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(tick); } }, { passive: true });
    tick();
  }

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
