// IndexNow: Schlüsseldatei im Hauptordner muss genau den Schlüssel enthalten, den der Workflow meldet.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

test('Schlüsseldatei passt zum Workflow', () => {
  const dateien = readdirSync(root).filter((n) => /^[0-9a-f]{32}\.txt$/.test(n))
  assert.equal(dateien.length, 1, 'genau eine IndexNow-Schlüsseldatei')
  const key = dateien[0].replace('.txt', '')
  assert.equal(readFileSync(join(root, dateien[0]), 'utf8'), key)
  const wf = readFileSync(join(root, '.github', 'workflows', 'indexnow.yml'), 'utf8')
  assert.ok(wf.includes(`KEY: ${key}`), 'Workflow nutzt denselben Schlüssel')
  assert.ok(wf.includes('https://api.indexnow.org/indexnow'))
})
