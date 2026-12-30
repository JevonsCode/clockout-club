import test from 'node:test'
import assert from 'node:assert/strict'
import { Guard } from '../src/guard.js'
import { Match } from '../src/fight.js'

const hands = (delay = 50) => [
  { id: 7, touch: true, t: 100 },
  { id: 8, touch: true, t: 100 + delay },
]

test('a quick two-thumb tap raises the guard immediately and consumes both jabs', () => {
  const g = new Guard()
  const pair = hands()
  const intents = new Map(pair.map(a => [a.id, a]))
  g.touch(...pair)
  assert(g.update(150))
  assert(g.consume(intents))
  assert.equal(intents.size, 0)
  assert(g.update(325))
  assert(!g.update(520))
})

test('staggered taps, mouse, keyboard and moving fingers never form a guard', () => {
  for (const change of [{t: 30}, {touch:false}, {moved:true}]) {
    const g = new Guard()
    const [a,b] = hands()
    g.touch({...a,...change},b)
    assert(!g.update(170))
  }
})

test('swiping or holding both hands allows both punches to go through', () => {
  for (const moved of [true,false]) {
    const g = new Guard()
    const pair = hands()
    g.touch(...pair)
    pair[1].moved = moved
    assert(!g.update(moved ? 180 : 420))
    assert(!g.consume(new Map()))
  }
})

test('button and keyboard guards are independent of the tap window', () => {
  const g = new Guard()
  g.buttons.add(1)
  g.buttons.add('key')
  g.touch(...hands())
  g.cancelTouch()
  assert(g.update(650))
  g.buttons.delete(1)
  assert(g.update(800))
  g.reset()
  assert(!g.update(801))
})

test('a released tap actually absorbs the incoming attack and enables a counter', () => {
  const m = new Match(2)
  m.begin()
  const guard = new Guard()
  guard.touch(...hands())
  guard.consume(new Map())
  m.clock = -m.window + 0.01
  assert.equal(m.tick(0.025, guard.update(260)), 'block')
  assert.equal(m.blocks, 1)
  assert.equal(m.hits, 0)
  assert(m.punch('jab', 1).counter)
})
