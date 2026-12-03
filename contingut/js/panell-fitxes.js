/* panell-fitxes.js - Panell lateral amb la fitxa de cada casa (contingut/cases/<casa>.html)

   Cada renom de la taula és un ENLLAÇ REAL a la seva fitxa (així la fitxa té adreça pròpia, es pot
   compartir i la poden indexar els cercadors). Aquest script només fa que, a cases.html, la fitxa
   s'obri dins del panell lateral en lloc de canviar de pàgina. Si el JavaScript falla, l'enllaç
   continua portant a la fitxa completa.

   Funcions:
   - clic a un renom de la taula  -> obre la fitxa al panell (el títol és sempre el renom principal)
   - clic a un enllaç a una altra casa DINS d'una fitxa -> la fitxa avisa (postMessage) i s'obre l'altra casa
   - enllaç extern cases.html#<casa> (p. ex. des de fonts.html) -> obre el panell automàticament
   - botó X, tecla Esc i botó enrere del navegador tanquen el panell */
(function () {
  const $ = id => document.getElementById(id);
  let filaActiva = null, netejaTimer = null, marcActual = null;

  function marca(fila) {
    document.querySelectorAll('.active-row').forEach(r => r.classList.remove('active-row'));
    filaActiva = fila;
    if (fila) fila.classList.add('active-row');
  }

  function obre(id) {
    const fila = $(id);
    const enllac = fila && fila.querySelector('a.info-link');
    if (!enllac) return false;                       // casa sense fitxa encara
    const panell = $('info-panel');
    clearTimeout(netejaTimer);
    const jaObert = panell.classList.contains('open');
    $('info-title').textContent = enllac.textContent.trim();
    const marc = document.createElement('iframe');
    marc.className = 'info-frame';
    marc.title = 'Fitxa de ' + $('info-title').textContent;
    marc.src = enllac.getAttribute('href');
    marcActual = marc;
    $('info-content').replaceChildren(marc);
    panell.classList.add('amb-fitxa', 'open');
    marca(fila);
    // Si el panell ja era obert (canvi de casa), no s'afegeix una altra entrada a l'historial
    if (jaObert) history.replaceState({ panelOpen: true }, '');
    else history.pushState({ panelOpen: true }, '');
    return true;
  }

  function tanca() {
    const panell = $('info-panel');
    panell.classList.remove('open');
    const fila = filaActiva;
    setTimeout(() => {                               // la fila marró es desmarca poc després
      if (fila && !panell.classList.contains('open')) fila.classList.remove('active-row');
      if (filaActiva === fila) filaActiva = null;
    }, 1000);
    clearTimeout(netejaTimer);
    netejaTimer = setTimeout(() => {                 // buida la fitxa quan el panell ja és tancat
      if (!panell.classList.contains('open')) { $('info-content').replaceChildren(); marcActual = null; }
    }, 400);
  }

  window.openInfo = obre;
  window.closeInfo = tanca;                          // el botó X de cases.html crida closeInfo()

  // Clic a un renom de la taula (Ctrl/Maj/clic del mig conserven el comportament normal de l'enllaç)
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a.info-link');
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const fila = a.closest('tr');
    if (!fila || !fila.id) return;
    e.preventDefault();
    obre(fila.id);
  });

  // Enllaç a una altra casa dins d'una fitxa mostrada al panell (el missatge l'envia layout.js)
  window.addEventListener('message', function (e) {
    if (!marcActual || e.source !== marcActual.contentWindow) return;
    const d = e.data;
    if (!d || d.tipus !== 'obre-casa' || !/^[a-z0-9-]+$/.test(d.id || '')) return;
    if (obre(d.id)) $(d.id).scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  window.addEventListener('popstate', function () {
    const p = $('info-panel');
    if (p && p.classList.contains('open')) tanca();
  });

  document.addEventListener('keydown', function (e) {
    const p = $('info-panel');
    if (e.key === 'Escape' && p && p.classList.contains('open')) tanca();
  });

  // Arribada des d'un enllaç extern cases.html#<casa>: ressalta la fila i obre el panell
  function desDeAncora() {
    const id = decodeURIComponent(location.hash.replace('#', '')).trim();
    const fila = id && $(id);
    if (!fila) return;
    fila.classList.add('highlight-row');
    setTimeout(() => fila.classList.remove('highlight-row'), 1500);
    setTimeout(() => obre(id), 300);                 // una mica més tard per evitar salts
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', desDeAncora);
  else desDeAncora();
})();
