// One-shot foley. Each patch is mixed into a short mono buffer; playback
// then needs only a buffer source, a gain and a panner per active sound.
const rate = 32000
const tau = 2 * Math.PI
const clip = (x, lo, hi) => Math.min(hi, Math.max(lo, x))
const jitter = (lo, hi) => lo + (hi - lo) * Math.random()

// Reuse a lookup table during cold synthesis to keep heavy impacts responsive.
const waveform = new Float32Array(16384)
for (let i = 0; i < waveform.length; i++) waveform[i] = Math.sin((tau * i) / waveform.length)

function synthesize(ctx, name) {
  const [duration, , patch] = cues[name]
  const buffer = ctx.createBuffer(1, Math.ceil(rate * duration), rate)
  const data = buffer.getChannelData(0)
  const tune = jitter(0.967, 1.03)
  // Inharmonic modes on struck metal and a falling resonant thump on contact.
  function ring(at, seconds, frequency, settle, amplitude, attack = 0.00065, sweep = 0.029) {
    const a = Math.round(at * rate)
    const end = Math.min(a + Math.round(seconds * rate), data.length)
    const step = (waveform.length * tune) / rate
    const decay = Math.exp(-6 / (rate * (seconds - attack))),
      slide = Math.exp(-1 / (rate * sweep))
    const fade = 1 / (attack * rate)
    let phase = 0,
      extra = frequency - settle,
      level = amplitude
    for (let i = a; i < end; i++) {
      phase += (settle + extra) * step
      data[i] += waveform[phase & 16383] * level * Math.min(1, (i - a) * fade)
      extra *= slide
      if (i - a >= attack * rate) level *= decay
    }
  }
  // Swept band-limited noise models air pressure, scuffs and crackling arcs.
  function air(at, seconds, low, high, amplitude, attack = 0.001, shift = 1) {
    const a = Math.round(at * rate)
    const end = Math.min(a + Math.round(seconds * rate), data.length)
    const fade = 1 / (attack * rate),
      decay = Math.exp(-5.7 / Math.max(1, (seconds - attack) * rate))
    let slow = 0,
      quick = 0,
      level = amplitude
    const lo = 1 - Math.exp((-tau * low) / rate),
      hi = 1 - Math.exp((-tau * high) / rate)
    let weight = 1,
      seed = (Math.random() * 2147483647) | 0 || 1
    const gradient = (shift - 1) / (rate * seconds)
    for (let i = a; i < end; i++) {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      const noise = seed / 2147483648
      slow += (noise - slow) * lo * weight
      quick += (noise - quick) * hi * weight
      const f = (i - a) * fade
      const envelope = f < 1 ? f * f * (3 - 2 * f) : 1
      data[i] += (quick - slow) * level * envelope
      if (f >= 1) level *= decay
      weight += gradient
    }
  }
  function plate(t, f, tail, v) {
    // Different mode spacings and damping times avoid a pitched chord.
    const modes = [
      [1, 1, 0.47],
      [1.637, 0.78, 0.29],
      [2.812, 0.58, 0.23],
      [4.585, 0.47, 0.16],
      [6.941, 0.37, 0.16],
      [9.216, 0.28, 0.11],
    ]
    for (const [ratio, hold, gain] of modes) {
      const hz = f * ratio * jitter(0.984, 1.016)
      if (hz > 12000) continue
      ring(t + jitter(0, 0.0015), tail * hold, hz * 1.026, hz, v * gain, 0.00058, 0.009)
    }
  }
  function punch(t, weight) {
    air(t, 0.048, 650, 11200, 0.93 * weight)
    air(t + 0.003, 0.12, 150, 1700, 1.12 * weight, 0.002, 0.4)
    ring(t, 0.203, 311, 64, 0.88 * weight, 0.00065, 0.015)
    ring(t + 0.001, 0.112, 594, 145, 0.42 * weight, 0.0004, 0.008)
    ring(t + 0.009, 0.258, 122, 54, 0.57 * weight, 0.002, 0.025)
    plate(t + 0.002, 401, 0.31, 0.63 * weight)
    // Dry glove impact, then a much quieter slap from the far wall.
    air(t + 0.043, 0.122, 300, 3600, 0.23 * weight, 0.003)
    air(t + 0.078, 0.22, 200, 1400, 0.17 * weight, 0.006)
  }
  function debris(t, n, gain) {
    for (let i = 0; i < n; i++) {
      const u = (i + jitter(0.05, 0.84)) / n
      const time = t + 0.44 * u * u
      const f = jitter(920, 4320)
      const amp = gain * (1 - u * 0.78)
      air(time, 0.046, 960, 13200, amp * 0.49)
      ring(time, 0.067 + u * 0.089, f * 1.06, f, amp * 0.21, 0.00041, 0.004)
      ring(time + 0.003, 0.084, f * 1.77, f * 1.73, amp * 0.097)
      if (i % 3 === 2) plate(time + 0.036, f * 0.27, 0.16, amp * 0.24)
    }
  }
  function arcs(at, n, spacing, v) {
    for (let i = 0; i < n; i++) {
      const t = at + (i + Math.random() * 0.49) * spacing
      air(t, jitter(0.009, 0.034), 1500, 13400, v * jitter(0.34, 0.84), 0.00031, 0.36)
      ring(t, 0.026, jitter(1800, 4200), 320, v * 0.19, 0.0003, 0.0028)
    }
  }
  patch({ ring, air, plate, punch, debris, arcs })
  // Suppress DC and fade residual modes before normalizing each variation.
  let peak = 0.001,
    prev = 0,
    y = 0
  for (let i = 0; i < data.length; i++) {
    const x = data[i]
    y = x - prev + 0.995 * y
    prev = x
    data[i] = y * Math.min(1, (data.length - i) / 384)
    peak = Math.max(peak, Math.abs(data[i]))
  }
  for (let i = 0; i < data.length; i++) data[i] /= peak
  return buffer
}

