import test from 'node:test'
import assert from 'node:assert/strict'
import { Match, gesture, lineup, gloves } from '../src/fight.js'

test('a held thumb, quick swipe, jab and uppercut are distinct at phone and desktop scale', () => {
  for (const size of [320, 450, 900]) {
    assert.equal(gesture(4, -7, 0.18, size), 'jab')
    assert.equal(gesture(65, 5, 0.18, size), 'hook')
    assert.equal(gesture(5, -65, 0.18, size), 'up')
    assert.equal(gesture(2, 2, 0.62, size), 'heavy')
  }
})
test('all 18 machines and five gloves are playable with the same public controls', () => {
  assert.equal(new Set(lineup.map((l) => l[0])).size, 18)
  for (const glove in gloves)
    for (let i = 0; i < 18; i++) {
      const m = new Match(i, +glove)
      for (let j = 0; j < 125 && !m.dead; j++) {
        m.tick(0.27, false)
        const kind = m.charge === 100 ? 'super' : m.guarding ? 'up' : ['jab', 'hook', 'heavy'][j % 3]
        const hp = m.hp
        const result = m.punch(kind, j % 2 ? 1 : -1, 0.95, 0.75)
        assert.ok(result.dmg > 0 && m.hp < hp)
        assert.ok(m.charge >= 0 && m.charge <= 100)
      }
      assert.ok(m.dead)
      assert.equal(m.hp, 0)
      assert.ok(m.points > 0)
      const previous = m.points
      assert.equal(m.punch('hook', 1), undefined)
      assert.equal(m.points, previous)
    }
})
test('break, deflection and reversal have different timing windows', () => {
  function prepare() {
    const m = new Match(9)
    m.begin()
    m.clock = 0.9
    return m
  }
  const guarded = prepare(),
    hit = guarded.punch('jab', -1)
  assert.ok(hit.deflect)
  const broken = prepare().punch('up', 1)
  assert.ok(broken.crush && broken.dmg > hit.dmg * 2)
  let m = prepare()
  m.clock = -m.window * 0.7
  assert.ok(m.punch('hook', -1).counter)
  m = prepare()
  m.clock = -m.window
  assert.equal(m.tick(0.035, true), 'block')
  assert.ok(m.punch('jab', -1).counter)
  m = prepare()
  m.streak = 4
  m.clock = -m.window
  assert.equal(m.tick(0.02, false), 'stagger')
  assert.equal(m.streak, 0)
})
test('super must be earned, consumes the meter, and blocks repeated activation', () => {
  const m = new Match(17)
  assert.equal(m.punch('super', 1), undefined)
  for (let i = 0; i < 10; i++) m.punch('jab', i % 2 ? 1 : -1)
  assert.equal(m.charge, 100)
  assert.ok(m.punch('super', 1).ult)
  assert.equal(m.charge, 0)
  assert.equal(m.punch('super', 1), undefined)
})
test('button mashing alone cannot grant a full rank', () => {
  const m = new Match(0)
  while (!m.dead) m.punch('jab', 1)
  assert.ok(m.grade < 3)
})
test('a miss breaks the chain without giving damage or rage', () => {
  const m = new Match(8)
  m.punch('jab', 1)
  const before = [m.hp, m.hits, m.charge]
  assert.ok(m.punch('hook', 1, 0).miss)
  assert.equal(m.streak, 0)
  assert.deepEqual([m.hp, m.hits, m.charge], before)
})
test('alternating hooks stagger the printer but not an unrelated model', () => {
  for (const i of [6, 7]) {
    const m = new Match(i)
    m.punch('hook', 1)
    m.tick(0.4, false)
    const r = m.punch('hook', -1)
    assert.equal(m.pairs, i === 7 ? 1 : 0)
    assert.equal(r.fault, i === 7 ? '失衡！' : '')
  }
})
test('a timed sidestep enables a counter. A second counter triggers the alarm fault', () => {
  const m = new Match(8)
  m.begin()
  m.clock = -m.window
  assert.equal(m.tick(0.03, false, true), 'dodge')
  assert.ok(m.punch('up', 1).counter)
  m.clock = -0.85 * m.window
  assert.equal(m.punch('jab', 1).fault, '双重反击')
  assert.ok(m.task[1])
  assert.equal(m.reversals, 2)
})
test('the final boss passes each quarter-health barrier once, even under repeated supers', () => {
  const m = new Match(17, 4)
  const gates = []
  while (!m.dead) {
    m.charge = 100
    const blow = m.punch('super', 1)
    if (blow.sheared) gates.push(m.hp)
  }
  assert.deepEqual(
    gates,
    [0.75, 0.5, 0.25].map((k) => Math.floor(m.max * k)),
  )
})
