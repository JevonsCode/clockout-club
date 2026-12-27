import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mat, ink } from './workshop.js'
import { gloves, clamp } from './fight.js'
const PI = Math.PI
const dark = 0x121325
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
  const leather = mat(c.c, 0.17, 0.34, { bumpMap: tex, bumpScale: 0.014 })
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
    [-0.37, 0.26, 0.28, 0.13],
    [-0.29, 0.31, 0.305, 0.12],
    [-0.17, 0.322, 0.348, 0.095],
    [-0.04, 0.358, 0.388, 0.059],
    [0.13, 0.409, 0.404, 0],
    [0.31, 0.433, 0.389, -0.048],
    [0.44, 0.409, 0.362, -0.064],
    [0.536, 0.34, 0.317, -0.069],
    [0.605, 0.23, 0.215, -0.067],
    [0.64, 0.086, 0.085, -0.056],
    [0.648, 0, 0, -0.054],
  ]
  const at = (n, t) => {
    const [y, w, d, z] = rings[n],
      curve = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.84)
    return [curve(Math.cos(t)) * w - s * 0.052 * Math.max(0, y), y, z + d * curve(Math.sin(t))]
  }
  const vs = [],
    uv = [],
    ix = []
  for (let n = 0; n < rings.length; n++)
    for (let i = 0; i <= 36; i++) {
      const k = vs.length / 3
      vs.push(...at(n, (i * PI) / 18))
      uv.push(i / 36, n / 10)
      if (n && i) ix.push(k - 1, k, k - 37, k - 1, k - 37, k - 38)
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  add(g, geo, leather)
  for (const a of [-0.24, PI + 0.24])
    pipe(
      g,
      black,
      rings.slice(1, 10).map((_, i) => at(i + 1, a)),
      0.011,
    )
  const thumb = bulb(leather, -s * 0.335, -0.054, -0.137, 0.163, 0.31, 0.206)
  thumb.rotation.z = -s * 0.6
  thumb.rotation.x = -0.6
  bulb(black, -s * 0.308, -0.004, -0.186, 0.158, 0.297, 0.18).rotation.z = -s * 0.6
  for (const y of [-0.24, -0.29])
    pipe(
      g,
      pip,
      [
        [-0.28, y, 0.255],
        [-0.16, y + 0.01, 0.39],
        [0, y, 0.423],
        [0.16, y + 0.01, 0.39],
        [0.28, y, 0.255],
      ],
      0.009,
    )
  add(g, new RoundedBoxGeometry(0.634, 0.37, 0.57, 4, 0.103), black, 0, -0.487, 0.15)
  for (const y of [-0.632, -0.347])
    add(g, new RoundedBoxGeometry(0.655, 0.047, 0.59, 3, 0.021), pip, 0, y, 0.151)
  const patch = ink(384, 114, (ctx, w, h) => {
    ctx.fillStyle = '#fff5de'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#161621'
    ctx.font = 'italic 1000 89px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('OUT!', w / 2, 87)
    ctx.fillStyle = '#ff3722'
    for (let x of [13, 295]) for (let i = 0; i < 3; i++) ctx.fillRect(x + 16 * i, 21, 8, 72)
  })
  add(g, new T.PlaneGeometry(0.437, 0.16), mat(0xffffff, 0, 0.56, { map: patch }), 0, -0.49, 0.446)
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
  // Racing flash molded into the outer back of the glove.
  for (let j = 0; j < 2; j++)
    pipe(
      g,
      j ? ivory : pip,
      [
        [s * 0.236, 0.106 + j * 0.072, 0.337],
        [s * 0.118, 0.18 + j * 0.072, 0.371],
        [0, 0.22 + j * 0.072, 0.379],
        [-s * 0.126, 0.282 + j * 0.072, 0.344],
      ],
      0.021,
    )
  g.userData.side = s
  return g
}
export function guardPose(g, view, tm, blocking, hold, side, stagger) {
  const s = g.userData.side
  const clamped = clamp(view.ratio, 0.48, 1.55)
  const w = Math.min(view.w, view.h * 1.54),
    scale = Math.min(w / 4.6, view.h / 4.95)
  const ready = s === side ? hold : 0
  g.position.set(
    s * (w * 0.363 - view.h * 0.036 * ready) * (1 - blocking * 0.51),
    -view.h * (0.345 - blocking * 0.245 + ready * 0.048 + stagger * 0.14) + Math.sin(tm * 3 + s) * 0.035,
    3.31 + ready * 0.4,
  )
  g.position.x *= 0.43
  g.position.y = g.position.y * 0.43 + view.y * 0.57 - 0.18
  g.rotation.set(
    -0.34 + blocking * 0.23 - ready * 0.31,
    -s * 0.43,
    -s * (0.28 - 0.15 * blocking) + 0.034 * Math.sin(tm * 2.4),
  )
  g.scale.setScalar(0.59 * scale * (1 + 0.06 * ready))
}
