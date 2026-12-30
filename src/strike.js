import * as T from 'three'
import { clamp } from './fight.js'

const V = T.Vector3
const upAxis = new V(0, 1, 0)
const smooth = (t) => t * t * (3 - 2 * t)
export const contact = { jab: 0.4, heavy: 0.43, super: 0.44, up: 0.435, hook: 0.435 }
export const duration = { jab: 0.226, heavy: 0.366, super: 0.44, up: 0.352, hook: 0.34 }

// The aim is the front of the glove. Its centre and wrist follow from the
// knuckle direction, rather than rotating the mitt around its centre on impact.
export function strikePose(hand, action, target, u) {
  const s = hand.userData.side
  const { kind, x, y } = action
  const hook = kind === 'hook',
    up = kind === 'up',
    ult = kind === 'super'
  const when = contact[kind]
  const wind = up || hook ? 0.145 : kind === 'jab' ? 0.04 : 0.11
  const stop = when + (up || hook ? 0.13 : 0.07)
  const ready = hand.position.clone()
  const size = hand.scale.x
  const startQ = hand.quaternion.clone()
  const loaded = ready.clone()
  const focus = new V(clamp(x + (ult ? s * 0.36 : 0), -1.16, 1.16), y, 1.02).add(target)
  const axis = (
    up ? new V(-s * 0.16, 0.91, -0.4) : hook ? new V(-s * 0.87, 0.15, -0.49) : new V(-s * 0.22, 0.22, -0.96)
  ).normalize()
  const punchQ = new T.Quaternion().setFromUnitVectors(upAxis, axis)
  const roll = up ? 2.56 : hook ? -0.55 : 0.06
  punchQ.multiply(new T.Quaternion().setFromAxisAngle(upAxis, s * roll))
  const power = ult ? 1.09 : kind === 'heavy' ? 0.98 : 0.89
  const strike = focus.clone().addScaledVector(axis, -power * 0.55)
  const end = strike.clone().addScaledVector(axis, up ? 0.29 : hook ? 0.25 : 0.065)
  const loadQ = startQ.clone()
  if (up) {
    loaded.add(new V(-s * 0.125, -0.215, -0.32))
    loadQ.multiply(new T.Quaternion().setFromAxisAngle(upAxis, s * 0.72))
  } else if (hook) {
    loaded.add(new V(s * 0.23, 0.33, -0.36))
  } else if (kind !== 'jab') loaded.add(new V(s * 0.06, -0.08, 0.12))
  const a = clamp(u / wind),
    b = clamp((u - wind) / (when - wind)),
    c = clamp((u - when) / (stop - when))
  const back = smooth(clamp((u - stop) / (1 - stop)))
  const drive = b * b * (2 - b)
  const reach = drive + c * (2 - c)
  const phase = smooth(clamp((u - wind * 0.5) / (when - wind * 0.5)))
  const weight = phase * (1 - back)
  const pos = hand.position
  pos.lerp(loaded, smooth(a))
  if (u > wind) {
    pos.lerp(strike, drive)
    // A hook travels around the guard, an uppercut comes inside and rises
    // under the chin. Keep horizontal movement small at the top of the latter.
    const bend = 4 * drive * (1 - drive)
    if (hook) {
      pos.x += s * 0.41 * bend
      pos.y += 0.29 * bend
      pos.z -= 0.21 * bend
    }
    if (up) {
      pos.y -= 0.285 * bend
      pos.z -= 0.27 * bend
      pos.x -= s * 0.075 * bend
    }
  }
  if (reach > 1) pos.lerp(end, reach - 1)
  if (back > 0) {
    pos.lerp(ready, back)
    const arc = 4 * back * (1 - back)
    pos.x += s * (hook ? 0.13 : 0.055) * arc
    pos.y += (up ? 0.12 : -0.11) * arc
    pos.z -= 0.11 * arc
  }
  hand.quaternion.slerp(loadQ, smooth(a)).slerp(punchQ, phase).slerp(startQ, back)
  hand.scale.setScalar(size + (power - size) * weight)
  return weight
}

export function elbowPose(hand, view, move, weight, wrist) {
  const s = hand.userData.side
  const elbow = new V(s * Math.min(1.16, view.w * 0.26), -1.93, 4.55)
  if (!move) return elbow
  const hook = move.kind === 'hook',
    up = move.kind === 'up'
  const dir = new V(0, -1, 0).applyQuaternion(hand.quaternion)
  const bent = wrist.clone().addScaledVector(dir, hook ? 1.36 : up ? 1.29 : 1.75)
  bent.z += hook ? 0.26 : up ? 0.43 : 0.15
  bent.x += s * (up ? 0.14 : 0.08)
  return elbow.lerp(bent, weight)
}
