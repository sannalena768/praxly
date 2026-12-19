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

// Testphase 30 Tage für Anmeldungen bis 31.01.2027 (App: AGB 3.1). Im HTML steht bewusst 14 Tage:
// Ab 01.02.2027 gilt das von selbst wieder, ohne Änderung an den Seiten.
(function () {
  if (Date.now() >= Date.parse('2027-02-01T00:00:00+01:00')) return
  var ZUSATZ = ' (bis 31. Jänner)'
  var REGELN = [
    /14(?=(?:\s|\u00a0)Tage(?:n)?(?:\s+lang)?,?\s+(?:gratis|kostenlos|kostenfrei|testen|Test\b|Testzeit|Gratis|ohne\s+(?:Karte|Kreditkarte|Zahlung)|parallel|in deiner Praxis|Praxly))/g,
    /14(?=-Tage-Test)/g,
    /14(?=\s+Tagen\s+(?:Gratis|weitermachen))/g,
    /(testest du |du testest |Test dauert |Testphase:? |Test: |ersten |nach den |Die (?=14 Tage laufen)|testet |du Praxly |du es |Probier es |Praxly )14(?=\s+Tage)/g
  ]
  /* Der verlängerte Button-Text (30 Tage, bis 31. Jänner) darf umbrechen, nie seitlich überlaufen (Handy 375 px). */
  var st = document.createElement('style')
  st.textContent = 'a.nav-cta,a.cta-btn,a.btn,.top-cta a,.mobil-cta a{white-space:normal;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}.top-cta .nav-cta{display:inline-block}'
  document.head.appendChild(st)
  function lauf() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, liste = []
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('14') > -1) liste.push(n)
    liste.forEach(function (n) {
      var el = n.parentElement
      if (!el || el.closest('script,style,textarea,[data-test-fix]')) return
      var zelle = el.closest('td')
      if (zelle && zelle.cellIndex !== 1) return
      var block = el.closest('p,li,td,h2,h3,a,div')
      if (block && /Wellpoint|appointmed|Treatsoft|Synaptos/.test(block.textContent) && !/Praxly/.test(block.textContent)) return
      var alt = n.nodeValue, neu = alt
      REGELN.forEach(function (r) { neu = neu.replace(r, function (m, vor) { return (typeof vor === 'string' ? vor : '') + '30' }) })
      if (neu === alt) return
      if (!el.closest('header,nav,[data-bis],.mobil-cta') && neu.indexOf('31. Jänner') < 0 && !/(?:[Nn]ach|Die) (?:den )?30/.test(neu))
        neu = neu.replace(/30(?:\s|\u00a0|-)Tage(?:n)?(?:-Test|\s+(?:gratis|kostenlos|kostenfrei)(?:\s+testen)?|\s+testen)?/, '$&' + ZUSATZ)
      n.nodeValue = neu
    })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lauf)
  else lauf()
})()
// Chat-Knopf (lädt Crisp erst nach Zustimmung, siehe chat.js)
;(function () {
  function chat() { var s = document.createElement('script'); s.src = '/chat.js'; s.defer = true; document.body.appendChild(s) }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chat)
  else chat()
})()
