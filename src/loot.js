import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { ink, haze } from './workshop.js'
import { items, cue } from './overtime.js'

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
function model(type) {
  const group = new T.Group()
  const part = (geo, color, x = 0, y = 0, z = 0, map = null) => {
    const o = new T.Mesh(geo, new T.MeshStandardMaterial({ color, map, roughness: 0.36, metalness: 0.18 }))
    group.add(o)
    o.position.set(x, y, z)
    return o
  }
  const slab = (w, h, d, ...args) => part(new RoundedBoxGeometry(w, h, d, 3, 0.055), ...args)
  const tube = (top, base, h, ...args) => part(new T.CylinderGeometry(top, base, h, 28), ...args)
  const disc = (r, d, ...args) => {
    const face = tube(r, r, d, ...args)
    face.rotation.x = Math.PI / 2
    return face
  }
  const gold = 0xffac0a,
    red = 0xf1203e,
    dark = 0x37132b
  if (type === 'C') {
    tube(0.37, 0.265, 0.85, 0xfff3c8)
    tube(0.36, 0.301, 0.46, 0x00b48f)
    tube(0.415, 0.43, 0.1, dark, 0, 0.43)
    tube(0.365, 0.4, 0.1, 0x924835, 0, 0.52)
    disc(0.176, 0.03, 0xfff6cd, 0, 0, 0.35)
    slab(0.066, 0.24, 0.03, 0xec1346, 0, 0, 0.38)
    slab(0.24, 0.066, 0.03, 0xec1346, 0, 0, 0.38)
  } else if (type === 'A') {
    disc(0.43, 0.28, red)
    disc(0.36, 0.04, 0xffd99d, 0, 0, 0.16)
    for (const side of [-1, 1]) {
      slab(0.09, 0.52, 0.046, red, 0, 0, 0.204).rotation.z = side * 0.78
      slab(0.11, 0.22, 0.14, dark, 0.23 * side, -0.39).rotation.z = side * 0.5
      tube(0.135, 0.21, 0.16, gold, 0.34 * side, 0.38).rotation.z = -side * 0.72
    }
  } else {
    const pass = type === 'G'
    const map = ink(256, 320, (g) => {
      g.fillStyle = pass ? '#ffd531' : '#fff8d9'
      g.fillRect(0, 0, 256, 320)
      g.fillStyle = pass ? '#a45405' : '#ed2530'
      g.fillRect(0, 0, 256, 93)
      g.textAlign = 'center'
      g.font = '1000 57px sans-serif'
      g.fillStyle = '#fffbe4'
      g.fillText(pass ? '双 薪' : '加班单', 128, 69)
      if (pass) {
        g.font = '900 165px Arial'
        g.fillStyle = '#ad5102'
        g.fillText('¥', 128, 263)
      } else {
        g.fillStyle = '#b0977a'
        for (let i = 0; i < 5; i++) g.fillRect(24, 120 + i * 36, i % 2 ? 130 : 208, 11)
        g.translate(145, 214)
        g.rotate(-0.32)
        g.fillStyle = g.strokeStyle = '#ef1824'
        g.lineWidth = 11
        g.strokeRect(-84, -42, 168, 84)
        g.fillText('急件', 0, 21)
      }
    })
    slab(0.8, 1, 0.1, pass ? gold : 0xb44338)
    part(new T.PlaneGeometry(0.755, 0.955), 0xffffff, 0, 0, 0.054, map)
    slab(0.31, 0.105, 0.15, pass ? 0xfff1ab : 0x556782, 0, 0.49)
  }
  return group
}

