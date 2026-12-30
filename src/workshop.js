import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { palette, gloves } from './fight.js'
const pi = Math.PI,
  TAU = pi * 2
export function ink(w, h, fn) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  fn(el.getContext('2d'), w, h)
  const t = new T.CanvasTexture(el)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
export const mat = (color, metalness = 0.12, roughness = 0.45, more = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...more })
const lit = (color, map = null) => new T.MeshBasicMaterial({ color, map })
function mesh(root, geo, material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, material)
  m.position.set(x, y, z)
  root.add(m)
  return m
}
function box(root, m, x, y, z, w, h, d, r = 0) {
  return mesh(root, r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), m, x, y, z)
}
const panel = (root, m, x, y, z, w, h) => mesh(root, new T.PlaneGeometry(w, h), m, x, y, z)
function strap(root, m, pts, r, loop = false) {
  let curve = new T.CatmullRomCurve3(
    pts.map((v) => new T.Vector3(...v)),
    loop,
  )
  return mesh(root, new T.TubeGeometry(curve, 32, r, 6, loop), m)
}
export function cleanup(root) {
  const mats = new Set(),
    geos = new Set()
  root.traverse((o) => {
    if (o.geometry) geos.add(o.geometry)
    if (o.material) mats.add(o.material)
  })
  geos.forEach((g) => g.dispose())
  for (let m of mats) {
    if (m.map && !m.map.shared) m.map.dispose()
    m.dispose()
  }
  root.removeFromParent()
}
function batch(g) {
  let buckets = new Map()
  for (let obj of g.children)
    if (obj.isMesh && !obj.material.transparent) {
      if (!buckets.has(obj.material)) buckets.set(obj.material, [])
      buckets.get(obj.material).push(obj)
    }
  for (const [m, objs] of buckets) {
    if (objs.length < 3) continue
    let all = objs.map((o) => {
      o.updateMatrix()
      let geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry
      geo.applyMatrix4(o.matrix)
      return geo
    })
    g.add(new T.Mesh(mergeGeometries(all), m))
    for (const o of objs) {
      o.geometry.dispose()
      g.remove(o)
    }
    all.forEach((a) => a.dispose())
  }
}
export const haze = ink(128, 128, (g) => {
  let a = g.createRadialGradient(64, 64, 1, 64, 64, 64)
  for (const [t, c] of [
    [0, 1],
    [0.15, 0.56],
    [0.42, 0.18],
    [1, 0],
  ])
    a.addColorStop(t, 'rgba(255,255,255,' + c + ')')
  g.fillStyle = a
  g.fillRect(0, 0, 128, 128)
})
haze.shared = true
function glow(g, x, y, z, color, w, h, a = 0.3) {
  let m = new T.SpriteMaterial({
    map: haze,
    color,
    opacity: a,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  let s = new T.Sprite(m)
  s.scale.set(w, h, 1)
  s.position.set(x, y, z)
  g.add(s)
  return s
}
const css = (n) => '#' + n.toString(16).padStart(6, '0')
const rng = (seed) => () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
function city(act) {
  const col = palette[act],
    rand = rng(6023 + act)
  return ink(2048, 1024, (g, w, h) => {
    const sky = g.createLinearGradient(0, 60, 0, h)
    sky.addColorStop(0, css(col.back))
    sky.addColorStop(0.54, css(col.haze))
    sky.addColorStop(0.87, css(col.side))
    g.fillStyle = sky
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#fffada'
    for (let j = 0; j < 420; j++) {
      g.globalAlpha = rand() * 0.7
      g.fillRect(rand() * w, rand() * h * 0.65, rand() * 3, 1.5)
    }
    if (act !== 1) {
      g.globalAlpha = 0.95
      g.fillStyle = act ? '#ffd8fc' : '#ffddb2'
      g.shadowBlur = 85
      g.shadowColor = css(col.glow)
      g.beginPath()
      g.arc(1350, 390, act ? 144 : 82, 0, TAU)
      g.fill()
      g.shadowBlur = 0
      if (act === 2) {
        g.fillStyle = '#512780'
        for (let i = 0; i < 9; i++) {
          g.fillRect(1200, 410 + 12 * i, 300, 2 + i * 0.7)
        }
      }
    }
    for (let j = 0; j < 4; j++) {
      let x = -20
      while (x < w) {
        const bw = 42 + rand() * 96,
          bh = 95 + rand() * 385 + (3 - j) * 50,
          top = h - bh
        const grad = g.createLinearGradient(0, top, 0, h)
        grad.addColorStop(0, ['#22345a', '#1b2a49', '#0f192d', '#090f1d'][j])
        grad.addColorStop(1, css(col.back))
        g.globalAlpha = 0.46 + j * 0.18
        g.fillStyle = grad
        g.fillRect(x, top, bw, bh)
        if (rand() < 0.55) {
          g.fillRect(x + 10, top - 20, bw - 23, 20)
          g.fillRect(x + 17, top - 62, 3, 50)
          g.fillStyle = '#ff455b'
          g.fillRect(x + 16, top - 63, 5, 5)
        }
        for (let i = 0; i < bh - 25; i += 13) {
          for (let k = 6; k < bw - 8; k += 12)
            if (rand() < 0.45) {
              g.fillStyle = rand() > 0.4 ? css(col.glow) : rand() < 0.4 ? '#ffcf81' : '#ffc8af'
              g.globalAlpha = 0.12 + rand() * 0.7
              g.fillRect(x + k, top + i + 10, 7, act === 1 ? 2 : 5)
            }
        }
        if (act === 1 || rand() < 0.4) {
          g.globalAlpha = 0.65
          g.fillStyle = css(col.glow)
          g.fillRect(x, top, bw, 4)
          if (act === 1) for (let dy = 0; dy < bh; dy += 40) g.fillRect(x, top + dy, bw, 4)
        }
        x += bw + rand() * 15
      }
    }
    g.globalAlpha = 0.64
    g.fillStyle = '#070b18'
    g.fillRect(0, 0, w, h)
  })
}
// Each arena keeps the same contact plane as the opponent's shadow. The
// deck texture is generated once per venue, never in the render loop.
function deck(stage, factory) {
  const map = ink(1024, 1024, (g, w, h) => {
    const rnd = rng(31)
    g.fillStyle = factory ? '#1e191c' : '#241736'
    g.fillRect(0, 0, w, h)
    for (let j = 0; j < 25000; j++) {
      g.fillStyle = rnd() > 0.5 ? '#ffffff11' : '#00000010'
      g.fillRect(rnd() * w, rnd() * h, 3, 1)
    }
    g.translate(w / 2, h / 2)
    const circle = (r, width, c) => {
      g.lineWidth = width
      g.strokeStyle = c
      g.beginPath()
      g.arc(0, 0, r, 0, TAU)
      g.stroke()
    }
    if (factory) {
      for (let j = -480; j <= 480; j += 96) {
        g.fillStyle = '#080913'
        g.fillRect(j - 2, -512, 4, 1024)
        g.fillRect(-512, j - 2, 1024, 4)
        for (let k = -480; k <= 480; k += 96) {
          g.fillStyle = '#616063'
          g.fillRect(j + 7, k + 7, 5, 5)
        }
      }
      circle(189, 33, '#08070d')
      circle(210, 3, '#cf633b')
      for (let j = 0; j < 48; j++) {
        g.rotate(TAU / 48)
        g.fillStyle = j % 6 ? '#fd9b1b' : '#ebe3ba'
        g.beginPath()
        g.moveTo(-8, 176)
        g.lineTo(7, 176)
        g.lineTo(17, 201)
        g.lineTo(1, 201)
        g.fill()
      }
      circle(146, 4, '#fff2d3')
      g.fillStyle = '#b4977b'
      g.font = '900 48px Arial'
      g.textAlign = 'center'
      g.fillText('BURN OUT', 0, 17)
    } else {
      for (const r of [126, 145, 206, 210, 362])
        circle(r, r === 145 ? 5 : 2, r === 145 ? '#dda1fd' : '#f8bc75')
      for (let j = 0; j < 16; j++) {
        g.rotate(TAU / 16)
        g.fillStyle = '#624371'
        g.fillRect(-1, 150, 2, 285)
        g.save()
        g.translate(0, 181)
        g.rotate(pi / 4)
        g.fillStyle = '#d3ae74'
        g.fillRect(-5, -5, 10, 10)
        g.restore()
      }
      g.fillStyle = '#f3d19e'
      g.textAlign = 'center'
      g.font = 'italic 900 39px Arial'
      g.fillText('LAST CALL', 0, 14)
    }
  })
  panel(stage, mat(0xffffff, 0.3, factory ? 0.56 : 0.27, { map }), 0, -2.58, 0, 14, 14).rotation.x = -pi / 2
}

function foundry(g) {
  const steel = mat(0x251d21, 0.52),
    copper = mat(0x9a4d24, 0.44),
    edge = mat(0x596172, 0.65)
  const red = mat(0xa92f13, 0.36),
    brass = mat(0xdd8b27, 0.46),
    hot = lit(0xff9525),
    amber = lit(0xff5611),
    coal = lit(0x241621)
  const cyl = (m, x, y, z, r, h) => mesh(g, new T.CylinderGeometry(r, r, h, 16), m, x, y, z)
  const shaft = (m, x, y, z, r, h) => {
    const b = cyl(m, x, y, z, r, h)
    b.rotation.x = pi / 2
    return b
  }
  const pipe = (m, pts, r) =>
    mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((pt) => new T.Vector3(...pt))), 22, r, 10), m)
  const gauge = lit(
    0xffffff,
    ink(256, 256, (c, w, h) => {
      c.fillStyle = '#ebbf81'
      c.fillRect(0, 0, w, h)
      c.translate(128, 128)
      c.fillStyle = '#332631'
      c.font = 'bold 26px Arial'
      c.textAlign = 'center'
      c.fillText('BAR', 0, 69)
      for (let i = 0; i < 25; i++) {
        c.save()
        c.rotate((i - 12) * 0.185)
        c.fillStyle = i >= 18 ? '#bf3019' : '#28171a'
        c.fillRect(-3, -116, 6, i % 3 ? 17 : 31)
        c.restore()
      }
      c.rotate(1.285)
      c.fillStyle = '#bd1010'
      c.fillRect(-5, -96, 10, 125)
      c.fillStyle = '#311716'
      c.beginPath()
      c.arc(0, 0, 14, 0, TAU)
      c.fill()
    }),
  )
  const warning = lit(
    0xffffff,
    ink(768, 112, (c, w, h) => {
      c.fillStyle = '#301b14'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#f29a24'
      for (let j = -1; j < 11; j++) {
        const x = j * 78
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x + 39, 0)
        c.lineTo(x + 101, h)
        c.lineTo(x + 62, h)
        c.fill()
      }
      c.fillStyle = '#201c20'
      c.fillRect(171, 0, 427, h)
      c.fillStyle = '#ffe2a4'
      c.font = 'italic 900 71px Arial'
      c.textAlign = 'center'
      c.fillText('BURN OUT', 384, 82)
    }),
  )
  // View down a blast-furnace bay: ribbed rear shell, hot cores and a catwalk.
  const wall = ink(1536, 1280, (c, w, h) => {
    const r = rng(62),
      light = c.createLinearGradient(0, 0, 0, h)
    for (const [k, col] of [
      [0, '#0d101a'],
      [0.67, '#321b22'],
      [0.81, '#b54018'],
      [1, '#401927'],
    ])
      light.addColorStop(k, col)
    c.fillStyle = light
    c.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 48) {
      c.fillStyle = '#140d1a55'
      c.fillRect(x, 0, 18, h)
      c.fillRect(x, 0, 3, h)
    }
    for (let y = 0; y < h; y += 108) {
      c.fillStyle = '#130f1a'
      c.fillRect(0, y, w, 11)
    }
    c.fillStyle = '#ffbd60'
    for (let i = 0; i < 440; i++) {
      c.globalAlpha = 0.38 + r() * 0.62
      c.fillRect(r() * w, r() * h, 1 + r() * 2, r() * 7)
    }
  })
  panel(g, new T.MeshBasicMaterial({ map: wall, fog: false }), 0, 6, -13, 36, 30)
  deck(g, true)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      // Three different diameter vessels read at portrait, 16:9, and landscape phone widths.
      const x = s * [3.54, 6.94, 10.13][i],
        z = [-7.25, -7.88, -8.9][i],
        r = [0.85, 1.24, 0.78][i]
      cyl(copper, x, 0.72, z, r, 9.1)
      for (const y of [-1.73, 1.97, 2.36, 4.61]) cyl(steel, x, y, z, r + 0.085, 0.2)
      for (const y of [-1.59, 2.2, 4.47]) cyl(brass, x, y, z, r + 0.03, 0.083)
      for (let j = -2; j <= 2; j++) {
        const a = j * 0.48
        const xx = x + Math.sin(a) * r,
          zz = z + Math.cos(a) * r
        box(g, steel, xx, 0.19, zz, 0.32 * r, 3.22, 0.13).rotation.y = a
        box(
          g,
          j % 2 ? amber : hot,
          xx + Math.sin(a) * 0.083,
          0.2,
          zz + Math.cos(a) * 0.083,
          0.138 * r,
          3.06,
          0.066,
        ).rotation.y = a
      }
      // Hot conduit flows through a double elbow into each boiler.
      pipe(
        i === 1 ? amber : copper,
        [
          [x, 5.14, z],
          [x, 5.75, z],
          [x - s * 0.28, 6.02, z],
          [x - s * 1.07, 6.06, z],
          [x - s * 1.31, 6.39, z],
          [x - s * 1.32, 13.02, z],
        ],
        0.27,
      )
      glow(g, x, 0.3, z + r + 0.14, 0xff550b, 2.95, 5, 0.62)
      if (i === 1) continue
      const face = z + r + 0.14
      shaft(steel, x, 3.3, face, 0.68, 0.34)
      shaft(brass, x, 3.3, face + 0.21, 0.594, 0.115)
      mesh(g, new T.CircleGeometry(0.51, 32), gauge, x, 3.3, face + 0.28)
      for (const a of [0, pi / 2, pi, pi * 1.5])
        shaft(edge, x + Math.cos(a) * 0.621, 3.3 + Math.sin(a) * 0.621, face + 0.23, 0.043, 0.111)
    }
    const x = s * 4.83
    for (const k of [0, 0.59]) {
      pipe(
        k ? red : brass,
        [
          [x + s * k, -4, -5.19],
          [x + s * k, 0.59, -5.19],
          [x + s * k, 1.03 + k, -5.19],
          [x + s * (k - 0.17), 1.25 + k, -5.19],
          [s * 4.15, 1.25 + k, -5.19],
          [s * 3.72, 1.62 + k, -5.19],
          [s * 3.71, 4, -5.19],
        ],
        0.139,
      )
    }
    // Red wheel valves over the copper feed pipes.
    shaft(steel, x, 0.22, -4.89, 0.21, 0.63)
    mesh(g, new T.TorusGeometry(0.469, 0.068, 7, 24), red, x, 0.22, -4.51)
    for (let j = 0; j < 3; j++) box(g, red, x, 0.22, -4.51, 0.9, 0.078, 0.075).rotation.z = (j * pi) / 3
    shaft(brass, x, 0.22, -4.447, 0.102, 0.11)
    // Bent inward pipes and a slim truss behind the rival's shoulders.
    pipe(
      steel,
      [
        [s * 2.19, -3, -7],
        [s * 2.19, 1.29, -7],
        [s * 2.16, 2.35, -7],
        [s * 1.9, 2.65, -7],
        [s * 0.7, 2.7, -7],
        [s * 0.43, 3, -7],
        [s * 0.43, 7, -7],
      ],
      0.2,
    )
    for (let j = 0; j < 5; j++) {
      const y = -1.7 + j * 0.76
      cyl(edge, s * 2.2, y, -7, 0.239, 0.09)
    }
    for (const y of [-1.87, -1.19]) {
      cyl(steel, s * 5, y, -3.8, 0.13, 1.2)
      cyl(brass, 0, y, -3.82, 0.055, 13.6).rotation.z = pi / 2
    }
    for (const x of [2.88, 5, 6.76]) {
      box(g, steel, s * x, -1.77, -3.76, 0.2, 1.66, 0.31)
      for (let j = 0; j < 3; j++)
        box(g, brass, s * x, -1.91 + j * 0.27, -3.59, 0.21, 0.096, 0.03).rotation.z = 0.27
    }
    for (let j = 0; j < 3; j++) {
      const x = s * (5.24 + 0.28 * j)
      if (j === 1) box(g, steel, x, 2.9, -4.86, 1.26, 0.86, 0.25)
      box(g, hot, x, 2.85 + j * 0.05, -4.69, 0.14, 0.52, 0.04).rotation.z = -0.38 * s
    }
    const off = s * 8.52
    cyl(steel, off, 0.6, -7, 0.35, 15)
    for (let i = 0; i < 6; i++) {
      const y = -1.9 + 0.91 * i
      cyl(edge, off, y, -7, 0.425, 0.128)
      cyl(i % 2 ? hot : amber, off, y + 0.1, -7, 0.37, 0.062)
    }
  }
  for (const [z, y] of [
    [-8.9, 4.76],
    [-4.6, 4.11],
  ]) {
    for (const dy of [0, 0.74]) box(g, steel, 0, y + dy, z, 21, 0.165, 0.36)
    for (let j = -12; j < 12; j++)
      box(g, copper, j * 0.86 + 0.43, y + 0.37, z, 0.124, 1.16, 0.23).rotation.z = j % 2 ? 0.864 : -0.864
    box(g, amber, 0, y - 0.109, z, 21, 0.052, 0.21)
  }
  box(g, steel, 0, 4.49, -4.41, 3.59, 0.61, 0.25)
  panel(g, warning, 0, 4.49, -4.26, 3.36, 0.49)
  for (let j = -3; j <= 3; j++) box(g, edge, j * 0.36, 8.3, -8, 0.14, 6.9, 0.09)
}

