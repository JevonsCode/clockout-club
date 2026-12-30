// A second thumb raises the gloves immediately. A short tap leaves time for
// the incoming hit, while a deliberate swipe or hold returns both hands to play.
const JOIN_MS = 52
const COMBO_JOIN_MS = 18
const COMBO_MS = 340
const TAP_MS = 185
const PULSE_MS = 360

export class Guard {
  lastPunch = -Infinity
  buttons = new Set()
  pair = null
  until = 0

  reset() {
    this.lastPunch = -Infinity
    this.buttons.clear()
    this.cancelTouch()
  }

  cancelTouch() {
    this.pair = null
    this.until = 0
  }

  punched(at) {
    this.lastPunch = at
    this.cancelTouch()
  }

  touch(a, b, width = 0) {
    if (!a?.touch || !b.touch || a.moved || a.item || b.item) return
    // During a flurry, require a near-simultaneous chord rather than two
    // briefly overlapping taps. Keep a wider window from a resting guard.
    const join = b.t - this.lastPunch < COMBO_MS ? COMBO_JOIN_MS : JOIN_MS
    if (b.t < a.t || b.t - a.t > join || Math.abs(a.x - b.x) < Math.min(58, width * 0.14)) return
    this.pair = [a, b]
    this.until = b.t + PULSE_MS
  }

  update(now) {
    if (this.pair && (this.pair.some((a) => a.moved) || now - this.pair[1].t > TAP_MS)) this.cancelTouch()
    return this.buttons.size > 0 || this.until > now
  }

  // Consuming both contacts prevents either lift from also throwing a jab.
  consume(intents) {
    if (!this.pair) return false
    for (const a of this.pair) intents.delete(a.id)
    this.pair = null
    return true
  }
}
