// Triggered by damage thresholds, with extra waves in later matches. Two
// independent lanes keep a thumb on either side of the opponent's face.
const patterns = [
  ['P'],
  ['PP'],
  ['C'],
  ['GP'],
  ['PC'],
  ['PA', 'CG'],
  ['GC', 'AP'],
  ['PG', 'PP'],
  ['CA', 'GC'],
  ['AG', 'PC'],
  ['CP', 'GA'],
  ['AP', 'GG'],
  ['AC', 'GP'],
  ['GG', 'PA'],
  ['GA', 'CA'],
  ['PG', 'AC'],
  ['CA', 'PP'],
  ['AG', 'PC', 'GG'],
]
export const items = {
  P: ['加班单', '横扫退回', 'hook', '#ff9568'],
  C: ['咖啡', '上挑回血', 'up', '#58ffcb'],
  G: ['金工牌', '横扫加分', 'hook', '#ffda3e'],
  A: ['闹钟', '别碰！', null, '#ff3955'],
}
export function cue(type, m) {
  switch (type) {
    case 'C':
      return [
        '往上滑',
        !m.endless && m.health < m.capacity
          ? '回血 +' + Math.min(15, m.capacity - m.health)
          : m.charge < 100
            ? '补怒气'
            : '加 350 分',
      ]
    case 'G':
      return ['横着滑', '加 1000 分']
    case 'P':
      return ['横着滑', '打断来拳']
    case 'A':
      return ['别碰闹钟', '会扣怒气']
  }
}

export class Overtime {
  constructor(index) {
    this.seen = new Set()
    this.plan = patterns[index]
    this.duration = this.baseDuration = 3.35 - Math.floor(index / 6) * 0.37
    this.wave = this.collected = this.doubles = 0
    this.lanes = []
  }
  tick(m) {
    this.lanes = this.lanes.filter((o) => m.time - o.start < this.duration && !o.gone)
    const next = this.plan[this.wave]
    if (!next || this.lanes.length || m.time < (this.ready || 0) || m.over || m.warning || m.perfect > 0)
      return
    const trigger = this.plan.length === 3 ? [0.8, 0.55, 0.32] : [0.72, 0.36]
    if (m.hp > m.max * trigger[this.wave]) return
    // Give both thumbs a chance to react before the next wind-up.
    const demo = [...next].some((type) => !this.seen.has(type))
    for (const type of next) this.seen.add(type)
    this.duration = this.baseDuration + (demo ? 1.3 : 0)
    m.clock = Math.max(demo ? 2.65 : 1.55, m.clock)
    this.wave++
    this.ready = m.time + this.duration + 0.75
    this.lanes = [...next].map((type, i) => ({ type, side: i ? 1 : -1, start: m.time, demo }))
  }
  strike(m, o, move) {
    if (!o || o.gone || !this.lanes.includes(o) || m.over) return
    if (o.type !== 'A' && items[o.type][2] !== move) {
      return { tip: '从' + items[o.type][0] + '上' + cue(o.type, m)[0] + '，' + cue(o.type, m)[1] }
    }
    o.gone = true
    if (o.type === 'A') {
      const loss = Math.min(25, m.charge)
      m.charge -= loss
      m.streak = 0
      return { tip: loss ? '闹钟响了 · 怒气 −' + loss : '闹钟响了 · 连击中断', bad: true }
    }
    this.collected++
    const pair = this.last && this.last.side !== o.side && m.time - this.last.at <= 0.45
    this.last = { side: o.side, at: m.time }
    const pts = o.type === 'G' ? 1000 : 350
    m.points += pts
    let tip = '打卡成功 +' + pts
    if (o.type === 'C') {
      const heal = m.endless ? 0 : Math.min(15, m.capacity - m.health)
      m.health += heal
      if (!heal) m.charge = Math.min(100, m.charge + 30)
      tip = heal ? '续一杯 · 回血 +' + heal : '咖啡提神 · +350 分'
    }
    if (o.type === 'P') {
      if (m.clock <= 0) m.resetAttack()
      m.stun = Math.max(m.stun, 1.35)
      m.charge = Math.min(100, m.charge + 20)
      tip = '退回加班单 · 对手眩晕'
    }
    if (pair) {
      this.doubles++
      m.points += 2000
      tip = '双手打卡！额外 +2000'
    }
    return { tip, pair }
  }
}
