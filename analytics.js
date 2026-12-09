/* Reichweitenmessung praxly.at mit PostHog (EU-Cloud), cookielos (08.12.2026, Freigabe Sanna).
   - persistence 'memory': nichts wird im Browser gespeichert (keine Cookies, kein localStorage/sessionStorage)
   - kein Session-Recording, keine Umfragen, keine Feature-Flags, keine Personenprofile
   - Autocapture nur für Klicks auf Links und Buttons, nie Formularfelder
   - eigene Events: gratis_testen_klick, ratgeber_zur_app, newsletter_anmeldung, formular_anfrage
   UTM-Parameter aus der Adresse erfasst PostHog automatisch.
   Das PostHog-Skript lädt erst bei der ersten Interaktion oder 4 s nach dem Laden (schneller Seitenaufbau). */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
/* Ladezeit: PostHog-Skript erst bei der ersten Interaktion oder nach 4 Sekunden laden.
   Aufrufe davor (z. B. Klicks) sammelt der Platzhalter oben und schickt sie danach. */
var phGestartet = false;
function phStart() {
  if (phGestartet) return; phGestartet = true;
  posthog.init('phc_DgP4uyDjVJcvZj9d6LvikMeFntGzbri57zmJagjPZTew', {
    api_host: 'https://eu.i.posthog.com',
    persistence: 'memory',
    person_profiles: 'identified_only',
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true,
    capture_pageview: true,
    capture_pageleave: true,
    ip: false,
    property_denylist: ['$ip'],
    autocapture: { dom_event_allowlist: ['click'], element_allowlist: ['a', 'button'] }
  });
}
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (e) { window.addEventListener(e, phStart, { once: true, passive: true }); });
window.addEventListener('load', function () { setTimeout(phStart, 4000); });
(function () {
  var ratgeber = location.pathname.indexOf('/ratgeber/') === 0;
  function utm(href) {
    var o = {};
    try { new URL(href).searchParams.forEach(function (v, k) { if (k.indexOf('utm_') === 0) o['ziel_' + k] = v; }); } catch (e) {}
    return o;
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="https://app.praxly.at/"]');
    if (!a) return;
    phStart();
    var p = utm(a.href); p.seite = location.pathname; p.ziel = a.href.split('?')[0];
    if (a.href.indexOf('https://app.praxly.at/registrierung') === 0) posthog.capture('gratis_testen_klick', p);
    if (ratgeber) posthog.capture('ratgeber_zur_app', p);
  }, true);
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (!f || !f.querySelector) return;
    phStart();
    var nl = f.querySelector('#nl-einwilligung, input[name="newsletter"]');
    if (f.querySelector('input[type="email"]')) posthog.capture('formular_anfrage', { seite: location.pathname, newsletter: !!(nl && nl.checked) });
    if (nl && nl.checked) posthog.capture('newsletter_anmeldung', { seite: location.pathname });
  }, true);
})();
