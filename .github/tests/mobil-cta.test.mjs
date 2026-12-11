// mobil-cta.js (Handy-Balken „14 Tage gratis testen“): höchstens ein Balken pro Seite.
// 11.12.2026: Die Prüfung fragte „mobile-cta“ ab, der Balken heißt aber „mobil-cta“. Lief das Skript doppelt
// oder hatte die Seite schon einen eigenen Balken (.mobile-cta, Startseite), wären zwei Balken entstanden.
// Start: node --test .github/tests/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const code = readFileSync(new URL('../../mobil-cta.js', import.meta.url), 'utf8')

// Kleine Browser-Nachbildung: genug für bauen() beim ersten Scrollen
function seite({ eigenerBalken = false, pfad = '/ratgeber/datenschutz-physiopraxis/' } = {}) {
  const angehaengt = []
  const scrollHoerer = []
  const element = () => ({
    id: '', setAttribute() {}, style: {}, innerHTML: '',
    querySelector: () => ({ href: 'https://app.praxly.at/registrierung' }),
  })
  const document = {
    getElementById: id => angehaengt.find(e => e.id === id) || null,
    querySelector: sel => (sel === '.mobile-cta' && eigenerBalken) ? {} : null,
    createElement: element,
    body: { appendChild: e => angehaengt.push(e) },
    documentElement: { scrollHeight: 5000 },
  }
  const window = {
    matchMedia: () => ({ matches: true }),
    addEventListener: (typ, f) => { if (typ === 'scroll') scrollHoerer.push(f) },
    removeEventListener() {},
    requestAnimationFrame: f => f(),
    scrollY: 900, innerHeight: 800,
  }
  const ctx = { window, document, location: { pathname: pfad }, encodeURIComponent }
  vm.createContext(ctx)
  return {
    laden: () => vm.runInContext(code, ctx),
    scrollen: () => scrollHoerer.slice().forEach(f => f()),
    balken: () => angehaengt.filter(e => e.id === 'mobil-cta').length,
  }
}

test('ein Balken nach dem Scrollen', () => {
  const s = seite(); s.laden(); s.scrollen(); s.scrollen()
  assert.equal(s.balken(), 1)
})

test('Skript doppelt eingebunden: trotzdem nur ein Balken', () => {
  const s = seite(); s.laden(); s.laden(); s.scrollen()
  assert.equal(s.balken(), 1)
})

test('Seite mit eigenem Balken (.mobile-cta): kein zweiter', () => {
  const s = seite({ eigenerBalken: true }); s.laden(); s.scrollen()
  assert.equal(s.balken(), 0)
})

test('Prüfung nutzt die richtige ID', () => {
  assert.match(code, /getElementById\('mobil-cta'\)/)
  assert.doesNotMatch(code, /getElementById\('mobile-cta'\)/)
})
