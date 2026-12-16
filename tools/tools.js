/* Gemeinsam für die Werkzeuge unter /tools/. Speichert und sendet nichts. */
(function () {
  var b = document.querySelector('.nav-burger'), u = document.getElementById('nav-links');
  if (b && u) {
    var offen = function (o) { u.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); b.textContent = o ? '✕' : '☰'; };
    b.addEventListener('click', function () { offen(!u.classList.contains('open')); });
    u.addEventListener('click', function (e) { if (e.target.closest('a')) offen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') offen(false); });
  }
  /* Die Berufswahl steht dann auch im Registrierungslink (?beruf=). */
  var wahl = document.getElementById('beruf');
  function links() {
    if (!wahl) return;
    document.querySelectorAll('a.reg').forEach(function (a) {
      var url = new URL(a.href); url.searchParams.set('beruf', wahl.value); a.href = url.toString();
    });
  }
  if (wahl) wahl.addEventListener('change', links);
  window.werkzeug = {
    eur: function (n) { return n.toLocaleString('de-AT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; },
    zahl: function (id) { var e = document.getElementById(id); var v = parseFloat(String(e.value).replace(',', '.')); return isFinite(v) && v >= 0 ? v : null; },
    datum: function (v) { var p = String(v || '').split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : ''; }
  };
})();
