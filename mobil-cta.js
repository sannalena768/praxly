/* Fixer "Gratis testen"-Balken am Handy für Ratgeber- und Unterseiten (09.12.2026).
   Erscheint erst nach etwas Scrollen, verschwindet beim Abschluss-Kasten. Keine Speicherung, keine Cookies.
   10.12.: Baut sich erst beim ersten Scrollen auf und misst nur einmal pro Bild (requestAnimationFrame),
   damit das Laden der Seite nicht blockiert wird. */
(function () {
  if (!window.matchMedia || !window.matchMedia('(max-width: 720px)').matches) return;
  var bar = null, endeSichtbar = false, geplant = false;
  function bauen() {
    // 11.12.: prüft die eigene ID (vorher Tippfehler „mobile-cta“) und einen eigenen Seiten-Balken (.mobile-cta wie auf der Startseite)
    if (document.getElementById('mobil-cta') || document.querySelector('.mobile-cta')) return false;
    var seite = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'startseite';
    // 11.12.: Beruf aus der Adresse mitgeben, dann ist er in der Registrierung schon gewählt (nur eindeutige Seiten)
    var p = seite.toLowerCase(), treffer = [];
    if (/massage/.test(p)) treffer.push('heilmassage');
    if (/ergo/.test(p)) treffer.push('ergo');
    if (/logopaed/.test(p)) treffer.push('logo');
    if (/physio|osteopath/.test(p)) treffer.push('physio');
    var beruf = treffer.length === 1 ? '&beruf=' + treffer[0] : '';
    bar = document.createElement('div');
    bar.id = 'mobil-cta';
    bar.setAttribute('style', 'position:fixed;left:0;right:0;bottom:0;z-index:90;background:#fff;border-top:1px solid #c9d3cc;padding:10px 16px calc(10px + env(safe-area-inset-bottom));text-align:center;transform:translateY(110%);transition:transform .25s;font-family:inherit');
    bar.innerHTML = '<a href="https://app.praxly.at/registrierung?utm_content=' + encodeURIComponent(seite) + '-mobil' + beruf + '" class="nav-cta" style="display:flex;align-items:center;justify-content:center;min-height:48px;width:100%;box-sizing:border-box">14 Tage gratis testen</a>' +
      '<div style="margin-top:4px;font-size:.875rem;color:#41524a">Ohne Karte. Einrichtung und Datenumzug gratis.</div>';
    var a = bar.querySelector('a');
    if (a && window.praxlyLinkErgaenzen) a.href = window.praxlyLinkErgaenzen(a.href);
    document.body.appendChild(bar);
    var ende = document.querySelector('.cta-block');
    if (ende && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { endeSichtbar = e[0].isIntersecting; planen(); }).observe(ende);
    }
    return true;
  }
  function pruefen() {
    geplant = false;
    if (!bar && !bauen()) { window.removeEventListener('scroll', planen); return; }
    var y = window.scrollY;
    var zeigen = y > 700 && !endeSichtbar && (window.innerHeight + y) < document.documentElement.scrollHeight - 500;
    bar.style.transform = zeigen ? 'none' : 'translateY(110%)';
  }
  function planen() {
    if (geplant) return;
    geplant = true;
    window.requestAnimationFrame(pruefen);
  }
  window.addEventListener('scroll', planen, { passive: true });
})();
