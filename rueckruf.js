(function () {
  var f = document.getElementById('rr-form');
  if (!f) return;
  var m = document.getElementById('rr-meldung');
  var btn = f.querySelector('button[type=submit]');
  var w = function (id) { return document.getElementById(id).value.trim(); };
  function msg(t, k) { m.textContent = t; m.className = 'rr-msg ' + (k || ''); }
  var wunsch = document.getElementById('rr-wunsch');
  var tel = document.getElementById('rr-telefon');
  function telLabel() { tel.setAttribute('aria-required', wunsch.value === 'rueckruf' ? 'true' : 'false'); }
  wunsch.addEventListener('change', telLabel); telLabel();
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!w('rr-name')) { msg('Bitte gib deinen Namen an.', 'fehler'); return; }
    var mail = w('rr-email');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { msg('Bitte gib eine gültige E-Mail-Adresse an.', 'fehler'); return; }
    if (wunsch.value === 'rueckruf' && !w('rr-telefon')) { msg('Für den Rückruf brauchen wir deine Telefonnummer.', 'fehler'); return; }
    if (!document.getElementById('rr-zustimmung').checked) { msg('Bitte setz das Häkchen, damit wir dich kontaktieren dürfen.', 'fehler'); return; }
    msg('Wird gesendet …', '');
    btn.disabled = true;
    fetch('https://app.praxly.at/api/rueckruf', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: w('rr-name'), email: mail, telefon: w('rr-telefon'), praxis: w('rr-praxis'),
        wunsch: wunsch.value, nachricht: w('rr-nachricht'), website: w('rr-website'), zustimmung: true })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        if (x.ok) { msg('Danke! Du bekommst gleich eine Bestätigung per E-Mail.', 'ok'); f.reset(); telLabel(); }
        else { msg(x.d.fehler || 'Das hat nicht geklappt. Schreib uns an kontakt@praxly.at.', 'fehler'); }
        btn.disabled = false;
      })
      .catch(function () { msg('Das hat nicht geklappt. Schreib uns an kontakt@praxly.at.', 'fehler'); btn.disabled = false; });
  });
})();
