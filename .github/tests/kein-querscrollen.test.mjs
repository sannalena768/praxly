// Prüft: Kein Knopf mit der Klasse nav-cta darf am Handy (375 px) breiter als der Bildschirm werden.
// .nav-cta hat white-space: nowrap. Lange Knopftexte brauchen deshalb white-space:normal,
// sonst lässt sich die ganze Seite seitlich verschieben (QA 10.12.2026: 3 Ratgeber, 414 px statt 375 px).
// Start: node --test .github/tests/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const wurzel = new URL('../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
function htmlDateien(dir) {
  return readdirSync(dir).flatMap(n => {
    if (n.startsWith('.') || n === 'node_modules') return []
    const p = join(dir, n)
    return statSync(p).isDirectory() ? htmlDateien(p) : n.endsWith('.html') ? [p] : []
  })
}
// Bei 0,85rem (13,6 px) passen in den Inhaltsbereich am Handy gut 40 Zeichen (gemessen: 36 Zeichen passen, 52 nicht) in eine Zeile
const MAX_ZEICHEN_OHNE_UMBRUCH = 40

test('lange nav-cta-Knöpfe dürfen umbrechen (kein Querscrollen bei 375 px)', () => {
  const fehler = []
  for (const f of htmlDateien(wurzel)) {
    const html = readFileSync(f, 'utf8')
    for (const m of html.matchAll(/<a\b([^>]*class="[^"]*\bnav-cta\b[^"]*"[^>]*)>([^<]*)<\/a>/g)) {
      const text = m[2].replace(/&[a-z]+;/g, ' ').trim()
      if (text.length > MAX_ZEICHEN_OHNE_UMBRUCH && !/white-space:\s*normal/.test(m[1])) fehler.push(`${f.slice(wurzel.length)}: „${text}“`)
    }
  }
  assert.deepEqual(fehler, [])
})
