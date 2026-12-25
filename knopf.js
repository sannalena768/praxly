/* Fester Knopf „Rückruf / Testzugang“ unten rechts, links neben dem Chat-Knopf (Beschluss Sanna 20.12.2026, F108).
   Führt zur Kontaktseite mit Rückruf-Formular. Keine Cookies, keine Speicherung, kein externes Laden. */
(function () {
  var p = location.pathname.replace(/\/+$/, '');
  if (p === '/kontakt' || document.getElementById('px-knopf')) return;
  var st = document.createElement('style');
  st.textContent = '#px-knopf{position:fixed;right:160px;bottom:16px;z-index:80;display:inline-flex;align-items:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#1a9e52;color:#fff;font:700 16px/1.2 "DM Sans",system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(15,31,20,.25)}' +
    '#px-knopf:hover,#px-knopf:focus-visible{background:#168246;color:#fff;outline:3px solid #a8edca}' +
    '@media (max-width:720px){#px-knopf{right:150px;bottom:112px;font-size:14px;padding:10px 14px}}' +
    '@media print{#px-knopf{display:none}}';
  document.head.appendChild(st);
  var a = document.createElement('a');
  a.id = 'px-knopf';
  a.href = '/kontakt/';
  a.textContent = 'Rückruf / Testzugang';
  a.setAttribute('aria-label', 'Rückruf oder Testzugang anfragen');
  document.body.appendChild(a);
  /* 25.12.2026: Am Handy erst nach dem ersten Bildschirm zeigen. Oben gibt es schon den grünen Test-Knopf,
     und der schwebende Knopf lag dort über der Liste unter dem Hero. */
  if (window.matchMedia && window.matchMedia('(max-width: 720px)').matches) {
    var warte = false;
    var zeigen = function () { warte = false; a.style.display = window.scrollY > 600 ? '' : 'none'; };
    zeigen();
    window.addEventListener('scroll', function () { if (!warte) { warte = true; requestAnimationFrame(zeigen); } }, { passive: true });
  }
})();
