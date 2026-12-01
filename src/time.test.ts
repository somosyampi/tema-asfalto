import assert from 'node:assert/strict'
import { test } from 'node:test'
import { dropTime, split } from './time.ts'

test('lê a data do drop no horário de Brasília', () => {
  assert.deepEqual(dropTime('20/12/2026 19:00'), { at: Date.parse('2026-12-20T22:00:00Z'), label: 'Dom 20/12 · 19h' })
  assert.equal(dropTime('2026-12-20 19:30')?.at, Date.parse('2026-12-20T22:30:00Z'))
  assert.equal(dropTime('5/1/2027')?.label, 'Ter 05/01 · 00h')
  assert.equal(dropTime('31/12/2026 23h')?.at, Date.parse('2027-01-01T02:00:00Z'))
})

test('recusa a data que não existe', () => {
  for (const text of ['', null, '31/02/2027 10:00', '20/12/2026 24:00', 'amanhã', '2026-13-01']) assert.equal(dropTime(text), null)
})

test('divide o tempo que falta em dias, horas, minutos e segundos', () => {
  assert.deepEqual(split(((2 * 24 + 3) * 60 + 4) * 60_000 + 5_000), [2, 3, 4, 5])
  assert.deepEqual(split(999), [0, 0, 0, 0])
})
