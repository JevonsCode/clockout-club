import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const PI = Math.PI,
  sides = [-1, 1],
  sin = Math.sin,
  cos = Math.cos
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}
const palettes = [
  // shell, accent, cheeks, phosphor, leather, glove facing
  ['#f8d79a', '#f24417', '#c6803c', '#5bfff1', '#d52917', '#ff4323'],
  ['#eef5fd', '#16949d', '#58adb0', '#fdd436', '#2f4f85', '#09b3b4'],
  ['#e73d28', '#ffd239', '#902916', '#ffec49', '#761419', '#d93f28'],
  ['#27afa3', '#efecb6', '#135860', '#92ff45', '#254549', '#238d7b'],
  ['#505498', '#ffc32b', '#292749', '#ff69e5', '#482563', '#9f4bbf'],
  ['#382237', '#ffb834', '#a16032', '#ff5347', '#400e29', '#9f1a36'],
  ['#5a93c8', '#ffb422', '#345480', '#ffdf54', '#be3d1f', '#fa882c'],
  ['#ef836f', '#4f2540', '#ac4460', '#ff71ad', '#7d2539', '#e93d5c'],
  ['#36b0bd', '#e6f9e3', '#166887', '#b3fcff', '#19496c', '#2db9c1'],
  ['#fea93e', '#e15138', '#843024', '#ff7c52', '#671b2e', '#cc2930'],
  ['#dbb626', '#272d43', '#736037', '#6cffe1', '#495056', '#d89f2c'],
  ['#213d55', '#e8b75d', '#6d8898', '#00ffec', '#1e3645', '#235f7f'],
  ['#553790', '#67fbd6', '#362158', '#81fff7', '#442c7a', '#7d5ac4'],
  ['#a5bfd1', '#f04e27', '#47657b', '#ff9062', '#a63722', '#fa3b2c'],
  ['#bc4341', '#ffc048', '#6c152c', '#ff794e', '#66182b', '#b41f36'],
  ['#ca3927', '#edd098', '#56252c', '#fff3a7', '#631827', '#bf341a'],
  ['#383b49', '#d9834f', '#73707b', '#f97739', '#282632', '#a64426'],
  ['#e4a741', '#eeefbd', '#965026', '#ff4036', '#2c1a22', '#642334'],
]
function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d')
}
function texture(g) {
  const t = new T.CanvasTexture(g.canvas)
  t.colorSpace = T.SRGBColorSpace
  return t
}
// A seamless, mostly neutral paint mask. Abraded edges and catches in the enamel.
function enamel(r) {
  const c = canvas(384, 384)
  c.fillStyle = '#fbfafa'
  c.fillRect(0, 0, 384, 384)
  for (let i = 0; i < 4600; i++) {
    c.fillStyle = i % 2 ? '#51322017' : '#fffefd77'
    c.fillRect(r() * 384, r() * 384, 0.3 + r() * 1.75, 0.4 + r() * 1.6)
  }
  for (let i = 0; i < 190; i++) {
    c.save()
    c.translate(r() * 384, r() * 384)
    c.rotate(-0.3 + r() * 0.72)
    c.fillStyle = '#5c422c30'
    c.fillRect(0, 0, 1 + r() ** 3 * 21, 0.25 + r() * 0.8)
    c.restore()
  }
  for (let j = 0; j < 4; j++) {
    c.translate(384, 0)
    c.rotate(PI / 2)
    const g = c.createLinearGradient(0, 0, 0, 32)
    g.addColorStop(0, '#602b2044')
    g.addColorStop(1, '#85675400')
    c.fillStyle = g
    c.fillRect(0, 0, 384, 32)
    for (let i = 0; i < 76; i++) {
      const w = r() ** 4 * 11 + 0.45,
        x = r() * 384,
        y = r() ** 3 * 14
      c.fillStyle = '#40343284'
      c.fillRect(x, y, w, 0.7 + r() * 2.1)
      c.fillStyle = '#ffffffca'
      c.fillRect(x, y + 2.2, w, 0.75)
    }
  }
  return texture(c)
}
// UVs are continuous over the curved faceplate, including the rounded corners.
function phosphorGlass() {
  const positions = [],
    uv = [],
    index = []
  const nx = 48,
    ny = 32,
    w = 0.867,
    h = 0.525,
    r = 0.145
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const y = ((2 * j) / ny - 1) * h,
        v = Math.max(0, Math.abs(y) - h + r)
      const x = ((2 * i) / nx - 1) * (w - r + Math.sqrt(Math.max(0, r * r - v * v)))
      const bulge = 1 - (x / w) ** 2 * 0.57 - (y / h) ** 2 * 0.43
      positions.push(x, y, 0.623 + bulge * 0.054)
      uv.push(0.5 + x / (2 * w), 0.5 + y / (2 * h))
      if (j === 0 || i === 0) continue
      const a = (nx + 1) * j + i
      index.push(a - nx - 2, a - nx - 1, a - 1, a - nx - 1, a, a - 1)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
class Display {
  constructor(id, color, r) {
    this.c = canvas(480, 300)
    this.dots = canvas(80, 50)
    this.map = texture(this.c)
    this.map.generateMipmaps = false
    this.map.minFilter = T.LinearFilter
    this.id = id
    this.tint = color
    this.r = r
    this.breaks = []
    this.last = -1
    this.refresh = true
  }
  crack(x, y, power, hp) {
    this.dx = clamp(x, -0.86, 0.86) / 0.86
    this.dy = clamp(y, -0.52, 0.52) / 0.52
    if (hp > 0.91 && power < 0.7) return
    const r = this.r
    const cx = 240 + this.dx * 233,
      cy = 150 - this.dy * 146
    const count = this.breaks.length
    if (count >= 9) this.breaks.shift()
    const lines = []
    for (let i = 0; i < 5; i++) {
      const theta = i * PI * 0.4 + r() * 0.8
      const radius = (16 + r() * 46) * (1 - hp * 0.57 + power * 0.93)
      let xx = cx,
        yy = cy
      for (let j = 0; j < 4; j++) {
        const angle = theta + r() * 1.27 - 0.63
        const tx = xx + (cos(angle) * radius) / 4,
          ty = yy + (sin(angle) * radius) / 4
        lines.push([xx, yy, tx, ty, j === 0 ? 2.12 : 1.03])
        if (j === 1)
          lines.push([
            tx,
            ty,
            tx + cos(angle + 0.78) * radius * 0.33,
            ty + sin(angle + 0.78) * radius * 0.33,
            0.49,
          ])
        xx = tx
        yy = ty
      }
    }
    this.breaks.push({ cx, cy, lines, radius: 3 + power * 5 + (1 - hp) * 6 })
  }
  render(t, hurt, angry, guard, dead, hp, punch) {
    const c = this.c,
      p = this.dots,
      id = this.id
    const clock = Math.floor(t * (hurt > 0.2 || dead ? 28 : 13))
    if (clock === this.last && !this.refresh && this.dead === dead) return
    this.last = clock
    this.refresh = false
    this.dead = dead
    const glitch = hurt > 0.28 || (hp < 0.18 && sin(t * 18) > 0.7),
      pain = hurt > 0.1
    const danger = angry > 0.48 || punch > 0.49
    const color = dead ? '#ff4135' : pain ? '#fff8db' : danger ? '#ff5430' : hp < 0.26 ? '#ffab32' : this.tint
    const blink = (t + 0.573 + id * 0.37) % 3.63 < 0.114
    p.clearRect(0, 0, 80, 50)
    const rect = (x, y, w, h, fill = color) => {
      p.fillStyle = fill
      p.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
    }
    const pixelCircle = (x, y, r, fill = color) => {
      for (let i = 0; i < 52; i++) {
        const a = (i * PI) / 26
        rect(x + cos(a) * r - 1, y + sin(a) * r - 1, 2, 2, fill)
      }
    }
    const yShift = Math.round(sin(t * 2.6 + id) * 1.1)
    const gaze = dead || pain ? 0 : Math.round(sin(t * 1.48 + id) * 1.9)
    for (const s of sides) {
      const X = 40 + s * 17 + gaze,
        Y = 19 + yShift
      const shut = pain && (Math.sign(this.dx) === s || hurt > 0.51)
      if (dead) {
        for (let i = -7; i < 8; i++) {
          rect(X + i - 1, Y + i - 1, 3, 3)
          rect(X + i - 1, Y - i - 1, 3, 3)
        }
      } else if (shut) {
        for (let i = -6; i <= 6; i++) rect(X - 5 * s + Math.abs(i) * 1.5 * s - 1, Y + i - 1, 4, 3)
      } else if (blink && !danger) rect(X - 9, Y, 18, 2)
      else if (id === 1) {
        // Print-head scanner and gliding carriage.
        rect(X - 11, Y - 4, 22, 8)
        rect(X - 13, Y - 2, 26, 4)
        rect(X - 10, Y - 2, 20, 4, '#031c20')
        rect(X - 2 + Math.sin(t * 3) * 7, Y - 3, 4, 6)
        if (s === 1) rect(34, Y - 1, 12, 2)
        if (danger) rect(X - 8, Y - 8, 16, 2)
      } else if (id === 2 && !danger) {
        pixelCircle(X, Y, 8)
        for (let i = 0; i < 5; i++) {
          rect(X - 1, Y - i - 1, 2, 2)
          rect(X + i * s, Y + Math.round(i * 0.57), 2, 2)
        }
        rect(X - 2, Y - 2, 4, 4)
        rect(X - 9, Y - 10, 18, 2)
      } else if (id === 3 && !danger) {
        pixelCircle(X, Y, 7)
        rect(X - 3 + s * Math.cos(t * 3), Y - 4, 6, 8)
        rect(X - 1, Y - 3, 2, 2, '#17351c')
        rect(X - 6, Y - 10, 11, 2)
      } else {
        const wide = danger ? 11 : 9
        const tilt = (danger ? 0.48 : 0.33) + 0.14 * guard
        for (let i = -wide; i <= wide; i++) {
          const top = Y - 4 - Math.round(i * s * tilt)
          rect(X + i, top, 1, danger ? 4 : 3)
          const floor = Y + 5 + (id === 2 || id === 4 ? 1 : 0)
          if (i >= -wide + 2 && i < wide - 1 && top + 4 < floor) rect(X + i, top + 4, 1, floor - top - 4)
        }
        rect(X - 2 - s * 2, Y - 0.7, 3, 5, '#001621')
        if (id === 3 || id === 5) rect(X - 1 - s * 2, Y + 1, 1, 2, '#fff3db')
        if (danger) rect(X + 11 * s - 1, Y - 12, 2, 5)
        if (id === 5 && s === 1) {
          pixelCircle(X, Y, 11, '#ffdb6e')
          for (let j = 0; j < 4; j++) rect(X + 11 + j, Y + 4 * j, 2, 2, '#ffdb6e')
        }
      }
    }
    // The jaw is a short raster trace, not a text glyph.
    const m = 34 + yShift
    if (dead) {
      for (let i = -13; i <= 13; i++) rect(i + 40, m + Math.round((i + 13) % 6 > 2 ? 1 : -1), 1, 2)
    } else if (pain || danger) {
      for (let i = -14; i <= 14; i++) {
        const v = Math.floor((i / 14) ** 2 * 4)
        rect(i + 40, m - 3 + v, 1, 8 - v)
      }
      for (let i = -11; i <= 11; i += 4) rect(40 + i, m - 1, 1, 6, '#23161e')
      rect(27, m + 1, 27, 1, '#2a171e')
    } else if (id === 4) {
      for (let i = -15; i <= 15; i++) {
        const tooth = (i + 15) % 6
        const h = 4 - Math.abs(tooth - 3)
        rect(40 + i, m - 3, h > 0 ? 1 : 0, h)
        rect(40 + i, m + 6 - h, 1, h)
      }
      for (const s of sides) rect(40 + s * 16, m - 3, 2, 9)
    } else if (hp < 0.26) {
      for (let i = -11; i <= 11; i++) rect(40 + i, m + Math.round((i / 11) ** 2 * 4), 1, 2)
    } else {
      for (let i = -15; i <= 15; i++) {
        const y = m + 2 - Math.round((i / 15) ** 2 * 5 + i * 0.156)
        rect(40 + i, y, 1, id === 1 || id === 3 ? 2 : Math.max(2, 6 - Math.floor(Math.abs(i) * 0.31)))
        if (id !== 1 && id !== 3 && i % 4 === 0) rect(40 + i, y + 2, 1, 3, '#113943')
      }
      rect(53, m - 8, 5, 2)
    }
    c.fillStyle = '#03111a'
    c.fillRect(0, 0, 480, 300)
    const halo = c.createRadialGradient(236, 143, 12, 250, 152, 260)
    halo.addColorStop(0, color + '30')
    halo.addColorStop(0.68, color + '0f')
    halo.addColorStop(1, '#060210')
    c.fillStyle = halo
    c.fillRect(0, 0, 480, 300)
    c.save()
    c.imageSmoothingEnabled = false
    c.shadowColor = color
    c.shadowBlur = 15
    c.drawImage(p.canvas, 0, 0, 480, 300)
    c.shadowBlur = 0
    if (glitch && !dead) {
      for (let i = 0; i < 5; i++) {
        const y = Math.floor(this.r() * 47)
        c.fillStyle = '#101225'
        c.fillRect(0, y * 6, 480, 9)
        c.drawImage(p.canvas, 0, y, 80, 1, Math.floor(this.r() * 63) - 32, y * 6, 480, 8)
      }
    }
    c.restore()
    c.fillStyle = '#02101b42'
    for (let j = 0; j < 300; j += 3) c.fillRect(0, j, 480, 1)
    c.fillStyle = '#061a291a'
    for (let j = 0; j < 480; j += 6) c.fillRect(j, 0, 1, 300)
    // Soft reflections of overhead strips and condensation along the edges.
    const reflection = c.createLinearGradient(0, 0, 8, 134)
    reflection.addColorStop(0, '#a9eaff51')
    reflection.addColorStop(1, '#747faa00')
    c.fillStyle = reflection
    c.beginPath()
    c.moveTo(0, 0)
    c.lineTo(334, 0)
    c.quadraticCurveTo(91, 61, 32, 203)
    c.lineTo(0, 187)
    c.fill()
    c.strokeStyle = '#dffbff6a'
    c.lineWidth = 3.25
    c.beginPath()
    c.moveTo(24, 75)
    c.quadraticCurveTo(12, 20, 69, 19)
    c.lineTo(101, 18)
    c.stroke()
    c.lineWidth = 1.35
    c.beginPath()
    c.moveTo(447, 233)
    c.quadraticCurveTo(459, 269, 419, 274)
    c.lineTo(371, 276)
    c.stroke()
    // Broken phosphor leaks under the chipped glass, dark on the inside with a bright chipped lip.
    for (const { cx, cy, lines, radius: r } of this.breaks) {
      const shadow = c.createRadialGradient(cx, cy, 0, cx, cy, r * 2.4)
      shadow.addColorStop(0, '#010412f9')
      shadow.addColorStop(0.48, '#020912aa')
      shadow.addColorStop(1, '#02112400')
      c.fillStyle = shadow
      c.fillRect(cx - r * 2.4, cy - r * 2.4, 4.8 * r, 4.8 * r)
      c.beginPath()
      for (let j = 0; j <= 10; j++) {
        const R = r * (0.72 + 0.21 * sin(j * 19.7 + cx)),
          a = j * 0.62832
        c.lineTo(cx + R * cos(a), cy + R * sin(a) * 0.76)
      }
      c.fillStyle = '#01010b'
      c.fill()
      c.lineWidth = 1.2
      c.strokeStyle = '#75d0e7ac'
      c.stroke()
      if (hp < 0.5) {
        c.fillStyle = '#d3174955'
        c.fillRect(0, cy, 480, 1)
        c.fillStyle = '#45edff77'
        c.fillRect(cx, cy + 2, 480 - cx, 1.2)
      }
      for (const [a, b, x, y, w] of lines) {
        c.strokeStyle = '#010a1bd8'
        c.lineWidth = w + 1.25
        c.beginPath()
        c.moveTo(a, b + 1)
        c.lineTo(x, y + 1)
        c.stroke()
        c.strokeStyle = '#d5f3ffaf'
        c.lineWidth = w
        c.beginPath()
        c.moveTo(a, b)
        c.lineTo(x, y)
        c.stroke()
      }
    }
    if (dead || hp < 0.15) {
      c.fillStyle = '#1d000c44'
      c.fillRect(0, 0, 480, 300)
      c.fillStyle = '#fff1bf88'
      c.fillRect(0, (t * 281) % 300, 480, 3)
    }
    this.map.needsUpdate = true
  }
}

const black = '#111620',
  steel = '#94a6ae',
  iron = '#485064',
  tire = '#202333',
  gold = '#e8ad54',
  ivory = '#f8e8c9'
const P = (x, y, z) => new T.Vector3(x, y, z)
const vertical = P(0, 1, 0)
function group(root, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  root.add(g)
  g.position.set(x, y, z)
  return g
}
// Each immobile assembly is baked into one draw per surface finish. Ejected
// parts remain separate so a parent scene can take ownership via scene.attach.
class Fabricator {
  constructor(wear) {
    this.wear = wear
    this.cache = new Map()
  }
  paint(col, type = 'paint') {
    if (col.isMaterial) return col
    let m = this.cache.get(col + type)
    if (!m) {
      m =
        type === 'light'
          ? new T.MeshBasicMaterial({ color: col, toneMapped: false })
          : new T.MeshStandardMaterial({
              color: col,
              map: type === 'paint' || type === 'hide' ? this.wear : null,
              metalness: type === 'steel' ? 0.61 : type === 'paint' ? 0.28 : 0.07,
              roughness: type === 'steel' ? 0.35 : type === 'paint' ? 0.4 : type === 'hide' ? 0.48 : 0.69,
            })
      m.name = type
      this.cache.set(col + type, m)
    }
    return m
  }
  part(g, geo, x, y, z, c, type) {
    const m = new T.Mesh(geo, this.paint(c, type))
    g.add(m)
    m.position.set(x, y, z)
    return m
  }
  box(g, x, y, z, w, h, d, c, r = 0, type = 'paint', steps = 1) {
    const geo = r ? new RoundedBoxGeometry(w, h, d, steps, r) : new T.BoxGeometry(w, h, d)
    return this.part(g, geo, x, y, z, c, type)
  }
  barrel(g, x, y, z, r, h, c, axis = 'z', type = 'steel', sides = 16, foot = r) {
    const o = this.part(g, new T.CylinderGeometry(r, foot, h, sides), x, y, z, c, type)
    if (axis === 'z') o.rotation.x = PI / 2
    if (axis === 'x') o.rotation.z = PI / 2
    return o
  }
  bead(g, x, y, z, rx, ry, rz, c, type = 'paint') {
    const o = this.part(g, new T.SphereGeometry(1, 16, 10), x, y, z, c, type)
    o.scale.set(rx, ry, rz)
    return o
  }
  ring(g, x, y, z, r, t, c, axis = 'z', type = 'steel') {
    const o = this.part(g, new T.TorusGeometry(r, t, 6, 28), x, y, z, c, type)
    if (axis === 'y') o.rotation.x = PI / 2
    if (axis === 'x') o.rotation.y = PI / 2
    return o
  }
  cable(g, points, thickness, col, type = 'rubber', samples = 18) {
    const path = new T.CatmullRomCurve3(points.map((p) => P(...p)))
    return this.part(g, new T.TubeGeometry(path, samples, thickness, 6, false), 0, 0, 0, col, type)
  }
  screw(g, x, y, z, r = 0.033) {
    this.barrel(g, x, y, z, r, 0.03, steel, 'z', 'steel', 8)
    this.box(g, x, y, z + 0.015, r * 1.32, r * 0.34, 0.005, black, 0, 'rubber').rotation.z = (x + y) * 8
  }
  bake(g) {
    const finishes = new Map()
    for (const m of [...g.children]) {
      if (m.isGroup) {
        this.bake(m)
        continue
      }
      if (!m.isMesh) continue
      if (m.keep) {
        this.bake(m)
        continue
      }
      const mat = m.material,
        key = mat.name
      if (!finishes.has(key)) finishes.set(key, { mat, items: [] })
      const it = finishes.get(key)
      m.updateMatrix()
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry
      if (geo !== m.geometry) m.geometry.dispose()
      geo.applyMatrix4(m.matrix)
      const n = geo.attributes.position.count,
        a = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) mat.color.toArray(a, i * 3)
      geo.setAttribute('color', new T.BufferAttribute(a, 3))
      it.items.push(geo)
      g.remove(m)
    }
    for (const { mat, items } of finishes.values()) {
      const geo = mergeGeometries(items)
      const mix = mat.clone()
      mix.color.set(0xffffff)
      mix.vertexColors = true
      const part = new T.Mesh(geo, mix)
      part.castShadow = part.receiveShadow = mat.name !== 'light'
      g.add(part)
      items.forEach((a) => a.dispose())
    }
  }
}
export class Rival {
  constructor(index = 0) {
    this.root = new T.Group()
    this.index = index
    this.id = index % 6
    this.rank = Math.floor(index / 6)
    const [shell, accent, trim, neon, glove, facing] = (this.palette = palettes[index % 18])
    this.random = random(3751 + index * 103)
    this.wear = enamel(this.random)
    this.wear.shared = true // Owned by this rival, including its ejected pieces until the round ends.
    this.armor = [[], [], []]
    this.boss = this.id === 5
    this.screen = new Display(this.id, neon, this.random)
    this.parts = []
    this.wound = 0
    this.kickX = this.kickY = this.jolt = this.chatter = 0
    this.lastHP = 1
    this.body = group(this.root)
    this.head = group(this.body)
    this.tail = group(this.body)
    const f = new Fabricator(this.wear)
    const g = this.head
    // Broad wrap-around case, recessed front fascia, rubber screen gasket.
    f.box(g, 0, 0, -0.086, 2.025, 1.415, 1.06, trim, 0.22, 'paint', 3)
    f.box(g, 0, 0, 0.019, 2.109, 1.505, 0.893, black, 0.19, 'rubber', 3)
    f.box(g, 0, 0, 0.148, 2.139, 1.539, 0.815, shell, 0.204, 'paint', 3)
    f.box(g, 0, 0.002, 0.497, 1.971, 1.317, 0.172, this.id === 5 ? gold : trim, 0.145, 'paint', 2)
    f.box(g, 0, 0.007, 0.539, 1.887, 1.25, 0.141, black, 0.112, 'rubber', 2)
    f.box(g, 0, 0.007, 0.578, 1.795, 1.133, 0.091, iron, 0.075, 'steel', 2)
    const panel = new T.Mesh(
      phosphorGlass(),
      new T.MeshBasicMaterial({ map: this.screen.map, toneMapped: false }),
    )
    panel.keep = true
    panel.position.y = 0.007
    this.glass = panel.geometry
    g.add(panel)
    for (const s of sides) {
      f.box(g, s * 1.019, -0.01, -0.14, 0.16, 0.889, 0.597, black, 0.077, 'rubber')
      f.barrel(g, s * 1.126, 0.015, -0.093, 0.311, 0.116, iron, 'x')
      f.barrel(g, s * 1.185, 0.015, -0.093, 0.231, 0.042, trim, 'x', 'paint')
      f.barrel(g, s * 1.217, 0.015, -0.093, 0.127, 0.042, accent, 'x', 'paint', 8)
      for (let i = 0; i < 5; i++)
        f.box(g, s * 1.062, 0.244 - i * 0.118, 0.216, 0.033, 0.052, 0.198, tire, 0.013, 'rubber')
      for (let q of sides) {
        f.screw(g, s * 0.934, q * 0.597, 0.542, 0.04)
        f.box(g, s * 0.801, q * 0.664, 0.523, 0.114, 0.015, 0.031, accent, 0.007)
      }
      // Ceramic corner guards detach from the edges first.
      const cheek = this.detach(f, g, s * 0.99, -0.135, 0.455, 0.118, 0.481, 0.17, trim, 0.034)
      for (let j = -1; j <= 1; j++)
        f.box(cheek, 0, j * 0.103, 0.086, 0.088, 0.033, 0.017, black, 0.005, 'rubber')
      f.box(cheek, 0, 0.179, 0.086, 0.071, 0.023, 0.013, accent, 0, 'light')
    }
    for (let i = 0; i < 12; i++)
      f.box(g, -0.792 + i * 0.056, -0.685, 0.52, 0.027, 0.072, 0.047, black, 0.009, 'rubber')
    f.box(g, 0.491, -0.68, 0.523, 0.579, 0.089, 0.043, tire, 0.019, 'rubber')
    for (let i = 0; i < 6; i++)
      f.box(
        g,
        0.292 + 0.08 * i,
        -0.68,
        0.548,
        0.053,
        0.041,
        0.015,
        i < 4 ? neon : i === 4 ? gold : accent,
        0.006,
        'light',
      )
    f.box(g, 0, 0.684, 0.519, 0.606, 0.084, 0.068, black, 0.017, 'rubber')
    f.barrel(g, 0, 0.684, 0.559, 0.037, 0.041, neon, 'z', 'light')
    for (let j = 0; j < 3; j++)
      f.box(g, -0.554 + j * 0.081, 0.692, 0.509, 0.048, 0.103, 0.062, accent).rotation.z = -0.31
    if (this.rank) {
      for (let s of sides)
        for (let i = 0; i < this.rank; i++) {
          const plate = this.detach(
            f,
            g,
            s * (0.66 - i * 0.19),
            0.737,
            0.366,
            0.143,
            0.107,
            0.262,
            this.rank === 2 ? gold : iron,
            0.032,
          )
          f.screw(plate, 0, 0, 0.121, 0.028)
        }
    }
    this.top = group(g, 0, 0.729, 0)
    this.signature(f)
    this.torso(f)
    if (this.boss) this.regalia(f)
    this.arms = sides.map((s) => this.arm(f, s, glove, facing))
    f.bake(this.root)
    for (let m of f.cache.values()) m.dispose()
    this.update(0, 1, { hp: 1 })
  }
  detach(f, g, x, y, z, w, h, d, col, r = 0.014) {
    const m = f.box(g, x, y, z, w, h, d, col, r)
    m.material = m.material.clone()
    m.keep = true
    m.castShadow = true
    this.parts.push(m)
    return m
  }
  signature(f) {
    const g = this.top,
      [shell, accent, trim, neon] = this.palette
    if (this.id === 0) {
      const handle = this.detach(f, g, 0, 0.265, -0.08, 0.99, 0.122, 0.16, black, 0.047)
      for (const s of sides) {
        f.box(g, s * 0.45, 0.117, -0.08, 0.108, 0.248, 0.149, steel, 0.025, 'steel')
        f.box(g, s * 0.45, 0.036, -0.08, 0.233, 0.093, 0.326, iron, 0.024, 'steel')
        for (let j = 0; j < 5; j++)
          f.box(g, s * (0.152 + j * 0.05), 0.062, 0.249, 0.027, 0.041, 0.243, tire, 0.005, 'rubber')
      }
      f.box(handle, 0, 0.017, 0, 0.698, 0.122, 0.181, tire, 0.041, 'rubber')
      const beacon = this.detach(f, g, 0.739, 0.129, -0.093, 0.195, 0.216, 0.206, accent, 0.089)
      f.barrel(g, 0.739, 0.057, -0.093, 0.149, 0.108, iron, 'y')
      f.box(beacon, 0, 0.027, 0.1, 0.087, 0.053, 0.024, '#ffee98', 0.008, 'light')
      f.barrel(g, -0.754, 0.082, -0.221, 0.102, 0.126, black, 'y')
      f.barrel(g, -0.816, 0.311, -0.221, 0.021, 0.461, steel, 'y').rotation.z = 0.31
      f.bead(g, -0.894, 0.549, -0.221, 0.068, 0.068, 0.068, accent)
    } else if (this.id === 1) {
      f.box(g, 0, 0.105, 0, 1.876, 0.229, 0.871, trim, 0.089)
      f.box(g, 0, 0.136, 0.391, 1.596, 0.082, 0.134, black, 0.035, 'rubber')
      for (let i = 0; i < 3; i++) {
        const sheet = this.detach(
          f,
          g,
          0.061 * i - 0.06,
          0.342 - i * 0.064,
          i * 0.102 - 0.056,
          1.024,
          0.615 - i * 0.124,
          0.026,
          ivory,
          0.008,
        )
        sheet.rotation.set(-0.23, 0.063 * i, 0.141 - i * 0.116)
        for (let j = 0; j < 4; j++)
          f.box(sheet, -0.09, 0.21 - i * 0.065 - j * 0.064, 0.014, 0.697 - j * 0.062, 0.018, 0.002, iron)
      }
      for (const s of sides) {
        const cartridge = this.detach(
          f,
          this.head,
          s * 1.138,
          0.129,
          0.163,
          0.183,
          0.841,
          0.496,
          s < 0 ? trim : iron,
          0.059,
        )
        for (let j = 0; j < 4; j++)
          f.box(
            cartridge,
            0,
            0.207 - 0.135 * j,
            0.252,
            0.126,
            0.08,
            0.037,
            ['#ff3f8a', '#15d5ff', '#ffe51d', black][j],
          )
      }
    } else if (this.id === 2) {
      f.cable(
        g,
        [
          [-0.531, 0.187, -0.109],
          [-0.29, 0.502, -0.179],
          [0, 0.562, -0.179],
          [0.29, 0.502, -0.179],
          [0.531, 0.187, -0.109],
        ],
        0.039,
        gold,
        'steel',
      )
      for (const s of sides) {
        const bell = this.detach(f, g, s * 0.716, 0.253, 0, 0.481, 0.297, 0.389, shell, 0.141)
        bell.rotation.z = -s * 0.399
        f.bead(bell, 0, 0.017, 0, 0.389, 0.286, 0.41, shell)
        f.barrel(bell, 0, -0.069, 0, 0.416, 0.104, accent, 'y', 'steel', 24)
        f.barrel(bell, 0, 0.316, 0, 0.093, 0.12, gold, 'y')
        f.barrel(g, s * 0.65, 0.099, 0, 0.051, 0.273, steel, 'y')
      }
      this.hammer = group(g, 0, 0.019, 0.159)
      f.barrel(this.hammer, 0, 0.17, 0, 0.027, 0.342, steel, 'y')
      f.barrel(this.hammer, 0, 0.341, 0, 0.088, 0.317, iron, 'x')
      f.barrel(g, 0, 0.036, 0.41, 0.199, 0.092, gold)
      f.barrel(g, 0, 0.036, 0.465, 0.16, 0.033, ivory)
      f.box(g, 0.023, 0.083, 0.49, 0.02, 0.118, 0.012, tire).rotation.z = -0.53
      f.box(g, -0.036, 0.036, 0.493, 0.109, 0.021, 0.012, black)
      f.barrel(g, 0, 0.036, 0.505, 0.018, 0.01, shell)
    } else if (this.id === 3) {
      for (let s of sides) f.box(g, s * 0.67, 0.058, 0, 0.297, 0.19, 0.445, trim, 0.059)
      const receiver = this.detach(f, g, 0, 0.369, -0.011, 1.997, 0.246, 0.359, black, 0.101)
      for (const s of sides) {
        f.box(receiver, s * 1.022, -0.102, 0, 0.528, 0.424, 0.613, trim, 0.16)
        f.barrel(receiver, s * 1.026, -0.296, 0, 0.304, 0.12, black, 'y')
        f.barrel(receiver, s * 1.026, -0.351, 0, 0.254, 0.076, accent, 'y')
      }
      const pts = []
      for (let i = 0; i <= 128; i++) {
        const u = i / 128
        pts.push([
          -1.29 - 0.093 * cos(PI * 26 * u) - 0.109 * sin(u * PI),
          0.222 - u * 1.689,
          0.052 + 0.097 * sin(PI * 26 * u),
        ])
      }
      f.cable(g, pts, 0.029, black, 'rubber', 184)
    } else if (this.id === 4) {
      f.box(g, 0, 0.064, 0, 1.826, 0.126, 0.588, black, 0.037)
      for (let j = 0; j < 10; j++) {
        const h = 0.326 + 0.165 * sin(j * 1.6) + (0.084 * j) / 10
        const tooth = this.detach(
          f,
          g,
          (j - 4.5) * 0.171,
          0.074 + h * 0.5,
          -0.044,
          0.144,
          h,
          0.352,
          j % 2 ? steel : accent,
          0.022,
        )
        tooth.rotation.z = (4.5 - j) * 0.061
        f.box(tooth, 0, 0.025, 0.181, 0.056, h * 0.64, 0.011, tire)
      }
      for (const s of sides)
        for (let j = 0; j < 3; j++) {
          f.box(this.head, s * 1.15, 0.35 - j * 0.256, -0.016, 0.31, 0.184, 0.56, iron, 0.039).rotation.z =
            s * 0.351
        }
    } else {
      const crown = this.layer(f, 2, g, 0, 0.129, 0, 0.822, 0.163, 0.907, trim, 0.054)
      const royal = this.rank === 1 ? '#bddbea' : gold
      f.barrel(crown, 0, -0.015, 0, 0.727, 0.199, royal, 'y', 'steel', 28)
      f.barrel(crown, 0, -0.006, 0, 0.738, 0.105, this.rank === 1 ? '#135379' : '#921a31', 'y', 'paint', 28)
      for (let i = 0; i < 10; i++) {
        const a = (i * PI) / 5,
          x = sin(a) * 0.646,
          z = cos(a) * 0.646
        const p = this.layer(f, 2, g, x, 0.291, z, 0.302, 0.227, 0.109, royal, 0.031)
        p.rotation.y = a
        const h = i % 2 ? 0.227 : 0.329
        f.barrel(p, 0, 0.131, 0, 0.011, h, accent, 'y', 'steel', 4, 0.223).rotation.y = PI / 4
        f.bead(p, 0, 0.131 + h * 0.5, 0, 0.048, 0.048, 0.048, gold, 'steel')
        f.box(p, 0, -0.022, 0.068, 0.121, 0.121, 0.063, i % 2 ? '#3bd7bb' : neon, 0.014, 'light').rotation.z =
          0.7854
      }
    }
  }

