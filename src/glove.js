import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mat, ink } from './workshop.js'
import { gloves, clamp } from './fight.js'
const PI = Math.PI
const dark = 0x101421
const hex = (n) => '#' + n.toString(16).padStart(6, '0')
const emblems = [
  'M12 -92 L-62 8 L-10 4 L-28 93 L65 -22 L12 -15 L44 -92Z',
  'M-78 14 L-50 -46 L-22 25 L13 -88 L25 25 L56 -25 L78 14 L53 8 L14 82 L2 -7 L-28 75 L-52 -3Z',
  'M-75 -58 L-30 -78 H30 L75 -58 V-6 L26 -16 L17 80 L-17 80 L-26 -16 L-75 -6Z',
  'M-78 -60 L-33 -16 L0 -84 L33 -16 L78 -60 L52 32 L0 67 L-52 32Z',
  'M0 -90 L20 -25 L76 -26 L31 10 L53 74 L0 38 L-53 74 L-31 10 L-76 -26 L-20 -25Z',
]
// Wrap the artwork around the leather. Stitches and hot-stamped foil follow the
// same cross sections as the padding so nothing floats above the knuckles.
function shell(index, side) {
  const c = gloves[index]
  return ink(1024, 512, (ctx, w, h) => {
    const color = hex(c.c),
      hi = hex(c.h),
      light = index === 3 ? '#ffd578' : '#fff2ce'
    ctx.translate(w / 2, 0)
    ctx.scale(side, 1)
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, hi)
    grad.addColorStop(0.23, color)
    grad.addColorStop(0.79, color)
    grad.addColorStop(1, '#280f20')
    ctx.fillStyle = grad
    ctx.fillRect(-512, 0, w, h)
    function draw(d, fill, stroke, width) {
      const p = new Path2D(d)
      if (fill) {
        ctx.fillStyle = fill
        ctx.fill(p)
      }
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = width
        ctx.stroke(p)
      }
    }
    for (const s of [-1, 1]) {
      ctx.save()
      ctx.scale(s, 1)
      const edge = 'M128 0 Q256 128 164 372 L60 512'
      draw(edge + ' H512 V0Z', '#170f1d', hi, 9)
      draw('M159 0 Q288 155 192 378 L99 512 H370 V0Z', color)
      ctx.setLineDash([7, 5])
      draw(edge, null, '#ffe6bf', 2.6)
      ctx.setLineDash([])
      for (let j = 0; j < 3; j++) {
        ctx.save()
        ctx.translate(0, 42 * j)
        draw('M70 301 L221 189 L219 215 L71 313 Z', j === 1 ? hi : light)
        ctx.restore()
      }
      ctx.restore()
    }
    ctx.translate(0, 247)
    ctx.scale(1, 1.08)
    ctx.beginPath()
    ctx.arc(0, 0, 91, 0.02 * PI, 1.83 * PI)
    ctx.lineWidth = 11
    ctx.strokeStyle = '#240e1d'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(0, -5, 91, 0.02 * PI, 1.83 * PI)
    ctx.lineWidth = 9
    ctx.strokeStyle = light
    ctx.stroke()
    ctx.lineJoin = 'round'
    ctx.scale(0.85, 0.85)
    draw(emblems[index], '#271023', '#271023', 13)
    ctx.translate(0, -6)
    draw(emblems[index], light)
  })
}
function add(g, geo, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, m)
  o.position.set(x, y, z)
  g.add(o)
  return o
}
function pipe(g, m, pts, r = 0.013, loop = false) {
  const path = new T.CatmullRomCurve3(
    pts.map((p) => new T.Vector3(...p)),
    loop,
  )
  add(g, new T.TubeGeometry(path, 60, r, 6, loop), m)
}
const tex = ink(256, 256, (g, w, h) => {
  let data = g.createImageData(w, h)
  for (let i = 0; i < data.data.length; i += 4) {
    const v = 90 + Math.random() * 85
    data.data.set([v, v, v, 255], i)
  }
  g.putImageData(data, 0, 0)
})
tex.wrapS = tex.wrapT = T.RepeatWrapping
tex.repeat.set(2, 2)
export function glove(side, index) {
  const g = new T.Group(),
    c = gloves[index],
    s = side
  const leather = mat(c.c, 0.09, 0.39, { bumpMap: tex, bumpScale: 0.018 })
  const padded = mat(0xffffff, 0.09, 0.37, { map: shell(index, s), bumpMap: tex, bumpScale: 0.026 })
  const pip = mat(c.h, 0.4, 0.36),
    black = mat(dark, 0.24, 0.41),
    ivory = mat(0xfff3cb, 0.24, 0.51)
  const bulb = (m, x, y, z, w, h, d) => {
    const o = add(g, new T.SphereGeometry(1, 32, 20), m, x, y, z)
    o.scale.set(w, h, d)
    return o
  }
  // Transverse sections of a boxing mitt, from wrist roll to curled knuckles.
  const rings = [
    [-0.37, 0.269, 0.265, 0.088],
    [-0.32, 0.305, 0.285, 0.083],
    [-0.24, 0.328, 0.316, 0.068],
    [-0.12, 0.362, 0.344, 0.048],
    [0.02, 0.409, 0.381, 0.016],
    [0.145, 0.446, 0.41, -0.012],
    [0.277, 0.457, 0.412, -0.044],
    [0.394, 0.445, 0.392, -0.066],
    [0.494, 0.41, 0.351, -0.081],
    [0.573, 0.343, 0.279, -0.095],
    [0.636, 0.236, 0.185, -0.095],
    [0.666, 0.106, 0.089, -0.085],
    [0.676, 0, 0, -0.081],
  ]
  const at = (n, t) => {
    const [y, w, d, z] = rings[n],
      curve = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.795)
    return [curve(Math.cos(t)) * w - s * 0.052 * Math.max(0, y), y, z + d * curve(Math.sin(t))]
  }
  const vs = [],
    uv = [],
    ix = []
  for (let n = 0; n < rings.length; n++)
    for (let i = 0; i <= 36; i++) {
      const k = vs.length / 3
      vs.push(...at(n, (i * PI) / 18 - PI / 2))
      uv.push(1 - i / 36, (rings[n][0] + 0.37) / 1.046)
      if (n && i) ix.push(k - 1, k, k - 37, k - 1, k - 37, k - 38)
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  add(g, geo, padded)
  // Rolled edging along the palm, with a stitched, tucked thumb.
  for (const a of [-0.11, PI + 0.11])
    pipe(
      g,
      black,
      rings.slice(0, 12).map((_, i) => at(i, a)),
      0.012,
    )
  const thumb = bulb(leather, -s * 0.361, -0.005, -0.115, 0.175, 0.337, 0.211)
  thumb.rotation.set(-0.42, -s * 0.18, -s * 0.49)
  pipe(
    g,
    pip,
    [
      [-s * 0.238, -0.298, 0.069],
      [-s * 0.41, -0.19, 0.096],
      [-s * 0.485, 0.025, 0.07],
      [-s * 0.504, 0.197, -0.05],
      [-s * 0.424, 0.27, -0.19],
    ],
    0.012,
  )
  bulb(black, 0, 0.038, -0.303, 0.316, 0.225, 0.107)
  for (let i = 0; i < 3; i++) {
    const bridge = bulb(black, -s * 0.05, -0.26 + i * 0.082, -0.247, 0.186, 0.017, 0.025)
    bridge.rotation.z = s * 0.26
  }
  add(g, new RoundedBoxGeometry(0.634, 0.37, 0.57, 4, 0.103), black, 0, -0.487, 0.15)
  for (const y of [-0.632, -0.347])
    add(g, new RoundedBoxGeometry(0.655, 0.047, 0.59, 3, 0.021), pip, 0, y, 0.151)
  const patch = ink(384, 114, (ctx, w, h) => {
    ctx.fillStyle = '#151726'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#fff6d7'
    ctx.font = 'italic 1000 71px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('CLOCK OUT', w / 2, 85, 339)
    ctx.fillStyle = hex(c.h)
    ctx.fillRect(10, 99, 364, 8)
  })
  add(g, new T.PlaneGeometry(0.47, 0.17), mat(0xffffff, 0, 0.56, { map: patch }), 0, -0.49, 0.446)
  for (const sign of [-1, 1])
    for (let i = 0; i < 4; i++) bulb(ivory, sign * 0.257, -0.398 - i * 0.055, 0.441, 0.008, 0.016, 0.007)
  bulb(black, 0, -0.776, 0.17, 0.253, 0.25, 0.252)
  for (let i = 0; i < 4; i++)
    add(
      g,
      new T.CylinderGeometry(0.276, 0.277, 0.05, 20),
      i === 2 ? pip : ivory,
      0,
      -0.72 - i * 0.063,
      0.17,
    ).rotation.z = i % 2 ? 0.09 : -0.06
  g.userData.side = s
  return g
}
export function guardPose(g, view, tm, blocking, hold, side, stagger) {
  const s = g.userData.side
  const w = Math.min(view.w, view.h * 1.5)
  const ready = side === s ? hold : 0
  const scale = clamp(w / 6.96, 0.55, 0.85)
  const z = 3.16 + ready * 0.25
  const k = (5.8 - z) / 5.8
  const breath = Math.sin(tm * 2.95 + s) * 0.025
  g.position.set(
    s * (w * (0.335 - blocking * 0.18) - 0.11 * ready) * k,
    view.y - view.h * (0.264 - blocking * 0.176 + ready * 0.036 + stagger * 0.14) * k + breath,
    z,
  )
  g.rotation.set(
    -0.22 + blocking * 0.17 - ready * 0.23,
    s * (0.54 - blocking * 0.27),
    s * (0.245 - blocking * 0.15) + breath,
  )
  g.scale.setScalar(scale * (1 + 0.035 * ready))
}
