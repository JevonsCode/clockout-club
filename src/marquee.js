import * as T from 'three'
import { ink } from './workshop.js'

// A backlit prop behind the rival, drawn once per round. Each machine family
// has its own silhouette, then gains more layers in the later venues.
export function marquee(m) {
  const map = ink(1024, 1024, (g) => {
    const turn = Math.PI * 2
    g.translate(512, 512)
    g.shadowColor = g.fillStyle = g.strokeStyle = m.trial.color
    g.lineCap = 'round'
    const arc = (r, a, b, w) => {
      g.lineWidth = w
      g.beginPath()
      g.arc(0, 0, r, a, b)
      g.stroke()
    }
    for (const glow of [26, 4]) {
      g.shadowBlur = glow
      g.globalAlpha = glow === 4 ? 0.64 : 0.85
      for (let i = 0; i < 24; i++) {
        g.rotate(turn / 24)
        if (m.kind === 0) {
          g.fillRect(-28, -418, 56, 9)
          g.fillRect(-28, -393, 12, 12)
          if (i % 3 === 0) g.fillRect(6, -389, 21, 52)
        } else if (m.kind === 1) {
          g.beginPath()
          g.moveTo(-30, -370)
          g.lineTo(0, -432)
          g.lineTo(30, -370)
          g.stroke()
        } else if (m.kind === 2) {
          g.fillRect(-5, -414, 10, i % 2 ? 21 : 64)
          if (!i) arc(431, 0, turn, 8)
        } else if (m.kind === 3) {
          for (let n = 0; n < 4; n++) g.fillRect(n * 18 - 23, -356, 8, -30 - 72 * Math.cos(i + n * 0.23) ** 4)
        } else if (m.kind === 4) {
          g.beginPath()
          g.moveTo(-40, -444)
          g.lineTo(9, -345)
          g.lineTo(30, -404)
          g.closePath()
          g.fill()
        } else {
          if (i % 2) arc(406, 0, 0.38, 10)
          g.fillRect(-5, -440, 10, i % 3 ? 64 : 122)
        }
      }
      for (let k = 0; k <= m.act; k++) {
        for (let i = 0; i < 6; i++) {
          g.rotate(turn / 6)
          arc(317 - k * 18, k * 0.29, k * 0.29 + 0.76, 5 + k * 2)
        }
      }
    }
  })
  const prop = new T.Mesh(
    new T.PlaneGeometry(6.56, 6.56),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  )
  prop.position.set(0, 0.06, -2.32)
  return prop
}
