// Live-Chat (Crisp): Vor der Zustimmung wird nichts von Crisp geladen, gespeichert oder übertragen.
(function () {
  if (document.getElementById('px-chat')) return
  var box = document.createElement('div')
  box.id = 'px-chat'
  box.innerHTML = '<style>#px-chat{position:fixed;right:16px;bottom:16px;z-index:95;font:400 16px/1.45 system-ui,sans-serif;text-align:right}' +
    '@media (max-width:720px){#px-chat{bottom:112px;right:12px}}' +
    '#px-chat button{min-height:48px;padding:10px 18px;border-radius:999px;border:2px solid #0f1f14;background:#fff;color:#0f1f14;font:700 16px system-ui,sans-serif;cursor:pointer}' +
    '#px-chat .ja{background:#0f1f14;color:#fff}' +
    '#px-chat .hinweis-chat{width:min(320px,calc(100vw - 32px));margin:0 0 8px auto;padding:16px;background:#fff;color:#0f1f14;border:1px solid #c9d3cc;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.18);text-align:left}' +
    '#px-chat .hinweis-chat p{margin:0 0 10px}#px-chat a{color:#0f1f14;text-decoration:underline}</style>' +
    '<div class="hinweis-chat" id="px-chat-hinweis" hidden><p>Der Chat wird von Crisp (Frankreich) bereitgestellt, mehr in der <a href="/datenschutz.html#chat">Datenschutzerklärung</a>.</p>' +
    '<p>Mit „Zustimmen und starten“ wird Crisp geladen und setzt Cookies. Bitte keine Gesundheitsdaten in den Chat schreiben.</p>' +
    '<button type="button" class="ja">Zustimmen und starten</button></div>' +
    '<button type="button" class="auf" aria-expanded="false" aria-controls="px-chat-hinweis">Chat öffnen</button>'
  document.body.appendChild(box)
  var hinweis = box.querySelector('.hinweis-chat'), auf = box.querySelector('.auf')
  auf.addEventListener('click', function () {
    hinweis.hidden = !hinweis.hidden
    auf.setAttribute('aria-expanded', String(!hinweis.hidden))
    auf.textContent = hinweis.hidden ? 'Chat öffnen' : 'Schließen'
  })
  /* Handy: Der Chat-Knopf blendet sich aus, solange er einen Test-Button überdecken würde. */
  var CTA = 'a.btn-test,a.cta-btn,a.cta-oben-btn,.cta-block a,.top-cta a', warte = false
  function pruefen() {
    warte = false
    var weg = false
    /* 25.12.2026: Am Handy auf dem ersten Bildschirm ausblenden (dort liegt der Test-Knopf im Hero). */
    if (window.innerWidth <= 720 && hinweis.hidden && window.scrollY <= 600) weg = true
    if (!weg && window.innerWidth <= 720 && hinweis.hidden) {
      var c = auf.getBoundingClientRect(), l = document.querySelectorAll(CTA)
      for (var i = 0; i < l.length && !weg; i++) {
        var r = l[i].getBoundingClientRect()
        if (r.width && r.bottom > 0 && r.top < window.innerHeight && !(c.right < r.left || c.left > r.right || c.bottom < r.top - 8 || c.top > r.bottom + 8)) weg = true
      }
    }
    box.style.visibility = weg ? 'hidden' : ''
  }
  function planen() { if (!warte) { warte = true; requestAnimationFrame(pruefen) } }
  window.addEventListener('scroll', planen, { passive: true })
  window.addEventListener('resize', planen)
  window.addEventListener('load', planen)
  planen()
  box.querySelector('.ja').addEventListener('click', function () {
    window.$crisp = []
    window.CRISP_WEBSITE_ID = '60268790-d4ea-4526-bde6-fcef133cbd3f'
    window.CRISP_RUNTIME_CONFIG = { locale: 'de' }
    window.$crisp.push(['do', 'chat:open'])
    var s = document.createElement('script')
    s.src = 'https://client.crisp.chat/l.js'
    s.async = true
    document.head.appendChild(s)
    box.remove()
  })
})()