function boardroom(g) {
  const gold = mat(0xf1a443, 0.61, 0.27),
    dark = mat(0x241638, 0.54, 0.31),
    trim = lit(0xffca82),
    neon = lit(0xd881ff),
    blue = lit(0x77f5fc)
  const glass = new T.MeshBasicMaterial({
    color: 0x52407c,
    opacity: 0.28,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const sky = ink(2048, 1536, (c, w) => {
    const h = 1024
    c.translate(0, 512)
    const r = rng(538)
    const color = c.createLinearGradient(0, 0, 0, h)
    for (const [k, col] of [
      [0, '#090a23'],
      [0.29, '#3e2566'],
      [0.48, '#9a48b5'],
      [0.61, '#fa88ad'],
      [0.75, '#462352'],
      [1, '#190f34'],
    ])
      color.addColorStop(k, col)
    c.fillStyle = color
    c.fillRect(0, -512, w, h + 512)
    for (let j = 0; j < 660; j++) {
      c.globalAlpha = 0.21 + r() * 0.78
      c.fillStyle = '#f8eaff'
      c.fillRect(r() * w, r() * h - 468, r() * 3, 2)
    }
    c.globalAlpha = 0.93
    c.fillStyle = '#fff2cb'
    c.beginPath()
    c.arc(771, 498, 123, 0, TAU)
    c.fill()
    for (let j = 0; j < 13; j++) {
      c.fillStyle = '#ad65ad'
      c.fillRect(630, 502 + j * 9, 285, j * 0.51 + 1)
    }
    for (let j = 0; j < 96; j++) {
      c.globalAlpha = 0.025 + r() * 0.13
      c.fillStyle = '#ffd6ec'
      c.fillRect(r() * w, 365 + r() * 286, 74 + r() * 390, 1 + r() * 5)
    }
    // Towers poke through a violet cloud bank far beneath the glass.
    for (let j = 0; j < 3; j++)
      for (let x = -28; x < w;) {
        const bh = 136 + r() * 256 + (3 - j) * 39,
          bw = 18 + r() * 54,
          y = h - bh
        c.globalAlpha = 0.63 + 0.14 * j
        c.fillStyle = ['#543865', '#352655', '#1a1537'][j]
        c.fillRect(x, y, bw, bh)
        c.fillRect(x + 6, y - 14, bw - 12, 17)
        if (r() > 0.64) {
          c.fillRect(x + bw * 0.5, y - 69, 2, 59)
          c.fillStyle = '#ff8a9c'
          c.fillRect(x + bw * 0.5, y - 69, 2, 4)
        }
        c.fillStyle = r() > 0.46 ? '#c687ff' : '#6fa5ea'
        for (let k = 0; k < bh; k += 13) {
          c.globalAlpha = 0.14 + r() * 0.42
          c.fillRect(x + 2, y + k, bw - 4, 3)
        }
        x += bw + 4
      }
  })
  panel(g, new T.MeshBasicMaterial({ map: sky, fog: false }), 0, 4.725, -16, 39, 29.25)
  deck(g, false)
  // A terraced glass gallery follows the curved edge of the platform.
  const radius = 4.85
  for (const [y, r, m] of [
    [-2.39, 0.086, gold],
    [-1.88, 0.019, neon],
    [-1.03, 0.042, gold],
    [-0.963, 0.021, trim],
  ]) {
    mesh(g, new T.TorusGeometry(radius, r, 6, 40, pi), m, 0, y, 0).rotation.x = -pi / 2
  }
  mesh(
    g,
    new T.CylinderGeometry(radius, radius, 1.36, 48, 1, true, -pi / 2, pi),
    glass,
    0,
    -1.71,
    0,
  ).rotation.y = pi
  for (let j = -5; j <= 5; j++) {
    const a = (j * pi) / 10
    box(g, dark, Math.sin(a) * radius, -1.72, -Math.cos(a) * radius, 0.099, 1.51, 0.16).rotation.y = -a
  }
  // The gold orbital chandelier hangs over the player, tilted enough for
  // both the far and near rim to be readable on a phone in portrait mode.
  const crown = new T.Group()
  g.add(crown)
  crown.position.set(0, 3.67, -5.2)
  crown.rotation.x = 1.25
  for (const [r, v, m] of [
    [3.37, 0.122, gold],
    [3.239, 0.047, trim],
    [3.65, 0.026, neon],
    [2.93, 0.028, trim],
  ]) {
    mesh(crown, new T.TorusGeometry(r, v, 7, 72), m)
  }
  for (let j = 0; j < 36; j++) {
    const a = (j * TAU) / 36
    box(
      crown,
      j % 3 ? gold : trim,
      3.095 * Math.sin(a),
      3.095 * Math.cos(a),
      0,
      j % 3 ? 0.035 : 0.085,
      j % 3 ? 0.126 : 0.27,
      0.046,
    ).rotation.z = -a
  }
  batch(crown)
  // Return the merged crown to the root so stage batching can reuse its materials.
  crown.updateMatrix()
  for (const part of [...crown.children]) {
    part.applyMatrix4(crown.matrix)
    g.add(part)
  }
  g.remove(crown)
  const chart = (rise) =>
    lit(
      0xffffff,
      ink(640, 352, (c, w, h) => {
        const ink = rise ? '#64defb' : '#ff9bcf'
        const bg = c.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#201738')
        bg.addColorStop(0.66, '#3b255f')
        bg.addColorStop(1, '#121939')
        c.fillStyle = bg
        c.fillRect(0, 0, w, h)
        c.strokeStyle = ink
        c.lineWidth = 5
        c.strokeRect(3, 3, w - 6, h - 6)
        c.fillStyle = '#ded8ff'
        c.font = 'bold 31px Arial'
        c.fillText('LAST CALL', 30, 51)
        c.fillStyle = ink
        c.font = 'bold 41px monospace'
        c.textAlign = 'right'
        c.fillText(rise ? '+38.6%' : '−71.2%', w - 28, 53)
        for (let j = 1; j < 6; j++) {
          c.fillStyle = '#e2e5ff23'
          c.fillRect(28, 42 + j * 49, w - 56, 2)
        }
        const arr = [0.18, 0.25, 0.21, 0.43, 0.33, 0.64, 0.53, 0.79, 0.68, 0.89]
        c.lineJoin = 'round'
        c.lineWidth = 8
        c.beginPath()
        for (const [j, v] of arr.entries()) {
          const y = rise ? 1 - v : v
          c.lineTo(31 + j * 63.8, 83 + y * 193)
          c.fillStyle = ink + '52'
          c.fillRect(25 + j * 63.8, 111 + y * 198, 23, 208 - y * 198)
        }
        c.stroke()
        c.fillStyle = '#ffffff15'
        for (let y = 0; y < h; y += 10) c.fillRect(0, y, w, 1)
      }),
    )
  const bear = chart(false),
    bull = chart(true)
  for (const s of [-1, 1]) {
    // The boardroom's brass window mullions, overhead canopy and suspended ticker screens.
    for (const x of [2.72, 5.85, 9.3, 12.65]) {
      box(g, dark, s * x, 0.8, -8.55, 0.14, 16, 0.29)
      box(g, trim, s * x, 0.8, -8.392, 0.039, 16, 0.03)
    }
    box(g, gold, 0, 4.5 + s * 1.2, -8.5, 26, 0.095, 0.125)
    for (const k of [0, 1]) {
      const x = s * (3.69 + 4.42 * k),
        y = 1.08 + 0.55 * k,
        z = -4.99 - 0.78 * k
      const m = s > 0 !== !!k ? bear : bull
      panel(g, m, x, y, z, 3.08, 1.694).rotation.y = -s * 0.47
      for (const dy of [-0.956, 0.956]) box(g, gold, x, y + dy, z, 3.13, 0.045, 0.052).rotation.y = -s * 0.47
      glow(g, x, y, z + 0.13, k ? 0xff598f : 0x9537ff, 4.23, 2.5, 0.28)
    }
    for (let j = 0; j < 3; j++) {
      const x = s * (4.28 + 0.51 * j),
        y = 3.69 + 0.13 * j
      box(g, dark, x, y, -3.7, 0.422, 0.14, 7.65).rotation.z = s * 0.18
      box(g, j === 1 ? neon : trim, x, y - 0.1, -3.7, 0.077, 0.045, 7.67).rotation.z = s * 0.18
    }
    for (let j = 0; j < 4; j++) {
      const x = s * (1.14 + j * 0.84),
        y = 4.69 - j * 0.21
      box(g, trim, x, y + 4, -7, 0.016, 8, 0.016)
      mesh(g, new T.OctahedronGeometry(0.124, 0), j % 2 ? trim : blue, x, y, -7).scale.y = 1.8
    }
    glow(g, s * 2.47, 3.08, -4.6, 0xff8bdb, 4, 2, 0.32)
  }
}

export function buildStage(scene, act) {
  const stage = new T.Group()
  scene.add(stage)
  if (act === 1 || act === 2) {
    const fog = act === 1 ? 0x2d1420 : 0x311348
    scene.background = new T.Color(fog)
    scene.fog = new T.FogExp2(fog, act === 1 ? 0.046 : 0.042)
    if (act === 1) foundry(stage)
    else boardroom(stage)
    batch(stage)
    return stage
  }
  const p = palette[act],
    steel = mat(0x1a2334, 0.65),
    edge = mat(0x41556a, 0.66),
    a = lit(p.glow),
    b = lit(p.side),
    white = lit(0xfff4d6)
  scene.background = new T.Color(p.back)
  scene.fog = new T.FogExp2(p.back, 0.044)
  panel(stage, new T.MeshBasicMaterial({ map: city(act), fog: false }), 0, 0.12, -14, 42, 21)
  const floor = ink(1024, 1024, (g, w, h) => {
    const rand = rng(72)
    g.fillStyle = '#101c34'
    g.fillRect(0, 0, w, h)
    for (let j = 0; j < 25000; j++) {
      g.fillStyle = rand() > 0.5 ? '#ffffff16' : '#00000017'
      g.fillRect(rand() * w, rand() * h, rand() * 4, 2)
    }
    g.translate(512, 512)
    g.lineWidth = 4
    for (let i of [138, 162, 282, 300, 424]) {
      g.strokeStyle = i === 162 ? '#dfddd6' : css(i === 300 ? p.side : p.glow)
      g.beginPath()
      g.arc(0, 0, i, 0, TAU)
      g.stroke()
    }
    for (let j = 0; j < 120; j++) {
      g.rotate(pi / 60)
      g.fillStyle = j % 10 ? '#78879b' : css(p.side)
      g.fillRect(-2, 284, 4, j % 10 ? 10 : 28)
    }
    g.textAlign = 'center'
    g.font = '900 56px Arial'
    g.fillStyle = '#dfddd6'
    g.fillText('OFF DUTY', 0, 20)
  })
  panel(stage, mat(0xffffff, 0.36, 0.52, { map: floor }), 0, -2.58, 0, 14, 14).rotation.x = -pi / 2
  const ringPad = mat(p.side, 0.24, 0.3)
  for (let j = 0; j < 4; j++) {
    const y = -2.17 + j * 0.54
    let rope = j === 3 ? ringPad : j === 0 ? mat(p.glow, 0.21) : mat(0x929fa3)
    mesh(stage, new T.CylinderGeometry(0.055, 0.055, 10, 12), rope, 0, y, -4.3).rotation.z = pi / 2
    for (const s of [-1, 1]) {
      mesh(stage, new T.CylinderGeometry(0.055, 0.055, 11, 12), rope, s * 5, y, 1.2).rotation.x = pi / 2
      box(stage, steel, s * 3.58, y, -4.3, 0.34, 0.16, 0.17, 0.054)
    }
  }
  for (const s of [-1, 1]) {
    box(stage, steel, s * 5, -1.26, -4.3, 0.46, 2.6, 0.48, 0.13)
    box(stage, ringPad, s * 4.86, -1.38, -4.11, 0.46, 2.25, 0.56, 0.14)
    for (let j = 0; j < 6; j++) {
      let x = s * (3.4 + j * 2.8),
        z = -7.6
      box(stage, steel, x, 0.67, z, 0.38, 11, 0.7)
      box(stage, j % 2 ? b : a, x, 0.8, z + 0.37, 0.075, 9, 0.04)
      glow(stage, x, 0.8, z + 0.42, j % 2 ? p.side : p.glow, 0.7, 10, 0.24)
      box(stage, steel, x + s * 1.26, 1.4, z - 0.4, 0.17, 8, 0.24).rotation.z = s * 0.37
    }
    for (let j = 0; j < 5; j++) {
      const x = s * (2.94 + j * 0.47),
        y = 2.63 + j * 0.065
      box(stage, edge, x, y, -3.3, 0.4, 0.42, 0.54, 0.04)
      mesh(stage, new T.CylinderGeometry(0.177, 0.17, 0.16, 16), white, x, y, -2.97).rotation.x = pi / 2
    }
    glow(stage, s * 3.7, 2.7, -2.8, s > 0 ? p.side : p.glow, 5, 2.4, 0.52)
    glow(stage, s * 3.7, 2.7, -2.72, 0xffedd2, 3.7, 0.95, 0.56)
    for (let j = 0; j < 3; j++) {
      let z = -5.5 + j * 3.2
      box(stage, edge, 0, 3.8, z, 18, 0.25, 0.58)
      box(stage, j % 2 ? b : a, s * 3.75, 3.66, z, 5.45, 0.06, 0.32)
    }
    for (let j = 0; j < 5; j++) box(stage, steel, 0, -2.9 + j * 0.9, -8, 31, 0.086, 0.12)
    for (let i = 0; i < 4; i++) {
      box(stage, s > 0 ? b : a, s * (3.05 + i * 0.25), 0.86, -4.5, 0.12, 0.55, 0.13).rotation.z = s * -0.47
    }
  }
  const sign = ink(1024, 160, (g) => {
    g.fillStyle = '#090f1b'
    g.fillRect(0, 0, 1024, 160)
    g.fillStyle = css(p.glow)
    g.font = 'italic 900 94px Arial'
    g.textAlign = 'center'
    g.fillText(p.tagline, 512, 117)
    for (let s = 0; s < 10; s++) {
      g.globalAlpha = 0.3
      g.fillStyle = '#000'
      g.fillRect(0, 16 * s, 1024, 4)
    }
  })
  for (let s of [-1, 1]) panel(stage, lit(0xffffff, sign), s * 6.22, 1.85, -6.4, 3.86, 0.6)
  batch(stage)
  return stage
}
export function note(text) {
  const map = ink(512, 208, (c, w, h) => {
    c.fillStyle = '#ffdd52'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#f1b928'
    c.fillRect(0, 0, w, 38)
    c.font = 'bold 25px Arial'
    c.fillStyle = '#663626'
    c.fillText('TO DO   /   18:00', 19, 29)
    c.font = '900 106px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
    c.textAlign = 'center'
    c.fillStyle = '#34171c'
    c.fillText(text, 256, 161, 462)
    c.beginPath()
    c.moveTo(w, h - 38)
    c.lineTo(w, h)
    c.lineTo(w - 42, h)
    c.closePath()
    c.fillStyle = '#d38527'
    c.fill()
  })
  const o = new T.Mesh(
    new T.PlaneGeometry(text.length >= 6 ? 1.39 : 1.19, 0.49),
    mat(0xffffff, 0, 0.86, { map, side: T.DoubleSide, emissive: 0x362410 }),
  )
  o.position.set(-0.08, -1.02, 0.89)
  o.rotation.z = 0.095
  return o
}
