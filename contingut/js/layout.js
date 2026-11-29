// layout.js - capçalera, menú i peu comuns a totes les pàgines
(function () {
  const MENU = [
    ['inici',  'index.html',            'Inici'],
    ['quisom', 'contingut/quisom.html', 'Qui som'],
    ['cases',  'contingut/cases.html',  'Cases'],
    ['mapa',   'contingut/mapa.html',   'Mapa'],
    ['fonts',  'contingut/fonts.html',  'Fonts i testimonis']
  ];

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const base = this.getAttribute('base') || '';
      const actiu = this.getAttribute('actiu');
      const items = MENU.map(([id, href, text]) =>
        `<li><a href="${base}${href}"${id === actiu ? ' class="active"' : ''}>${text}</a></li>`
      ).join('\n');
      this.innerHTML = `
<header>
  <h1 class="titol-lloc">Renoms de les Cases de Matadepera</h1>
  <p class="description"><em>Quan dir "Sóc de cal..." era més important que el cognom o l’adreça</em><br></p>
  <div class="bloc-foto-header">
    <img src="${base}contingut/imatges/panoramica-matadepera-1940.png" alt="Matadepera 1940" class="header-image" width="1000" height="285">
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
      this.innerHTML = `
<footer>
  &copy; 2026 Llorenç Robert Lairla i Marc Sellarès Genescà: tots els continguts d'aquest web,<br>
  excepte altres autors especificats.<br>
  <span style="color: #eaeaea;">Si compartiu, cal esmentar els autors.</span><br>
  &copy; 2026 Marc Sellarès Genescà, disseny web i imatges.<br>Tots els drets reservats.
</footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
