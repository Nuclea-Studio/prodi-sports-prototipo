/* Próximos juegos · tira de partidos. Sin dependencias.
   Datos: TODOS (juegos, en orden de fecha, hora del centro de México) y OFICIAL (calendarios).
   Los juegos ya terminados se ocultan solos. */
(() => {
  const RAIZ = document.getElementById('proximos');
  if (!RAIZ) return;
  const IMG = RAIZ.dataset.img || 'img/';
  const LOGO = { atlas: IMG + 'logo-atlas.png', pericos: IMG + 'logo-pericos.png', gira: IMG + 'logo-gira.png' };
  const DISC = [
    { k: 'todos', n: 'Todos' },
    { k: 'futbol', n: 'Fútbol', c: 'var(--rojo)' },
    { k: 'beisbol', n: 'Béisbol', c: 'var(--verde)' },
    { k: 'golf', n: 'Golf', c: 'var(--hueso)' }
  ];
  const OFICIAL = {
    atlas: 'https://www.atlasfc.com.mx/',
    pericos: 'https://www.pericosdepuebla.com/',
    gira: 'https://gira.mx.plus.golf/schedule/'
  };
  // Fechas en hora del centro de México (UTC−6). Local primero, como se anuncia en México.
  const TODOS = [
    { m: 'atlas', d: 'futbol', ini: '2026-12-05T11:30:00-06:00', fecha: 'Sáb 5 dic', hora: '11:30', comp: 'Final Sub‑15 · Vuelta',
      local: { prodi: 'Atlas FC' }, visita: { n: 'América', abr: 'AME' }, lugar: 'Estadio Jalisco' },
    { m: 'atlas', d: 'futbol', ini: '2027-01-08T00:00:00-06:00', fecha: 'Enero 2027', comp: 'Clausura 2027 · J1', pendiente: true,
      local: { prodi: 'Atlas FC' }, visita: { n: 'Rival por confirmar', abr: '—' }, lugar: 'Liga MX' },
    { m: 'gira', d: 'golf', ini: '2027-02-16T07:00:00-06:00', fin: '2027-02-20', fecha: '16–20 feb', anio: '2027', comp: 'Gira 2026‑27',
      evento: 'La Loma Open', lugar: 'Club de Golf La Loma' },
    { m: 'pericos', d: 'beisbol', ini: '2027-04-16T19:00:00-06:00', fin: '2027-04-18', fecha: '16–18 abr', anio: '2027', comp: 'LMB · Inaugural',
      local: { n: 'Piratas de Campeche', abr: 'CAM' }, visita: { prodi: 'Pericos de Puebla' }, lugar: 'En Campeche' },
    { m: 'pericos', d: 'beisbol', ini: '2027-04-20T19:00:00-06:00', fin: '2027-04-22', fecha: '20–22 abr', anio: '2027', comp: 'LMB · Debut en casa',
      local: { prodi: 'Pericos de Puebla' }, visita: { n: 'Caliente de Durango', abr: 'DGO' }, lugar: 'Estadio Hermanos Serdán' },
    { m: 'pericos', d: 'beisbol', ini: '2027-04-23T19:00:00-06:00', fin: '2027-04-25', fecha: '23–25 abr', anio: '2027', comp: 'LMB',
      local: { prodi: 'Pericos de Puebla' }, visita: { n: 'Dorados de Chihuahua', abr: 'CHI' }, lugar: 'Estadio Hermanos Serdán' },
    { m: 'pericos', d: 'beisbol', ini: '2027-04-27T19:00:00-06:00', fin: '2027-04-29', fecha: '27–29 abr', anio: '2027', comp: 'LMB',
      local: { prodi: 'Pericos de Puebla' }, visita: { n: 'Leones de Yucatán', abr: 'YUC' }, lugar: 'Estadio Hermanos Serdán' }
  ];
  // Los juegos que ya terminaron se quitan solos: la tira nunca muestra algo pasado.
  const J = TODOS.filter((j) => falta(j).t !== 'Jugado');

  const $ = (s) => document.getElementById(s);
  const tira = $('pj-tira'), sec = $('proximos');
  const MARCA = { atlas: 'Atlas FC', pericos: 'Pericos de Puebla', gira: 'Gira de Golf Profesional Mexicana' };

  const equipo = (e, m) => e.prodi
    ? `<span class="pt-eq prodi"><span class="pt-esc"><img src="${LOGO[m]}" alt=""></span><span>${e.prodi}</span></span>`
    : `<span class="pt-eq rival"><span class="pt-abr" aria-hidden="true">${e.abr}</span><span>${e.n}</span></span>`;

  function falta(j) {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const ini = new Date(j.ini); const d0 = new Date(ini); d0.setHours(0, 0, 0, 0);
    const fin = j.fin ? new Date(j.fin + 'T23:59:59-06:00') : new Date(ini.getTime() + 3 * 3600e3);
    const ahora = new Date();
    if (j.pendiente) return ahora > new Date(ini.getTime() + 31 * 864e5) ? { t: 'Jugado' } : { t: 'Calendario por publicar', pronto: false, pend: true };
    if (ahora > fin) return { t: 'Jugado', pronto: false };
    if (ahora >= ini) return { t: 'En curso', pronto: true };
    const dias = Math.round((d0 - hoy) / 864e5);
    if (dias <= 0) return { t: 'Hoy', pronto: true };
    if (dias === 1) return { t: 'Mañana', pronto: true };
    if (dias <= 14) return { t: `En ${dias} días`, pronto: true };
    if (dias <= 60) return { t: `En ${Math.round(dias / 7)} semanas`, pronto: false };
    return { t: `En ${Math.round(dias / 30.4)} meses`, pronto: false };
  }

  J.forEach((j, i) => {
    const f = falta(j);
    const li = document.createElement('li');
    li.dataset.d = j.d; li.style.setProperty('--i', i);
    const fecha = `${j.fecha}${j.hora ? `<small>${j.hora} h</small>` : ''}${j.anio ? `<small>${j.anio}</small>` : ''}`;
    const centro = j.evento
      ? `<span class="pt-eq prodi evento"><span class="pt-esc"><img src="${LOGO[j.m]}" alt=""></span><span class="pt-ev"><b>${j.evento}</b></span></span>`
      : `${equipo(j.local, j.m)}${equipo(j.visita, j.m)}`;
    const quien = j.evento ? j.evento : `${j.local.prodi || j.local.n} contra ${j.visita.prodi || j.visita.n}`;
    li.innerHTML = `
      <a class="pt m-${j.m}${j.pendiente ? ' pendiente' : ''}" href="${OFICIAL[j.m]}" target="_blank" rel="noopener"
         aria-label="${quien}, ${j.fecha.replace('‑', '-')}${j.anio ? ' ' + j.anio : ''}. ${j.comp}. ${j.lugar}. ${f.t}. Abre el sitio de ${MARCA[j.m]}">
        <span class="pt-arriba"><span class="pt-fecha">${fecha}</span><span class="pt-comp">${j.comp}</span></span>
        <span class="pt-equipos">${centro}</span>
        <span class="pt-abajo"><span class="lugar">${j.lugar}</span>${f.pend ? '<span class="pt-pend">Calendario por publicar</span>' : `<span class="pt-falta${f.pronto ? ' pronto' : ''}">${f.t}</span>`}</span>
      </a>`;
    tira.appendChild(li);
  });
  // tarjeta final con los calendarios oficiales
  const fin = document.createElement('li');
  fin.id = 'pj-calendarios'; fin.dataset.d = 'todos'; fin.style.setProperty('--i', J.length);
  fin.innerHTML = `<div class="pt-fin"><p>Calendarios oficiales</p><ul>
      <li class="m-atlas"><a href="${OFICIAL.atlas}" target="_blank" rel="noopener">atlasfc.com.mx</a></li>
      <li class="m-pericos"><a href="https://www.pericosdepuebla.com/post/tenemos-calendario-2027" target="_blank" rel="noopener">pericosdepuebla.com</a></li>
      <li class="m-gira"><a href="${OFICIAL.gira}" target="_blank" rel="noopener">Gira de Golf · calendario</a></li>
    </ul></div>`;
  tira.appendChild(fin);

  // filtros por disciplina
  const filtros = $('pj-filtros');
  const cuenta = (k) => k === 'todos' ? J.length : J.filter((j) => j.d === k).length;
  filtros.innerHTML = DISC.filter((x) => cuenta(x.k) > 0).map((x) => `<button class="pj-filtro" type="button" data-k="${x.k}" aria-pressed="${x.k === 'todos'}" style="${x.c ? `--c:${x.c}` : ''}">${x.c ? '<i aria-hidden="true"></i>' : ''}${x.n}<span>${cuenta(x.k)}</span></button>`).join('');
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('.pj-filtro'); if (!b) return;
    const k = b.dataset.k;
    filtros.querySelectorAll('.pj-filtro').forEach((x) => x.setAttribute('aria-pressed', x === b));
    [...tira.children].forEach((li) => { li.hidden = !(k === 'todos' || li.dataset.d === k || li.dataset.d === 'todos'); });
    tira.scrollTo({ left: 0, behavior: 'smooth' });
    requestAnimationFrame(extremos);
  });

  // flechas y teclado
  const flA = $('pj-ant'), flS = $('pj-sig');
  const paso = () => Math.max(tira.clientWidth * .8, 220);
  flA.addEventListener('click', () => tira.scrollBy({ left: -paso(), behavior: 'smooth' }));
  flS.addEventListener('click', () => tira.scrollBy({ left: paso(), behavior: 'smooth' }));
  function extremos() {
    flA.disabled = tira.scrollLeft < 8;
    flS.disabled = tira.scrollLeft + tira.clientWidth > tira.scrollWidth - 8;
  }
  tira.addEventListener('scroll', extremos, { passive: true });
  addEventListener('resize', extremos);
  extremos();
  tira.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const as = [...tira.querySelectorAll('li:not([hidden]) .pt, li:not([hidden]) .pt-fin a')];
    const k = as.indexOf(document.activeElement); if (k < 0) return;
    const n = as[Math.min(as.length - 1, Math.max(0, k + (e.key === 'ArrowRight' ? 1 : -1)))];
    n.focus(); n.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); e.preventDefault();
  });
  $('pj-todos').addEventListener('click', (e) => {
    e.preventDefault();
    filtros.querySelector('[data-k="todos"]').click();
    setTimeout(() => $('pj-calendarios').scrollIntoView({ block: 'nearest', inline: 'end', behavior: 'smooth' }), 50);
  });

  const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { sec.classList.add('pj-entra'); io.disconnect(); } }); }, { threshold: .3 });
  io.observe(sec);
})();