// [tail length in seconds, gain before the master limiter, source layers]
const cues = {
  whoosh: [
    0.225,
    0.29,
    ({ air, ring }) => {
      air(0, 0.172, 112, 1860, 1, 0.048, 0.21)
      air(0.014, 0.121, 810, 6800, 0.26, 0.023, 0.18)
      ring(0.021, 0.122, 231, 68, 0.121, 0.036, 0.028)
    },
  ],
  smack: [0.378, 0.68, ({ punch }) => punch(0, 1)],
  break: [
    0.81,
    0.68,
    ({ ring, air, plate, debris, arcs }) => {
      air(0, 0.095, 440, 11200, 0.97)
      ring(0, 0.27, 268, 65, 1.04)
      plate(0, 283, 0.48, 0.88)
      plate(0.019, 507, 0.31, 0.65)
      air(0.04, 0.49, 170, 2750, 0.72, 0.009, 0.29)
      arcs(0.023, 10, 0.011, 0.43)
      debris(0.024, 24, 0.84)
      plate(0.379, 187, 0.34, 0.33)
      air(0.464, 0.154, 800, 5800, 0.17, 0.005)
    },
  ],
  ko: [
    1.26,
    0.83,
    ({ ring, air, punch, plate, debris, arcs }) => {
      punch(0, 1)
      ring(0.031, 0.82, 131, 38, 1.06, 0.002, 0.047)
      ring(0.031, 0.37, 361, 79, 0.58, 0.002, 0.022)
      air(0.034, 0.94, 65, 1860, 1.8, 0.004, 0.22)
      air(0.046, 0.48, 480, 10140, 0.82, 0.004, 0.32)
      plate(0.043, 203, 0.86, 0.96)
      debris(0.056, 31, 0.68)
      arcs(0.12, 14, 0.016, 0.39)
      plate(0.456, 138, 0.73, 0.52)
      air(0.517, 0.65, 128, 2820, 0.26, 0.019, 0.41)
      plate(0.695, 356, 0.42, 0.18)
    },
  ],
  counter: [
    0.554,
    0.72,
    ({ punch, ring, plate, arcs }) => {
      punch(0, 0.9)
      plate(0.003, 760, 0.38, 0.83)
      ring(0.007, 0.2, 1370, 265, 0.47, 0.001, 0.02)
      arcs(0.028, 6, 0.012, 0.36)
      plate(0.104, 318, 0.34, 0.3)
    },
  ],
  guard: [
    0.329,
    0.44,
    ({ plate, air, ring }) => {
      plate(0, 681, 0.28, 0.83)
      plate(0.011, 383, 0.2, 0.53)
      ring(0.001, 0.105, 292, 111, 0.37)
      air(0, 0.07, 500, 6500, 0.89)
      air(0.038, 0.115, 720, 2540, 0.41, 0.006, 0.6)
    },
  ],
  bell: [
    1.17,
    0.31,
    ({ ring, air }) => {
      air(0, 0.024, 960, 8200, 0.42)
      for (const [f, a, d] of [
        [714, 0.36, 1.12],
        [721, 0.19, 1],
        [1193, 0.29, 0.69],
        [1837, 0.17, 0.49],
        [2846, 0.08, 0.24],
        [3972, 0.08, 0.18],
      ]) {
        ring(0, d, f, f, a)
      }
    },
  ],
  charge: [
    0.61,
    0.274,
    ({ ring, air, arcs }) => {
      ring(0, 0.574, 53, 338, 0.59, 0.474, 0.28)
      ring(0.06, 0.48, 166, 685, 0.117, 0.364, 0.24)
      air(0.02, 0.52, 330, 1860, 0.55, 0.412, 2.42)
      arcs(0.16, 14, 0.025, 0.26)
    },
  ],
  dodge: [
    0.296,
    0.27,
    ({ air, ring }) => {
      air(0, 0.255, 58, 904, 1, 0.051, 0.23)
      air(0.079, 0.166, 86, 1306, 0.82, 0.052, 0.58)
      ring(0.064, 0.201, 415, 117, 0.083, 0.026, 0.045)
      air(0.013, 0.195, 370, 6450, 0.27, 0.01, 0.31)
      air(0.069, 0.182, 450, 3000, 0.33, 0.022, 0.16)
      ring(0.019, 0.17, 178, 57, 0.088, 0.014, 0.031)
    },
  ],
  alert: [
    0.279,
    0.23,
    ({ ring, air }) => {
      for (const t of [0, 0.105]) {
        ring(t, 0.139, 904, 617, 0.52, 0.002, 0.051)
        ring(t, 0.11, 1478, 1102, 0.19, 0.002, 0.05)
        air(t, 0.045, 2100, 8800, 0.185)
      }
    },
  ],
  tap: [
    0.107,
    0.196,
    ({ air, plate }) => {
      air(0, 0.018, 1160, 8400, 0.57)
      plate(0.001, 974, 0.091, 0.47)
    },
  ],
}

