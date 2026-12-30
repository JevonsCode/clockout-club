import { encode as qr } from 'uqr'

const ink = '#070b14',
  cream = '#fff3d6',
  fire = '#ff5c21',
  mint = '#44f6e4'
const heavy = '"Arial Black",Arial,sans-serif'
const sans = '"Grain Sans","Microsoft YaHei",sans-serif'
const numeral = (n) => Math.max(0, Math.trunc(Number(n) || 0)).toLocaleString('en-US')
const tau = Math.PI * 2

// Never read the WebGL back buffer here. The supplied frame was captured at impact.
export function poster({ picture, title, index, points, best, counters, grade, url, challenge }) {
  const invite = !grade
  const card = document.createElement('canvas')
  const W = (card.width = 1080),
    H = (card.height = 1440)
  const g = card.getContext('2d', { alpha: false })
  function poly(fill, ...xy) {
    g.beginPath()
    for (let i = 0; i < xy.length; i += 2) g.lineTo(xy[i], xy[i + 1])
    g.closePath()
    g.fillStyle = fill
    g.fill()
  }
  function box(color, x, y, w, h) {
    g.fillStyle = color
    g.fillRect(x, y, w, h)
  }
  function grad(x, y, u, v, ...stops) {
    const f = g.createLinearGradient(x, y, u, v)
    stops.forEach((c, i) => f.addColorStop(i / (stops.length - 1), c))
    return f
  }
  function line(c, w, x, y, u, v) {
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(u, v)
    g.lineWidth = w
    g.strokeStyle = c
    g.stroke()
  }
  function text(str, x, y, size, fill, max = 1050, font = sans, skew = 0, center = false, outline = 0) {
    g.save()
    g.translate(x, y)
    g.transform(1, 0, -skew, 1, 0, 0)
    g.font = '900 ' + size + 'px ' + font
    g.textAlign = center ? 'center' : 'left'
    g.fillStyle = fill
    if (outline) {
      g.strokeStyle = fill
      g.lineWidth = outline
      g.lineJoin = 'round'
      g.strokeText(str, 0, 0, max)
    }
    g.fillText(str, 0, 0, max)
    g.restore()
  }
  function stripes(x, y, n, w, h, gap, c) {
    const s = h * 0.46
    for (let i = 0; i < n; i++, x += w + gap) poly(c, x, y, x + w, y, x + w - s, y + h, x - s, y + h)
  }
  function star(x, y, r, c) {
    const pts = []
    for (let i = 0; i < 10; i++) {
      const a = (i * tau) / 10 - Math.PI / 2,
        d = r * (i % 2 ? 0.46 : 1)
      pts.push(x + Math.cos(a) * d, y + Math.sin(a) * d)
    }
    poly(c, ...pts)
  }
  box(ink, 0, 0, W, H)
  const scale = Math.max(W / picture.width, 860 / picture.height)
  const sw = W / scale,
    sh = 860 / scale
  g.imageSmoothingQuality = 'high'
  g.drawImage(picture, (picture.width - sw) / 2, (picture.height - sh) / 2, sw, sh, 0, 65, W, 860)

  // Comic screen at the edges, with a clean center for the actual machine.
  const shade = g.createRadialGradient(540, 444, 224, 540, 444, 664)
  shade.addColorStop(0, '#02061400')
  shade.addColorStop(1, '#010612b8')
  box(shade, 0, 65, W, 860)
  box(grad(0, 561, 0, 904, '#06091200', '#06091280', '#060912fa'), 0, 561, W, 363)
  for (const side of [0, 1]) {
    g.save()
    if (side) {
      g.translate(W, 0)
      g.scale(-1, 1)
    }
    const hue = side ? mint : fire
    g.fillStyle = hue
    g.globalAlpha = 0.59
    g.beginPath()
    for (let i = 0; i < 15; i++) {
      for (let j = 0; j < 66; j++) {
        const x = 4 + i * 12,
          y = 135 + j * 12 + (i % 2) * 6
        const r = (1 - i / 15) * Math.max(0.1, 3.8 - Math.abs(y - 503) * 0.007)
        g.moveTo(x + r, y)
        g.arc(x, y, r, 0, tau)
      }
    }
    g.fill()
    for (const [y, len, h] of [
      [276, 212, 16],
      [318, 135, 5],
      [551, 178, 9],
      [614, 264, 18],
      [668, 137, 6],
    ]) {
      const tip = y + ((454 - y) * len) / 502
      poly(hue, 0, y, len, tip, 0, y + h)
    }
    g.restore()
  }

  // Masthead and the clock / lightning mark.
  poly(ink, 0, 0, W, 0, W, 129, 0, 177)
  poly(fire, 0, 163, W, 121, W, 128, 0, 179)
  poly(mint, 805, 141, 1080, 130, 1080, 134, 804, 145)
  g.save()
  g.translate(110, 86)
  g.transform(1, 0, -0.17, 1, 0, 0)
  g.beginPath()
  g.arc(0, 0, 45, 0.08 * Math.PI, 1.82 * Math.PI)
  g.strokeStyle = fire
  g.lineWidth = 13
  g.stroke()
  poly(cream, -1, -34, 23, -34, 5, -8, 29, -8, -15, 39, -5, 7, -28, 7)
  box(ink, -57, -17, 19, 9)
  box(ink, -60, 4, 21, 9)
  box(fire, -79, -17, 30, 7)
  box(fire, -66, 4, 17, 7)
  g.restore()
  text('下班拳馆', 178, 119, 84, '#902000', 370, sans, 0.15, false, 3)
  text('下班拳馆', 175, 113, 84, cream, 370, sans, 0.15, false, 2)
  text('CLOCK', 553, 72, 42, fire, 175, heavy, 0.19, false, 1)
  text('OUT', 549, 112, 46, fire, 156, heavy, 0.19, false, 1)
  stripes(670, 80, 3, 8, 30, 6, fire)
  text(invite ? '擂台邀请' : '拳赛战报', 789, 88, 45, mint, 227, sans, 0.12)
  stripes(803, 100, 14, 10, 7, 5, '#207479')

  const round = String(index + 1).padStart(2, '0')
  g.save()
  g.translate(60, 839)
  g.rotate(-0.045)
  poly(mint, 3, -153, 208, -153, 193, -105, -11, -105)
  text('第 ' + round + ' 关', 19, -117, 34, ink, 157, sans, 0.12)
  stripes(221, -153, 3, 12, 48, 8, mint)
  text('VS', -10, 0, 87, fire, 122, heavy, 0.21, false, 4)
  text(title, 144, 6, 104, '#1a3342', 480, sans, 0.15, false, 3)
  text(title, 140, 0, 104, cream, 480, sans, 0.15, false, 2)
  g.restore()

  // Sloping ticket edge. The rank seal straddles the photograph and score strip.
  poly(ink, 0, 912, W, 842, W, H, 0, H)
  poly(grad(0, 0, 960, 0, fire, '#ff8d37', fire), 0, 898, W, 827, W, 842, 0, 916)
  poly(cream, 0, 923, 670, 877, 0, 930)
  g.save()
  g.translate(867, 763)
  g.rotate(0.11)
  function seal(r, c) {
    const pts = []
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * tau) / 8
      pts.push(r * Math.cos(a), r * Math.sin(a))
    }
    poly(c, ...pts)
  }
  const gold = grade === 'S',
    hero = grade === 'B' ? mint : fire
  g.save()
  g.translate(4, 13)
  seal(158, '#01030adc')
  g.restore()
  seal(160, ink)
  seal(154, hero)
  seal(143, ink)
  seal(136, hero)
  seal(134, ink)
  if (invite) {
    text('ROUND', 0, -55, 33, cream, 164, heavy, 0.1, true)
    text(round, -4, 75, 152, mint, 185, heavy, 0.1, true, 4)
  } else {
    text('R A N K', -2, -77, 28, hero, 162, heavy, 0.1, true, 1)
    const metal = grad(0, -126, 0, 5, gold ? '#ffffb6' : cream, gold ? '#ffba26' : hero, gold ? fire : hero)
    text(grade, -3, 71, 178, hero, 165, heavy, 0.14, true, 6)
    text(grade, -7, 64, 178, metal, 165, heavy, 0.14, true, 3)
    const stars = gold ? 3 : grade === 'A' ? 2 : 1
    for (let i = 0; i < stars; i++) star(40 * (i - (stars - 1) / 2), 99, 15, gold ? '#ffc349' : hero)
  }
  g.restore()

  if (invite) {
    text('本场挑战', 62, 1016, 38, mint, 195, sans, 0.08)
    stripes(287, 984, 6, 12, 32, 8, mint)
    text(challenge, 53, 1163, 103, fire, 595, sans, 0.13, false, 2)
    line('#36424f', 2, 63, 1229, 666, 1229)
    text('双指格挡，双拳一起上！', 60, 1324, 50, cream, 594, sans, 0.075)
  } else {
    // Scoreboard.
    text('本场得分', 62, 1016, 38, cream, 195, sans, 0.08)
    line('#36424f', 2, 251, 1002, 666, 1002)
    stripes(632, 993, 3, 9, 18, 6, mint)
    const score = numeral(points)
    const orange = grad(0, -135, 0, 18, '#ffb542', '#ff8629', '#ff5617')
    text(score, 52, 1181, 176, '#722313', 583, heavy, 0.15, false, 5)
    text(score, 49, 1174, 176, orange, 583, heavy, 0.15, false, 4)
    line('#36424f', 2, 63, 1229, 666, 1229)
    function metric(x, value, zh, en) {
      text(numeral(value), x, 1331, 91, mint, 112, heavy, 0.12, false, 2)
      text(zh, x + 130, 1297, 32, cream, 134, sans)
      text(en, x + 130, 1331, 23, '#93a7b5', 137, heavy)
    }
    metric(60, best, '最高连击', 'COMBO')
    metric(383, counters, '成功反击', 'COUNTER')
    line('#36424f', 3, 357, 1265, 357, 1334)
  }
  line('#3f4953', 2, 62, 1385, 638, 1385)
  stripes(637, 1374, 23, 11, 22, 6, fire)
  poly(fire, 0, 1374, 61, 1374, 50, 1396, 0, 1396)
  // An integer module grid and four-module quiet zone keep the printed QR readable.
  const code = qr(String(url), { ecc: 'M', border: 4 })
  const pitch = Math.floor(278 / code.size)
  const originX = 868 - Math.floor((code.size * pitch) / 2)
  const originY = 1117 - Math.floor((code.size * pitch) / 2)
  box('#fff9e9', 722, 971, 292, 292)
  box(fire, 722, 1263, 292, 78)
  text('扫码来战', 834, 1317, 40, ink, 177, sans, 0.09, true, 1)
  for (let x = 937; x <= 961; x += 24)
    poly(ink, x, 1287, x + 14, 1287, x + 28, 1302, x + 14, 1317, x, 1317, x + 14, 1302)
  code.data.forEach((row, j) =>
    row.forEach((on, i) => {
      if (on) box('#060b13', originX + i * pitch, originY + j * pitch, pitch, pitch)
    }),
  )
  return card
}