export class Loot {
  constructor() {
    this.scene = new T.Scene()
    this.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000)
    this.camera.position.z = 800
    const sun = new T.DirectionalLight(0xfff1c5, 2.6)
    sun.position.set(-3, 5, 5)
    this.scene.add(sun, new T.HemisphereLight(0xfffaff, 0xffc1b3, 2.1))
    this.pool = new Map()
    this.active = new Map()
  }
  clear() {
    for (const { mesh, label, glow } of this.active.values()) {
      mesh.removeFromParent()
      glow.removeFromParent()
      label.remove()
    }
    this.active.clear()
  }
  add(o) {
    // Reserve each active prop through its outbound animation, even across waves.
    const slot = o.type + o.side
    const reserved = new Set(this.active.values())
    let key = slot
    for (let i = 1; reserved.has(this.pool.get(key)); i++) key = slot + '-' + i
    if (!this.pool.has(key)) {
      const mesh = model(o.type)
      const glow = new T.Sprite(
        new T.SpriteMaterial({
          color: items[o.type][3],
          map: haze,
          depthWrite: false,
          blending: T.AdditiveBlending,
        }),
      )
      const label = document.createElement('b')
      label.className = 'loot'
      label.dataset.type = o.type
      label.style.color = items[o.type][3]
      label.innerHTML = '<span></span><small></small><i aria-hidden="true"></i>'
      this.pool.set(key, { mesh, glow, label })
    }
    const entry = this.pool.get(key)
    entry.label.classList.toggle('demo', o.demo)
    this.active.set(o, entry)
    this.scene.add(entry.mesh, entry.glow)
    document.querySelector('#game').append(entry.label)
  }
  pick(x, y) {
    for (const [o, { mesh, label }] of this.active) {
      if (o.gone) continue
      const box = label.getBoundingClientRect()
      if (
        (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) ||
        Math.hypot(x - mesh.position.x, y + mesh.position.y) < this.size * 0.82
      )
        return o
    }
  }
  draw(renderer, m) {
    if (m.over || (!m.extra.lanes.length && !this.active.size)) {
      if (this.active.size) this.clear()
      return
    }
    const w = innerWidth,
      h = innerHeight,
      size = (this.size = Math.max(49, Math.min(95, w * 0.17, h * 0.14)))
    Object.assign(this.camera, { right: w, bottom: -h, top: 0, left: 0 })
    this.camera.updateProjectionMatrix()
    for (const [o, { mesh, glow, label }] of this.active) {
      if (o.gone && !reduce) {
        o.sent ??= m.time
        const u = (m.time - o.sent) / 0.38
        if (u < 1) {
          label.remove()
          glow.removeFromParent()
          o.from ??= mesh.position.clone()
          mesh.position.copy(o.from)
          mesh.position.x += o.side * w * 0.45 * u
          mesh.position.y += h * (1.25 * u - 0.54 * u * u)
          mesh.rotation.z += o.side * 0.26
          mesh.rotation.x = u * 5
          mesh.scale.setScalar(size * (1 - u))
          continue
        }
      }
      if (!m.extra.lanes.includes(o)) {
        this.active.delete(o)
        mesh.removeFromParent()
        glow.removeFromParent()
        label.remove()
      }
    }
    for (const o of m.extra.lanes) {
      if (o.gone) continue
      if (!this.active.has(o)) this.add(o)
      const { mesh, label, glow } = this.active.get(o)
      const [gesture, result] = cue(o.type, m)
      if (label.children[0].textContent !== gesture) label.children[0].textContent = gesture
      if (label.children[1].textContent !== result) label.children[1].textContent = result
      label.style.setProperty('--reach', size * 0.54 + 'px')
      label.style.setProperty('--travel', -o.side * size * 0.85 + 'px')
      const t = (m.time - o.start) / m.extra.duration
      const arc = reduce ? 1 : Math.min(1, (m.time - o.start) * 2.7)
      const x = w * 0.5 + o.side * Math.min(w * 0.37, h * 0.49) * (0.67 + 0.33 * arc)
      const y =
        h *
        (0.58 - 0.16 * (2 * arc - arc * arc) + (reduce ? 0 : 0.052 * Math.cos(6.28 * t + o.side) + 0.09 * t))
      mesh.position.set(x, -y, 0)
      mesh.scale.setScalar(size * (0.36 + 0.64 * arc))
      mesh.rotation.set(
        -0.16,
        reduce ? 0 : 0.34 * Math.sin(11 * t),
        o.side * (0.15 + (reduce ? 0 : 0.12 * Math.sin(t * 6))),
      )
      glow.position.set(x, -y, -size)
      glow.scale.setScalar(size * 2.5)
      label.style.transform =
        'translate(' + Math.round(x) + 'px,' + Math.round(y + size * 0.5) + 'px) translateX(-50%)'
    }
    renderer.autoClear = false
    renderer.clearDepth()
    renderer.render(this.scene, this.camera)
    renderer.autoClear = true
  }
}
