// layout.js - capçalera, menú i peu comuns a totes les pàgines
(function () {
  // Si la pàgina es mostra dins del panell lateral (iframe) no es dibuixa capçalera, menú ni peu.
  let enPanell = false;
  try { enPanell = window.self !== window.top; } catch (e) { enPanell = true; }
  if (enPanell) document.documentElement.classList.add('en-panell');
  if (enPanell) {
    // Clic a un enllaç a una altra casa dins d'una fitxa mostrada al panell: s'avisa la pàgina del llistat
    document.addEventListener('click', function (e) {
      const a = e.target.closest && e.target.closest('a.casa');
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const m = (a.getAttribute('href') || '').match(/^([a-z0-9-]+)\.html$/);
      if (!m) return;
      e.preventDefault();
      window.parent.postMessage({ tipus: 'obre-casa', id: m[1] }, '*');
    });
  }

  const MENU = [
    ['inici',  'index.html',            'Inici'],
    ['quisom', 'contingut/quisom.html', 'Qui som'],
    ['cases',  'contingut/cases.html',  'Cases'],
    ['mapa',   'contingut/mapa.html',   'Mapa'],
    ['fonts',  'contingut/fonts.html',  'Fonts i testimonis']
  ];

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      if (enPanell) return;
      // h1="no": la pàgina té el seu propi <h1> (p. ex. el nom de la casa) i el títol del lloc passa a <div>
      const t = this.getAttribute('h1') === 'no' ? 'div' : 'h1';
      const base = this.getAttribute('base') || '';
      const actiu = this.getAttribute('actiu');
      const items = MENU.map(([id, href, text]) =>
        `<li><a href="${base}${href}"${id === actiu ? ' class="active"' : ''}>${text}</a></li>`
      ).join('\n');
      this.innerHTML = `
<header>
  <${t} class="titol-lloc">Renoms de les Cases de Matadepera</${t}>
  <p class="description"><em>Quan dir "Sóc de cal..." era més important que el cognom o l’adreça</em><br></p>
  <div class="bloc-foto-header">
    <img src="${base}contingut/imatges/panoramica-matadepera-1940.jpg" alt="Matadepera 1940" class="header-image" width="1000" height="285">
  </div>
</header>
<nav class="navbar">
  <input type="checkbox" id="toggle-menu">
  <label for="toggle-menu" class="menu-icon">&#9776;</label>
  <ul class="menu">
${items}
  </ul>
</nav>`;
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      if (enPanell) return;
      // Anys del copyright: el d'inici és fix i el final s'actualitza sol
      const anys = `2025–${Math.max(new Date().getFullYear(), 2025)}`;
      this.innerHTML = `
<footer>
  &copy; ${anys} Llorenç Robert Lairla i Marc Sellarès Genescà, tots els continguts, excepte altres autors especificats.<br>
  <strong style="color: #eaeaea;">Si compartiu, cal esmentar els autors.</strong><br>
  Disseny web: &copy; ${anys} Marc Sellarès Genescà.<br>
  <span style="font-size: 0.85em;">Llicència <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ca" rel="license">CC BY-NC-ND 4.0</a></span>
</footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
