// Die Leitfaden-/Checklisten-Formulare prüfen die E-Mail im Browser.
// Der Server (app.praxly.at/api/checkliste) verlangt mindestens 2 Zeichen nach dem letzten Punkt.
// Ist die Prüfung im Browser lockerer, sieht man bei z. B. „name@gmx.a“ nur
// „Das hat leider nicht geklappt“ statt „Bitte gib eine gültige E-Mail-Adresse ein.“
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const SERVER = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const seiten = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
  .map((d) => join(root, d.name, 'index.html'))
  .filter((p) => existsSync(p) && readFileSync(p, 'utf8').includes('app.praxly.at/api/checkliste'))

test('es gibt Seiten mit dem Leitfaden-Formular', () => {
  assert.ok(seiten.length >= 7, `nur ${seiten.length} gefunden`)
})

for (const p of seiten) {
  test(`E-Mail-Prüfung wie am Server: ${p.slice(root.length + 1)}`, () => {
    const html = readFileSync(p, 'utf8')
    const m = html.match(/if \(!(\/.+?\/)\.test\(email\)\)/)
    assert.ok(m, 'E-Mail-Prüfung nicht gefunden')
    const re = new Function(`return ${m[1]}`)()
    for (const gut of ['anna@gmx.at', 'a.b+gruenden@praxis.co.at']) assert.ok(re.test(gut), gut)
    for (const schlecht of ['anna@gmx.a', 'anna@gmx', 'anna gmx.at', 'a@b.c']) {
      assert.equal(re.test(schlecht), SERVER.test(schlecht), schlecht)
    }
  })
}
