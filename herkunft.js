/* Herkunft für Praxly-Registrierungen (04.12.2026).
   Gibt utm_* an die Links zu app.praxly.at weiter, damit Praxly weiß, welcher Kanal eine Praxis bringt.
   Nur aus der aktuellen Adresse, nichts wird im Browser gespeichert. Ohne utm: utm_source=praxly.at, utm_medium=website, utm_campaign=<Seite>.
   Keine Cookies, keine Personendaten, kein Tracking-Dienst. */
(function () {
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var OK = /^[a-z0-9._+\-]{1,60}$/;
  function sauber(v) { v = String(v || '').trim().toLowerCase(); return OK.test(v) ? v : null; }
  var utm = null, p = new URLSearchParams(location.search), neu = {}, n = 0;
  KEYS.forEach(function (k) { var v = sauber(p.get(k)); if (v) { neu[k] = v; n++; } });
  if (n) utm = neu;
  /* Für Formulare (Checkliste, Leitfaden): utm aus der Adresse als Text, z. B. utm_source=x&utm_content=y. Nur wenn die Adresse utm enthält. */
  window.praxlyHerkunft = n ? KEYS.filter(function (k) { return neu[k]; }).map(function (k) { return k + '=' + neu[k]; }).join('&') : '';
  if (!utm) {
    var seite = sauber(location.pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '-').replace(/\.html$/, '')) || 'startseite';
    utm = { utm_source: 'praxly.at', utm_medium: 'website', utm_campaign: seite };
  }
  /* Empfehlung (11.12.2026): praxly.at/?ref=<code> oder ?empfehlung=<code> (10 Zeichen a-z/0-9) an die App-Links weitergeben. */
  var EMPF = /^[a-z0-9]{10}$/;
  var empf = [p.get('empfehlung'), p.get('ref')].map(function (v) { return String(v || '').trim().toLowerCase(); }).filter(function (v) { return EMPF.test(v); })[0] || null;
  /* Ergänzt eine App-Adresse um utm_* und Empfehlung; auch für später gebaute Links (mobil-cta.js). */
  function ergaenzen(href) {
    try {
      var u = new URL(href);
      KEYS.forEach(function (k) { if (utm[k] && !u.searchParams.has(k)) u.searchParams.set(k, utm[k]); });
      if (empf && !u.searchParams.has('empfehlung') && !u.searchParams.has('ref')) u.searchParams.set('empfehlung', empf);
      return u.toString();
    } catch (e) { return href; }
  }
  window.praxlyLinkErgaenzen = ergaenzen;
  function anhaengen() {
    var links = document.querySelectorAll('a[href^="https://app.praxly.at/"]');
    for (var i = 0; i < links.length; i++) links[i].href = ergaenzen(links[i].href);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', anhaengen); else anhaengen();
})();
