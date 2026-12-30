import test from 'node:test'
import assert from 'node:assert/strict'
import { Guard } from '../src/guard.js'
import { Match } from '../src/fight.js'
import { contact, duration, strikePose, elbowPose } from '../src/strike.js'
import { cue } from '../src/overtime.js'
import * as T from 'three'

test('rapid overlapping thumbs stay independent while a deliberate chord still guards', () => {
  const g = new Guard()
  const t = (n, x) => ({ touch: true, id: x, x, t: n })
  for (const delay of [24, 44, 60, 85, 102]) {
    g.punched(60)
    g.touch(t(100, 100), t(100 + delay, 250), 390)
    assert.equal(g.update(100 + delay), false)
  }
  g.touch(t(180, 100), t(190, 250), 390)
  assert.equal(g.update(200), true)
  g.reset()
  g.touch(t(210, 130), t(220, 145), 390)
  assert.equal(g.update(240), false)
  g.touch({ ...t(270, 120), item: {} }, t(290, 260), 390)
  assert.equal(g.update(300), false)
})

function pose(kind, s, u) {
  const hand = new T.Object3D()
  hand.userData.side = s
  hand.position.set(s * 0.65, -1.12, 3.16)
  hand.scale.setScalar(0.58)
  hand.rotation.set(-0.22, s * 0.54, s * 0.245)
  const a = { kind, x: s * 0.26, y: 0.04 }
  const weight = strikePose(hand, a, new T.Vector3(), u)
  const wrist = hand.localToWorld(new T.Vector3(0, -0.82, 0.17))
  const elbow = elbowPose(hand, { w: 3.91 }, a, weight, wrist)
  const front = hand.localToWorld(new T.Vector3(0, 0.55, 0))
  return { hand, front, elbow, wrist }
}
test('all five strikes meet the aim at the hit frame and recover to the original guard', () => {
  for (const kind of Object.keys(duration))
    for (const s of [-1, 1]) {
      const { front } = pose(kind, s, contact[kind])
      assert.ok(front.distanceTo(new T.Vector3(s * (kind === 'super' ? 0.62 : 0.26), 0.04, 1.02)) < 1e-6)
      const begin = pose(kind, s, 0),
        end = pose(kind, s, 1)
      assert.ok(begin.hand.position.distanceTo(end.hand.position) < 1e-6)
      assert.ok(begin.hand.quaternion.angleTo(end.hand.quaternion) < 1e-6)
      for (let j = 1; j <= 50; j++) {
        const left = pose(kind, -1, j / 50),
          right = pose(kind, 1, j / 50)
        assert.ok(left.front.distanceTo(right.front.multiply(new T.Vector3(-1, 1, 1))) < 1e-6)
      }
    }
})
test('uppercut loads below guard and follows through vertically, hook travels across with raised elbow', () => {
  for (const s of [-1, 1]) {
    const start = pose('up', s, 0),
      load = pose('up', s, 0.145)
    assert.ok(load.front.y < start.front.y)
    const up = pose('up', s, contact.up),
      hook = pose('hook', s, contact.hook)
    assert.ok(up.elbow.y < hook.elbow.y - 1)
    assert.ok(pose('up', s, 0.565).front.y > up.front.y + 0.2)
    assert.ok(s * pose('hook', s, 0.565).front.x < s * hook.front.x - 0.15)
  }
})
test('coffee instruction tracks real rewards and first encounters allow extra time', () => {
  const m = new Match(8)
  m.hp = 10
  m.health = 91
  m.extra.tick(m)
  assert.deepEqual(cue('C', m), ['往上滑', '回血 +9'])
  assert(m.clock >= 2.65)
  assert.match(m.extra.strike(m, m.extra.lanes[0], 'jab').tip, /从咖啡上往上滑/)
  m.endless = true
  assert.equal(cue('C', m)[1], '补怒气')
  assert.match(cue('A', m)[0], /别碰/)
})
