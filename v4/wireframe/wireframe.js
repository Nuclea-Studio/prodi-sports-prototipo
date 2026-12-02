// Botón para mostrar u ocultar las notas de narrativa. Recuerda la elección en este navegador.
(() => {
  const KEY = 'wf-v4-notas';
  const btn = document.querySelector('[data-notas]');
  const set = (on) => {
    document.body.classList.toggle('no-notas', !on);
    if (btn) btn.textContent = on ? 'Ocultar notas' : 'Ver notas';
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
  };
  let on = true;
  try { on = localStorage.getItem(KEY) !== '0'; } catch (e) {}
  set(on);
  btn?.addEventListener('click', () => set(document.body.classList.contains('no-notas')));
})();
