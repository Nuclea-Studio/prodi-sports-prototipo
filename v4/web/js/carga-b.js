// PRODI Sports & Entertainment Group · v4 · Pantalla de carga, alternativa B
// A partir de la entrada de Andor (2022): oscuridad, tomas de Atlas, Pericos,
// la Gira y Aztlán reveladas por un barrido de luz de su color; después el
// logo vectorizado emerge con luz por los bordes, un destello tornasol con la
// paleta de las marcas, y se asienta en contorno fino antes de dar paso a la
// portada. Se muestra con ?carga=b.
(() => {
  const raiz = document.documentElement;
  const capa = document.querySelector('[data-carga="b"]');
  if (!capa) return;
  if (!raiz.classList.contains('cargando') || !raiz.classList.contains('carga-b')) { capa.remove(); return; }

  const tomas = [...capa.querySelectorAll('.b-toma')];
  const logo = capa.querySelector('.b-logo');
  const barrido = capa.querySelector('#b-barrido');
  const tornasol = capa.querySelector('#b-tornasol');
  const timers = [];
  const luego = (s, fn) => timers.push(setTimeout(fn, s * 1000));
  let terminado = false;

  // mueve un degradado de izquierda a derecha sobre el logo (unidades del viewBox)
  const recorre = (grad, dur) => new Promise(res => {
    const t0 = performance.now(), ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const paso = now => {
      const p = Math.min(1, (now - t0) / (dur * 1000)), x = -420 + (726 + 840) * ease(p);
      grad.setAttribute('x1', x); grad.setAttribute('x2', x + 400);
      if (p < 1 && !terminado) requestAnimationFrame(paso); else res();
    };
    requestAnimationFrame(paso);
  });

  const fin = () => {
    if (terminado) return; terminado = true;
    timers.forEach(clearTimeout);
    raiz.classList.remove('cargando', 'carga-b');
    capa.remove();
    document.dispatchEvent(new Event('carga-fin'));
  };
  const sal = () => {
    if (capa.classList.contains('saliendo')) return;
    capa.classList.add('saliendo');
    setTimeout(fin, 1000);
  };
  capa.addEventListener('click', sal);
  addEventListener('keydown', sal, { once: true });
  addEventListener('wheel', sal, { once: true, passive: true });

  // 1) Cuatro tomas en la oscuridad, cada una con la luz de su marca
  const DUR = 1.3;
  tomas.forEach((t, i) => {
    luego(i * DUR, () => t.classList.add('on'));
    luego(i * DUR + DUR + .1, () => t.classList.add('off'));
  });
  // 2) Un respiro en negro y el logo emerge: luz por los bordes, destello tornasol, contorno fino
  const tLogo = tomas.length * DUR + .25;
  luego(tLogo, async () => {
    logo.classList.add('on');
    await recorre(barrido, 1.5);
    recorre(tornasol, .95);
    luego(.55, () => logo.classList.add('asentado'));
    luego(1.5, sal);
  });
})();
