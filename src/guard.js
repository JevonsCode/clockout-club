// A second thumb raises the gloves immediately. A short tap leaves time for
// the incoming hit, while a deliberate swipe or hold returns both hands to play.
const JOIN_MS = 110
const TAP_MS = 250
const PULSE_MS = 360

export class Guard {
  buttons = new Set()
  pair = null
  until = 0

  reset() {
    this.buttons.clear()
    this.cancelTouch()
  }

  cancelTouch() {
    this.pair = null
    this.until = 0
  }

  touch(a, b) {
    if (!a?.touch || !b.touch || a.moved || b.t - a.t > JOIN_MS) return
    this.pair = [a, b]
    this.until = b.t + PULSE_MS
  }

  update(now) {
    if (this.pair && (this.pair.some(a => a.moved) || now - this.pair[1].t > TAP_MS)) this.cancelTouch()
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
