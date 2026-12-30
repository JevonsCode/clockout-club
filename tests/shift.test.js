import test from 'node:test'
import assert from 'node:assert/strict'
import { Match } from '../src/fight.js'
import { jobs, ticket, take } from '../src/jobs.js'
import { trials } from '../src/trials.js'

test('each job has a complete 18-round rotation, independent cursors and a safe fallback', () => {
  const save = { memo: '原来的便签' }
  assert.equal(jobs.length, 12)
  assert.equal(new Set(jobs.map((j) => j.id)).size, jobs.length)
  for (const job of jobs) {
    const lines = new Set()
    for (let i = 0; i < 18; i++) {
      const t = take(save, ticket(save, job))
      assert.ok(t.line.length <= 8 && t.line.length > 0)
      lines.add(t.line)
    }
    assert.equal(lines.size, 18)
    assert.equal(ticket(save).index, 0)
    take(save, ticket(save))
  }
  assert.equal(save.memo, '原来的便签')
  assert.equal(ticket(save, jobs[0]).index, 1)
  assert.equal(ticket({ job: '__proto__', cursors: { office: -3 } }).line, jobs[0].lines[0])
})

const incoming = (m, block = false, dodge = false) => {
  m.clock = -m.window
  m.stun = 0
  return m.tick(0.02, block, dodge)
}
test('all stages can defeat an idle player and lock further hits, including both intro fights', () => {
  for (let i = 0; i < 18; i++) {
    const m = new Match(i)
    m.begin()
    for (let t = 0; t < 1500 && !m.over; t++) m.tick(0.04, false)
    assert.equal(m.lost, true)
    assert.equal(m.dead, false)
    assert.equal(m.taken, Math.ceil(100 / m.damage))
    assert.equal(m.punch('up', 1), undefined)
    assert.equal(m.tick(1, false), '')
  }
})
test('recover once after a successful defense, never from automatic counter spam', () => {
  const m = new Match(3)
  m.begin()
  incoming(m)
  assert.equal(m.health, 82)
  incoming(m, true)
  assert.equal(m.health, 82)
  assert.equal(m.punch('hook', 1).heal, 8)
  assert.equal(m.punch('jab', -1).heal, 0)
  incoming(m, false, true)
  assert.equal(m.punch('up', 1).heal, 8)
  incoming(m, true)
  assert.equal(m.punch('up', 1).heal, 2)
  assert.equal(m.health, 100)
  for (let i = 0; i < 3; i++) m.punch('jab', 1)
  m.clock = -m.window * 0.85
  assert.equal(m.punch('jab', 1).counter, false)
})
test('endless carries three strikes between waves and cannot heal', () => {
  let m = new Match(1, 0, 0, true)
  m.begin()
  incoming(m)
  incoming(m, true)
  m.punch('jab', 1)
  assert.equal(m.health, 2)
  m = new Match(2, 0, 1, true, m.health)
  m.begin()
  incoming(m)
  assert.equal(m.health, 1)
  incoming(m)
  assert.equal(m.lost, true)
})
test('all 18 unique sequences can be completed through actual punch/block/dodge logic', () => {
  assert.equal(new Set(trials.map((t) => t.steps.join(''))).size, 18)
  for (let i = 0; i < trials.length; i++) {
    const m = new Match(i)
    m.begin()
    for (const [j, key] of m.trial.steps.entries()) {
      m.stun = 0
      m.clock = key === '破' ? 0.7 : key === '反' ? -0.7 : 2
      if (key === '挡' || key === '闪') incoming(m, key === '挡', key === '闪')
      else {
        if (key === '必') m.charge = 100
        const punch =
          { 摆: 'hook', 左摆: 'hook', 右摆: 'hook', 破: 'up', 勾: 'up', 重: 'heavy', 必: 'super' }[key] ||
          'jab'
        m.punch(punch, key === '右摆' || key === '左' ? -1 : 1)
      }
      assert.equal(m.progress, j + 1, m.trial.name)
    }
    assert.ok(m.task[1] && m.charge === 100 && m.points > 1500)
  }
})
test('two independent swipe targets trigger double only once and expire in game time', () => {
  const m = new Match(1)
  m.begin()
  m.hp = m.max * 0.6
  m.tick(0.01, false)
  const [a, b] = m.extra.lanes
  m.extra.strike(m, a, 'up')
  assert.equal(m.extra.collected, 0)
  m.clock = -0.4
  m.extra.strike(m, a, 'hook')
  assert.equal(m.warning, 0)
  assert.equal(m.extra.strike(m, a, 'hook'), undefined)
  m.tick(0.2, false)
  m.extra.strike(m, b, 'hook')
  assert.equal(m.extra.doubles, 1)
  assert.equal(m.points, 2700)
  m.tick(0.1, false)
  assert.equal(m.extra.lanes.length, 0)
})
test('coffee restores capped health, red alarms penalize only rage and combo', () => {
  const m = new Match(8)
  m.begin()
  m.hp = m.max * 0.6
  m.health = 91
  m.clock = 0.03
  m.tick(0.01, false)
  const [coffee, alarm] = m.extra.lanes
  assert.ok(m.clock >= 1.5)
  m.extra.strike(m, coffee, 'up')
  assert.equal(m.health, 100)
  m.charge = 13
  m.streak = 8
  m.extra.strike(m, alarm, 'jab')
  assert.deepEqual([m.health, m.streak, m.charge], [100, 0, 0])
})
