// Comparador TEMPORAL de titulares para la apertura del Inicio.
// Solo aparece con ?titular= en la URL (p. ej. index.html?titular=a).
// Cuando se elija un titular, se fija en index.html y se borra este archivo.
(() => {
  const OPCIONES = {
    a: ['Construir país', 'también se juega.', 'd', 'Actual. Retoma el "Construir país" del grupo con doble sentido: la cancha y los juegos del parque.'],
    b: ['Construir país.', 'Impulsar la pasión.', 'd', 'Calca la estructura de grupoprodi.com ("Construir país. Impulsar el futuro.").'],
    c: ['Construir país', 'desde la tribuna.', 'd', 'El grupo construye país; la división lo hace donde está la afición.'],
    d: ['Aquí se juega', 'el país que construimos.', '1', 'Conserva el "aquí" de jugar de local y lo une con construir país.'],
    e: ['El país también', 'se construye en la tribuna.', '1', 'La más visual: la tribuna como obra del país.'],
    f: ['Construir afición.', 'Impulsar el juego.', 'd', 'La misma estructura del grupo, toda en lenguaje deportivo.']
  };
  const q = new URLSearchParams(location.search);
  if (!q.has('titular')) return;
  const h1 = document.querySelector('[data-titular]');
  if (!h1) return;

  const css = document.createElement('style');
  css.textContent = `
    .tit-sel { position: fixed; z-index: 60; left: 50%; bottom: 18px; transform: translateX(-50%); display: flex; align-items: center; gap: 6px; padding: 6px; border-radius: 999px; background: rgba(20, 20, 20, .78); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); max-width: calc(100vw - 24px); }
    .tit-sel span { padding: 0 10px 0 12px; font: 500 13px/1 var(--f-texto); color: var(--gris-claro); white-space: nowrap; }
    .tit-sel button { width: 40px; height: 40px; border: 0; border-radius: 50%; background: transparent; color: var(--blanco); font: 500 14px/1 var(--f-texto); cursor: pointer; }
    .tit-sel button[aria-pressed="true"] { background: var(--rojo); }
    .tit-nota { position: fixed; z-index: 60; left: 50%; top: 92px; transform: translateX(-50%); width: min(560px, calc(100vw - 24px)); text-align: center; font: 400 13px/1.45 var(--f-texto); color: var(--gris-claro); text-shadow: 0 1px 8px rgba(0,0,0,.6); }
    .apertura h1.tit-1 { font-size: clamp(48px, 7.2vw, 124px); line-height: 1.03; }
    @media (max-width: 560px) { .apertura h1.tit-1 { font-size: 10.5vw; } .tit-sel span { display: none; } }`;
  document.head.appendChild(css);

  const sel = document.createElement('div'); sel.className = 'tit-sel'; sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', 'Opciones de titular');
  sel.innerHTML = '<span>Titular</span>' + Object.keys(OPCIONES).map(k => `<button type="button" data-k="${k}" aria-pressed="false">${k.toUpperCase()}</button>`).join('');
  const nota = document.createElement('p'); nota.className = 'tit-nota';
  document.body.append(sel, nota);

  const aplica = k => {
    if (!OPCIONES[k]) k = 'a';
    const [l1, l2, tam, por] = OPCIONES[k];
    h1.innerHTML = `${l1}<br><span class="g">${l2}</span>`;
    h1.classList.toggle('tit-1', tam === '1');
    nota.textContent = por;
    sel.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    const u = new URLSearchParams(location.search); u.set('titular', k);
    history.replaceState(null, '', location.pathname + '?' + u.toString() + location.hash);
  };
  sel.addEventListener('click', e => { const b = e.target.closest('button'); if (b) aplica(b.dataset.k); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const ks = Object.keys(OPCIONES), act = sel.querySelector('[aria-pressed="true"]');
    const j = ks.indexOf(act ? act.dataset.k : 'a');
    aplica(ks[(j + (e.key === 'ArrowRight' ? 1 : -1) + ks.length) % ks.length]);
  });
  aplica(q.get('titular'));
})();