  // A broken assembly has one mesh root. Its siblings are reparented using world
  // transforms so the caller can attach, throw and dispose of it as a single piece.
  eject(g) {
    let root
    g.traverse((o) => {
      if (!root && o.isMesh) root = o
    })
    if (!root) return
    g.parent.attach(root)
    root.attach(g)
    return root
  }
  layer(f, n, g, ...args) {
    const panel = this.detach(f, g, ...args)
    this.parts.pop()
    this.armor[n].push(panel)
    return panel
  }
  regalia(f) {
    const [, , trim, neon] = this.palette,
      r = this.rank
    const golds = ['#f2b144', '#acdcff', '#ffc34a']
    const metal = golds[r],
      inset = ['#ad1735', '#144a79', '#a31d27'][r]
    const ember = ['#ff6541', '#31eaff', '#fff597'][r]
    for (const s of sides) {
      // Distinct detachable crests: lacquered horns, ice-blue turbines, solar wings.
      const wing = this.layer(f, 0, this.head, s * 1.094, 0.256, 0.11, 0.262, 0.648, 0.6, inset, 0.093)
      const base = f.barrel(wing, 0, 0, 0.337, 0.204, 0.125, metal, 'z', 'steel', 12)
      base.rotation.z = 0.27
      f.barrel(wing, 0, 0, 0.418, 0.152, 0.047, black, 'z', 'rubber')
      f.barrel(wing, 0, 0, 0.447, 0.084, 0.024, ember, 'z', 'light', 6)
      if (r === 0) {
        f.cable(
          wing,
          [
            [0, 0.04, 0.025],
            [s * 0.296, 0.138, 0.035],
            [s * 0.39, 0.487, 0.048],
            [s * 0.293, 0.725, 0.035],
          ],
          0.108,
          metal,
          'steel',
          15,
        )
        f.barrel(wing, s * 0.234, 0.803, 0.034, 0.009, 0.342, metal, 'y', 'steel', 8, 0.134).rotation.z =
          s * 0.514
        for (let j = 0; j < 3; j++) {
          f.box(
            wing,
            s * (0.22 + j * 0.046),
            -0.14 - j * 0.093,
            0.021,
            0.352,
            0.156,
            0.31,
            j % 2 ? inset : metal,
            0.034,
          ).rotation.z = 0.47 * s
        }
      } else if (r === 1) {
        for (let j = 0; j < 4; j++) {
          const blade = f.box(
            wing,
            s * (0.126 + j * 0.067),
            0.486 - j * 0.195,
            0.053,
            0.163,
            0.718 - j * 0.021,
            0.35,
            j % 2 ? trim : metal,
            0.049,
          )
          blade.rotation.z = -s * (0.286 + j * 0.266)
          f.box(
            wing,
            s * (0.17 + j * 0.074),
            0.455 - j * 0.183,
            0.237,
            0.033,
            0.435,
            0.022,
            ember,
            0.008,
            'light',
          ).rotation.z = blade.rotation.z
        }
        f.ring(wing, 0, 0, 0.442, 0.132, 0.016, ember, 'z', 'light')
      } else {
        for (let j = 0; j < 5; j++) {
          const a = 0.381 + j * 0.199
          f.barrel(
            wing,
            s * (0.145 + 0.038 * j),
            0.537 - j * 0.202,
            0.047,
            0.021,
            0.993 - j * 0.053,
            metal,
            'y',
            'steel',
            4,
            0.138,
          ).rotation.z = -s * a
          f.box(
            wing,
            s * (0.132 + 0.033 * j),
            0.506 - j * 0.212,
            0.124,
            0.039,
            0.371,
            0.038,
            j % 2 ? inset : ember,
            0.013,
            j % 2 ? 'paint' : 'light',
          ).rotation.z = -s * a
        }
      }
      // Two-piece mandibular guard. The dark backing remains after the enamel breaks off.
      const jaw = this.layer(f, 1, this.head, s * 0.828, -0.47, 0.571, 0.267, 0.49, 0.146, metal, 0.044)
      jaw.rotation.z = -s * 0.382
      f.box(jaw, 0, 0.028, 0.082, 0.152, 0.304, 0.074, inset, 0.035)
      for (let j = 0; j < 3; j++)
        f.box(jaw, 0, 0.109 - j * 0.077, 0.123, 0.117, 0.028, 0.013, ember, 0.005, 'light')
      f.box(jaw, -s * 0.225, -0.184, 0.013, 0.556, 0.147, 0.154, metal, 0.042).rotation.z = s * 0.492
      f.barrel(jaw, -s * 0.446, -0.28, 0.017, 0.006, 0.256, metal, 'y', 'steel', 6, 0.084).rotation.z = PI
      const helm = this.layer(f, 2, this.head, s * 0.477, 0.619, 0.545, 0.914, 0.153, 0.237, metal, 0.047)
      helm.rotation.z = s * 0.133
      f.box(helm, 0, 0.014, 0.118, 0.691, 0.065, 0.026, inset, 0.016)
      for (let j = 0; j < 3; j++)
        f.box(
          helm,
          s * (0.141 + j * 0.071),
          0.012,
          0.133,
          0.034,
          0.079,
          0.018,
          ember,
          0.005,
          'light',
        ).rotation.z = -s * 0.37
      f.screw(helm, 0.387 * s, 0, 0.126)
    }
    const jewel = this.layer(f, 2, this.head, 0, 0.64, 0.675, 0.274, 0.274, 0.108, metal, 0.044)
    jewel.rotation.z = PI * 0.25
    f.box(jewel, 0, 0, 0.064, 0.193, 0.193, 0.055, inset, 0.026)
    f.box(jewel, 0, 0, 0.098, 0.133, 0.133, 0.025, neon, 0.021, 'light')
    // The three remaining armor segments are echoed by paired lights underneath the screen.
    for (let i = 0; i < 3; i++) {
      const light = this.layer(
        f,
        i,
        this.head,
        (i - 1) * 0.17,
        -0.671,
        0.594,
        0.148,
        0.064,
        0.091,
        black,
        0.012,
      )
      f.box(light, 0, 0, 0.046, 0.127, 0.038, 0.011, ember, 0.004, 'light')
    }
  }
  dent(x, y, power) {
    const { position: p, uv } = this.glass.attributes
    const radius = 0.085 + power * 0.148
    const push = 0.024 + power * 0.044
    for (let j = 0; j < p.count; j++) {
      const dx = p.getX(j) - x,
        dy = p.getY(j) - y
      const q = Math.hypot(dx, dy) / radius
      if (q >= 1) continue
      const rim = Math.sin(q * PI)
      const h = push * ((1 - q) ** 2 - 0.093 * rim)
      const z = p.getZ(j)
      p.setZ(j, clamp(z - h, Math.min(0.628, z), 0.689))
      uv.setXY(j, clamp(uv.getX(j) + dx * rim * 0.068), clamp(uv.getY(j) + dy * rim * 0.108))
    }
    this.glass.computeVertexNormals()
    p.needsUpdate = uv.needsUpdate = true
  }
  torso(f) {
    const [shell, accent, trim, neon] = this.palette,
      g = this.body,
      u = this.tail
    f.barrel(g, 0, -0.812, -0.061, 0.397, 0.291, iron, 'y')
    f.barrel(g, 0, -0.854, -0.061, 0.416, 0.068, accent, 'y', 'paint')
    f.box(g, 0, -1.246, -0.064, 1.782, 0.712, 1.018, tire, 0.181, 'rubber', 2)
    f.box(g, 0, -1.321, 0.009, 1.551, 0.628, 1.059, shell, 0.126)
    for (const s of sides) {
      f.barrel(g, s * 0.869, -1.153, -0.091, 0.328, 0.401, iron, 'x')
      f.ring(g, s * 1.019, -1.153, -0.091, 0.291, 0.055, accent, 'x')
      f.cable(
        g,
        [
          [s * 0.543, -0.761, -0.186],
          [s * 0.812, -0.923, -0.492],
          [s * 1.267, -1.12, -0.512],
          [s * 1.363, -1.459, -0.249],
        ],
        0.064,
        trim,
      )
      const shield = this.detach(f, g, s * 0.601, -1.315, 0.499, 0.313, 0.537, 0.137, trim, 0.047)
      for (let j = 0; j < 3; j++)
        f.box(shield, 0, -0.135 + j * 0.119, 0.071, 0.214, 0.048, 0.021, black).rotation.z = s * 0.23
      f.screw(shield, 0, 0.185, 0.079)
      f.box(g, s * 0.489, -1.024, 0.426, 0.639, 0.122, 0.182, shell, 0.054)
      f.box(g, s * 0.489, -1.614, 0.343, 0.521, 0.085, 0.163, accent, 0.024)
    }
    // A copper winding and heat sink become visible when the front module is knocked loose.
    f.box(g, 0, -1.332, 0.537, 0.885, 0.48, 0.034, black, 0.023, 'rubber')
    for (let j = -4; j <= 4; j++) {
      f.box(g, j * 0.086, -1.332, 0.558, 0.049, 0.302, 0.036, iron, 0.011, 'steel')
      f.box(g, j * 0.086, -1.332, 0.576, 0.023, 0.233, 0.014, neon, 0.004, 'light')
    }
    f.barrel(g, 0, -1.332, 0.585, 0.178, 0.036, gold)
    f.barrel(g, 0, -1.332, 0.604, 0.132, 0.019, tire)
    f.barrel(g, 0, -1.332, 0.62, 0.079, 0.021, '#ff7042', 'z', 'light', 6)
    const module = this.detach(f, g, 0, -1.332, 0.593, 0.902, 0.501, 0.102, iron, 0.048)
    if (this.boss) {
      this.parts.pop()
      this.armor[1].push(module)
    }
    const face = group(module, 0, 1.332, -0.593)
    f.box(face, 0, -1.332, 0.62, 0.862, 0.465, 0.083, black, 0.046, 'rubber')
    if (this.id === 0 || this.id === 1) {
      for (let i = 0; i < 18; i++)
        f.box(
          face,
          ((i % 6) - 2.5) * 0.131,
          -1.332 + (Math.floor(i / 6) - 1) * 0.129,
          0.679,
          0.108,
          0.103,
          0.087,
          i === 5 ? accent : i % 6 ? ivory : trim,
          0.017,
        )
    } else if (this.id === 4) {
      for (let j = -3; j <= 3; j++) {
        f.box(face, j * 0.111, -1.235, 0.667, 0.083, 0.219, 0.064, steel, 0.018, 'steel').rotation.z = 0.25
        f.box(face, j * 0.111, -1.429, 0.671, 0.083, 0.144, 0.064, accent, 0.018).rotation.z = -0.25
      }
    } else if (this.id === 5) {
      for (const s of sides) {
        f.box(face, s * 0.204, -1.242, 0.673, 0.376, 0.243, 0.097, ivory, 0.024).rotation.z = s * 0.48
        f.box(face, s * 0.13, -1.258, 0.714, 0.222, 0.188, 0.051, '#c92738', 0.05).rotation.z = s * 0.262
      }
      f.box(face, 0, -1.25, 0.751, 0.142, 0.144, 0.061, gold, 0.021)
      f.box(face, 0, -1.433, 0.655, 0.177, 0.201, 0.061, '#a91b31', 0.019).rotation.z = PI / 4
    } else {
      f.barrel(face, 0, -1.318, 0.669, 0.237, 0.074, accent)
      f.barrel(face, 0, -1.318, 0.72, 0.093, 0.041, trim)
      for (let i = 0; i < 10; i++)
        f.barrel(
          face,
          0.173 * cos(i * 0.628),
          -1.318 + 0.173 * sin(i * 0.628),
          0.711,
          0.037,
          0.021,
          black,
          'z',
          'rubber',
          8,
        )
    }
    f.barrel(u, 0, -1.766, -0.064, 0.519, 0.378, black, 'y')
    f.barrel(u, 0, -1.849, -0.064, 0.599, 0.092, neon, 'y', 'light')
    f.barrel(u, 0, -1.993, -0.064, 0.738, 0.237, trim, 'y', 'paint', 24, 0.591)
    f.barrel(u, 0, -2.127, -0.064, 0.592, 0.08, iron, 'y', 'steel', 24)
    f.barrel(u, 0, -2.187, -0.064, 0.506, 0.069, neon, 'y', 'light', 24)
    for (let i = 0; i < 9; i++) {
      const a = (i * PI) / 4.5
      f.box(u, 0.678 * cos(a), -1.955, 0.678 * sin(a), 0.076, 0.193, 0.144, accent, 0.018).rotation.y = -a
    }
  }
  arm(f, s, leather, front) {
    const [shell, accent, trim, neon] = this.palette
    const anchor = P(0.962 * s, -1.151, -0.047)
    const upper = group(this.body),
      lower = group(this.body),
      joint = group(this.body),
      fist = group(this.body)
    const glove = group(fist)
    // Hydraulic forearms telescope along the shoulder-elbow and elbow-wrist axes.
    for (const [k, a] of [upper, lower].entries()) {
      f.barrel(a, 0, 0, 0, 0.162, 1, steel, 'y')
      f.barrel(a, 0, -0.157, 0, 0.226, 0.662, iron, 'y')
      f.barrel(a, 0, -0.159, 0, 0.236, 0.33, k ? accent : trim, 'y', 'paint')
      for (let j = 0; j < 3; j++) f.barrel(a, 0, 0.021 + 0.068 * j, 0, 0.238, 0.036, tire, 'y', 'rubber')
      f.barrel(a, s * 0.174, 0, 0.111, 0.058, 0.899, steel, 'y')
      f.cable(
        a,
        [
          [0, -0.41, 0.15],
          [-s * 0.101, -0.246, 0.223],
          [-s * 0.144, 0.121, 0.203],
          [0, 0.46, 0.11],
        ],
        0.031,
        black,
        'rubber',
        9,
      )
    }
    f.bead(joint, 0, 0, 0, 0.262, 0.249, 0.237, iron)
    f.barrel(joint, s * 0.156, 0, 0, 0.185, 0.291, trim, 'x')
    f.barrel(joint, s * 0.297, 0, 0, 0.091, 0.065, steel, 'x', 'steel', 8)
    // Soft leather knuckle roll, independent thumb, wrapped wrist and stitch marks.
    f.box(glove, 0, 0.059, -0.015, 0.813, 0.854, 0.744, leather, 0.276, 'hide', 3)
    f.box(glove, 0, 0.15, 0.114, 0.858, 0.67, 0.646, front, 0.245, 'hide', 3)
    f.box(glove, 0, -0.156, 0.124, 0.771, 0.398, 0.518, leather, 0.157, 'hide', 2)
    f.bead(glove, -s * 0.335, -0.096, 0.225, 0.18, 0.323, 0.194, front, 'hide').rotation.z = -s * 0.436
    f.cable(
      glove,
      [
        [s * 0.398, -0.026, -0.171],
        [s * 0.419, -0.016, 0.119],
        [s * 0.339, -0.044, 0.319],
        [s * 0.143, -0.07, 0.407],
        [-s * 0.186, -0.069, 0.385],
      ],
      0.012,
      leather,
      'hide',
      11,
    )
    for (let i = 0; i < 6; i++)
      f.box(glove, s * 0.389, 0.033 + i * 0.061, 0.273, 0.021, 0.034, 0.021, ivory).rotation.z = -s * 0.24
    f.box(glove, 0, -0.406, -0.11, 0.671, 0.291, 0.651, black, 0.081, 'rubber')
    f.box(glove, 0, -0.407, -0.113, 0.685, 0.149, 0.665, trim, 0.043)
    f.box(glove, 0, -0.424, 0.229, 0.336, 0.151, 0.062, accent, 0.032)
    f.box(glove, 0, -0.424, 0.267, 0.116, 0.079, 0.016, ivory, 0.004).rotation.z = -s * 0.32
    for (let j = 0; j < this.rank; j++) {
      f.box(
        glove,
        s * 0.198,
        0.164 + 0.116 * j,
        0.437,
        0.135,
        0.037,
        0.014,
        gold,
        0.004,
        'steel',
      ).rotation.z = s * 0.468
    }
    const scuff = group(glove, s * 0.04, 0.177, 0.439)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.054,
        y = 0.042 * sin(j * 2)
      f.box(scuff, x, y, 0.005, 0.026, 0.105 + j * 0.016, 0.014, '#281720', 0.006, 'rubber').rotation.z =
        0.363
      f.box(scuff, x - 0.014, y, 0.013, 0.01, 0.079, 0.008, '#ffbf79', 0.003).rotation.z = 0.363
    }
    scuff.visible = false
    const socket = group(this.body, s * 1.026, -1.154, 0.16)
    f.barrel(socket, 0, 0, 0, 0.226, 0.19, black)
    f.ring(socket, 0, 0, 0.093, 0.192, 0.036, steel)
    f.barrel(socket, 0, 0, 0.104, 0.123, 0.033, '#f6521d', 'z', 'light')
    f.barrel(socket, 0, 0, 0.137, 0.065, 0.05, gold, 'z', 'steel', 6)
    for (let j = 0; j < 3; j++) {
      const bend = s * (0.14 + 0.084 * j),
        col = [accent, black, steel][j]
      f.cable(
        socket,
        [
          [0.08 * s, 0, 0],
          [bend, -0.052, 0.14],
          [bend, -0.196, 0.207],
          [bend + s * 0.077, -0.312 - 0.08 * j, 0.301],
        ],
        0.023,
        col,
        'rubber',
        9,
      )
      f.bead(socket, bend + s * 0.077, -0.312 - 0.08 * j, 0.302, 0.019, 0.024, 0.02, '#ffbb83', 'light')
    }
    socket.visible = false
    return {
      s,
      upper,
      lower,
      fist,
      joint,
      anchor,
      glove,
      elbow: P(0, 0, 0),
      wrist: P(0, 0, 0),
      line: P(0, 0, 0),
      hits: 0,
      recoil: 0,
      scuff,
      socket,
    }
  }
  update(dt, t, { hurt = 0, rage = 0, guard = 0, dead = false, hp = 1, swing = 0 } = {}) {
    const h = Math.max(this.wound, hurt),
      phase = t * 2.51 + this.id * 0.85
    this.wound *= Math.exp(-dt * 10.4)
    this.jolt *= Math.exp(-dt * 9.8)
    this.chatter += dt
    const recoil = this.jolt * cos(this.chatter * 28)
    this.body.position.y = 0.029 * sin(phase) + (dead ? -0.049 : 0)
    this.body.rotation.y = 0.046 * sin(phase * 0.64) + swing * 0.131
    this.head.rotation.set(
      0.022 * sin(phase) + this.kickY * recoil * 0.326 + 0.17 * guard - 0.091 * h + (dead ? 0.166 : 0),
      0.036 * sin(0.737 * phase) - this.kickX * recoil * 0.343,
      0.019 * sin(1.2 * phase) + this.kickX * recoil * 0.214 + (dead ? 0.147 : 0),
    )
    this.head.position.set(-this.kickX * h * 0.111, 0.016 * sin(phase) - guard * 0.076, -h * 0.124)
    this.top.rotation.z = 0.071 * sin(this.chatter * 54) * h
    this.tail.rotation.set(0.03 * sin(phase), t * 1.89, 0.04 * cos(phase))
    if (this.hammer) this.hammer.rotation.z = (0.088 + rage * 0.619 + h * 0.339) * sin(t * 35)
    if (this.arms.length === 1) swing = Math.abs(swing) * this.arms[0].s
    for (const arm of this.arms) {
      arm.recoil *= Math.exp(-dt * 8.1)
      const { s, upper, lower, joint, fist, anchor, elbow, wrist, line } = arm
      const a = Math.max(0, s * swing),
        b = Math.max(0, -s * swing)
      const cover = clamp(guard * (1 - a))
      const x = s * (1.234 - 0.745 * cover - 0.876 * a - 0.106 * b - 0.038 * sin(phase + s) - h * 0.04)
      const y = -0.611 + 0.071 * sin(phase * 1.46 + s) + 0.617 * cover + 0.533 * a - 0.117 * b - h * 0.126
      const z = 0.807 + 0.039 * cos(phase + s) + 0.396 * cover + 1.631 * a - 0.215 * b - h * 0.16
      fist.position.set(x + s * 0.117 * arm.recoil, y - 0.114 * arm.recoil, z - 0.342 * arm.recoil)
      fist.rotation.set(
        0.108 + 0.37 * a + 0.1 * cover,
        -s * (0.289 + 0.311 * a + 0.03 * sin(phase)),
        s * (0.114 - 0.318 * cover + 0.258 * a),
      )
      arm.glove.rotation.x = 0.032 * cos(phase * 0.82 + s) - 0.627 * arm.recoil
      wrist.set(x + s * (0.097 - 0.138 * cover), y - 0.406 + 0.177 * a, z - 0.204 - 0.158 * a)
      elbow.set(
        s * (1.371 - 0.544 * cover - 0.259 * a),
        -1.521 + 0.554 * cover + 0.779 * a + 0.061 * sin(phase + s),
        0.37 + 0.422 * cover + 0.668 * a,
      )
      joint.position.copy(elbow)
      for (let i = 0; i < 2; i++) {
        const m = i ? lower : upper,
          A = i ? elbow : anchor,
          B = i ? wrist : elbow
        m.position.addVectors(A, B).multiplyScalar(0.5)
        line.subVectors(B, A)
        m.scale.y = Math.max(0.01, line.length())
        m.quaternion.setFromUnitVectors(vertical, line.normalize())
      }
    }
    this.screen.render(t, h, rage, guard, dead, hp, Math.abs(swing))
  }
  hit(x = 0, y = 0, power = 0.5, hp = 1) {
    x = clamp(x, -1.16, 1.16)
    y = clamp(y, -1.24, 0.91)
    power = clamp(power)
    hp = clamp(hp)
    this.wound = 0.68 + 0.32 * power
    this.kickX = x
    this.kickY = y
    this.jolt = 0.65 + power * 0.7
    this.chatter = 0
    this.screen.refresh = true
    this.screen.dx = x
    this.screen.dy = y
    const out = [],
      previous = this.lastHP
    this.lastHP = hp
    const hand = this.arms.find((a) => a.s * x > 0.715 && y < -0.138)
    const chest = !hand && y < -0.584
    if (hand) {
      hand.hits += power + 0.28
      hand.recoil = 1
      hand.scuff.visible = true
      hand.scuff.rotation.z = Math.atan2(y + 0.5, x - hand.s)
      hand.scuff.scale.setScalar(Math.min(1.3, 0.62 + hand.hits * 0.4))
    } else if (!chest) {
      this.screen.crack(x, y, power, hp)
      this.dent(x, y, power)
    }
    // Every crossed threshold is processed, even if one finisher skips a phase.
    if (this.boss) {
      for (const [n, boundary] of [0.75, 0.5, 0.25].entries()) {
        if (previous > boundary && hp <= boundary) out.push(...this.armor[n].splice(0))
      }
    }
    const targetArm =
      hand || this.arms.find((a) => a.s === (x === 0 ? (this.index % 2 ? 1 : -1) : Math.sign(x)))
    const snap = hand && hand.hits >= 1.2 && hp <= (this.boss ? 0.5 : 0.84)
    if (hp <= 0 || (this.arms.length === 2 && (snap || hp <= (this.boss ? 0.25 : 0.36)))) {
      // Keep one usable arm during combat. No references to the thrown parts
      // survive in the animation list, even after a completely lethal punch.
      const count = hp <= 0 ? this.arms.length : 1
      for (let i = 0; i < count; i++) {
        const at = hp <= 0 ? 0 : this.arms.indexOf(targetArm)
        const [arm] = this.arms.splice(at, 1)
        arm.socket.visible = true
        for (const part of [arm.fist, arm.lower, arm.joint, arm.upper]) out.push(this.eject(part))
      }
    }
    // Local hits can also pull off the chest module or one of the face guards.
    const chestBlow = chest && hp < 0.9
    const clipEdge = Math.abs(x) > 0.763 && y >= -0.139 && hp < 0.96
    const pickCount =
      hp <= 0
        ? this.parts.length
        : Math.max(
            Number(chestBlow || clipEdge || (!!hand && power > 0.51)),
            [0.78, 0.55, 0.36, 0.19].filter((v) => previous > v && hp <= v).length,
          )
    if (pickCount && this.parts.length) {
      const score = (p) =>
        Math.abs(p.position.x - x) + Math.abs(p.position.y + (p.parent === this.top ? 0.729 : 0) - y)
      this.parts.sort((a, b) => score(a) - score(b))
      out.push(...this.parts.splice(0, pickCount))
    }
    return out
  }
  dispose() {
    this.root.traverse((m) => {
      if (!m.isMesh) return
      m.geometry.dispose()
      m.material.dispose()
    })
    this.wear.dispose()
    this.screen.map.dispose()
  }
}
