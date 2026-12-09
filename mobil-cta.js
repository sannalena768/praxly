/* Fixer "Gratis testen"-Balken am Handy für Ratgeber- und Unterseiten (09.12.2026).
   Erscheint erst nach etwas Scrollen, verschwindet beim Abschluss-Kasten. Keine Speicherung, keine Cookies. */
(function () {
  if (window.innerWidth > 720 || document.getElementById('mobile-cta')) return;
  var seite = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'startseite';
  var bar = document.createElement('div');
  bar.id = 'mobil-cta';
  bar.setAttribute('style', 'position:fixed;left:0;right:0;bottom:0;z-index:90;background:#fff;border-top:1px solid #c9d3cc;padding:10px 16px calc(10px + env(safe-area-inset-bottom));text-align:center;transform:translateY(110%);transition:transform .25s;font-family:inherit');
  bar.innerHTML = '<a href="https://app.praxly.at/registrierung?utm_content=' + encodeURIComponent(seite) + '-mobil" class="nav-cta" style="display:flex;align-items:center;justify-content:center;min-height:48px;width:100%;box-sizing:border-box">14 Tage gratis testen</a>' +
    '<div style="margin-top:4px;font-size:.875rem;color:#41524a">Ohne Karte. Einrichtung und Datenumzug gratis.</div>';
  document.body.appendChild(bar);
  var ende = document.querySelector('.cta-block');
  var endeSichtbar = false;
  if (ende && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { endeSichtbar = e[0].isIntersecting; if (window.scrollY > 700) pruefen(); }).observe(ende);
  }
  function pruefen() {
    var zeigen = window.scrollY > 700 && !endeSichtbar && (window.innerHeight + window.scrollY) < document.documentElement.scrollHeight - 500;
    bar.style.transform = zeigen ? 'none' : 'translateY(110%)';
  }
  window.addEventListener('scroll', pruefen, { passive: true });
})();
