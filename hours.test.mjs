// Prueba propia (examen DevOps): regla del porcentaje de horas usadas.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {usedPercent} from './hours.js'
import {validate, example} from './server/domain.mjs'

test('El porcentaje de horas usadas cambia al registrar una sesión', () => {
  assert.equal(usedPercent(0, 10), 0)
  assert.equal(usedPercent(30, 10), 5)      // 30 min de 10 h = 5 %
  assert.equal(usedPercent(30 + 90, 10), 20) // otra sesión de 90 min sube a 20 %
  assert.equal(usedPercent(600, 10), 100)
  assert.equal(usedPercent(660, 10), 110)   // puede superar el presupuesto
})

test('Una sesión solo es válida si pertenece a un proyecto existente', () => {
  assert.equal(validate(example), undefined)
  const huerfana = {...example, sessions: [{...example.sessions[0], projectId: 'no-existe'}]}
  assert.match(validate(huerfana), /requiere un proyecto/)
})