export class Impact {
  constructor() {
    this.ctx = null
    this.bank = new Map()
    this.live = new Set()
    this.previous = new Map()
    this.muted = false
  }
  unlock() {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!Context) return
    if (!this.ctx || this.ctx.state === 'closed') {
      try {
        const ctx = (this.ctx = new Context({ latencyHint: 'interactive' }))
        this.live.clear()
        this.previous.clear()
        this.bank.clear()
        this.sum = ctx.createGain()
        // Reserve 12 dB of input headroom when overlapping impacts.
        this.sum.gain.value = 0.25
        const saturator = ctx.createWaveShaper()
        const curve = new Float32Array(4097)
        for (let i = 0; i < curve.length; i++) curve[i] = 0.865 * Math.tanh((i / 2048 - 1) * 7.52)
        saturator.curve = curve
        this.master = ctx.createGain()
        this.master.gain.value = this.muted ? 0 : 1
        this.sum.connect(saturator)
        saturator.connect(this.master)
        this.master.connect(ctx.destination)
      } catch {
        this.ctx = null
        return
      }
    }
    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      this.ctx.resume().catch(() => {})
    }
  }
  mute(muted) {
    this.muted = !!muted
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const volume = this.master.gain
    volume.cancelScheduledValues(t)
    volume.setValueAtTime(volume.value, t)
    volume.linearRampToValueAtTime(this.muted ? 0 : 1, t + 0.004)
    if (this.muted) {
      for (const { source } of this.live) source.stop(t + 0.005)
      this.previous.clear()
    }
  }
  play(name, power = 1, pan = 0) {
    const ctx = this.ctx
    if (!ctx || this.muted || ctx.state === 'closed' || !Object.prototype.hasOwnProperty.call(cues, name))
      return
    power = Number.isFinite(power) ? clip(power, 0.2, 1.3) : 1
    pan = Number.isFinite(pan) ? clip(pan, -1, 1) : 0
    const now = ctx.currentTime
    // Coalesce duplicate physics contacts in a single simulation tick.
    const lane = name + (pan < -0.22 ? 'l' : pan > 0.22 ? 'r' : 'c')
    const recent = this.previous.get(lane)
    if (recent !== undefined && now - recent < 0.014) return
    this.previous.set(lane, now)
    const key = name + (Math.random() < 0.5 ? 0 : 1)
    if (!this.bank.has(key)) this.bank.set(key, synthesize(ctx, name))
    const source = ctx.createBufferSource(),
      gain = ctx.createGain()
    source.buffer = this.bank.get(key)
    const rate = jitter(0.963, 1.04) * (1.082 - 0.082 * power)
    source.playbackRate.value = rate
    const start = ctx.currentTime
    if (name === 'ko' || this.live.size >= 18) {
      for (const entry of this.live) {
        entry.gain.gain.setTargetAtTime(0, start, 0.009)
        entry.source.stop(start + 0.05)
        this.live.delete(entry)
        if (name !== 'ko') break
      }
    }
    gain.gain.value = (cues[name][1] * Math.pow(power, 0.69)) / Math.sqrt(1 + 0.083 * this.live.size)
    source.connect(gain)
    const stereo = ctx.createStereoPanner?.()
    if (stereo) {
      stereo.pan.value = pan
      gain.connect(stereo)
      stereo.connect(this.sum)
    } else gain.connect(this.sum)
    const entry = { source, gain }
    this.live.add(entry)
    source.onended = () => {
      this.live.delete(entry)
      source.disconnect()
      gain.disconnect()
      stereo?.disconnect()
    }
    source.start(start)
  }
}
