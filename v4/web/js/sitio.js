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
  const cerrar = () => { if (!cortina) return; cortina.classList.remove('abierta'); menu.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  if (menu && cortina) {
    menu.addEventListener('click', () => {
      const abre = !cortina.classList.contains('abierta');
      cortina.classList.toggle('abierta', abre);
      menu.setAttribute('aria-expanded', String(abre));
      document.body.style.overflow = abre ? 'hidden' : '';
    });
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
