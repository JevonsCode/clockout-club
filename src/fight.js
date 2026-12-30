import { Overtime } from './overtime.js'
import { trials, advance, moves } from './trials.js'
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const stages = ['楼顶夜班', '熔断车间', '云端董事会']
export const palette = [
  { glow: 0x30f5e4, back: 0x08172d, side: 0xff4353, haze: 0x174462, tagline: 'NIGHT SHIFT' },
  { glow: 0xffb739, back: 0x240f1c, side: 0x58dbff, haze: 0x932d19, tagline: 'BURN OUT' },
  { glow: 0xeb72ff, back: 0x150f35, side: 0x2ffaff, haze: 0x50217e, tagline: 'LAST CALL' },
]
export const lineup = [
  ['蓝屏仔', '又未响应', '连击攒满怒气，打出下班拳'],
  ['卡纸怪', '再印一份', '横滑摆拳，拆掉两侧装甲'],
  ['闹钟精', '明早八点', '出现「反击」时出拳'],
  ['催命座机', '在吗在吗', '左右换手，追着移动的机头打'],
  ['碎纸兽', '白忙一场', '双臂合拢时，上划破防'],
  ['周一大王', '周一早会', '防住连击，找准时机反击'],
  ['弹窗风暴', '系统升级', '蓄力到金色，正面击穿护臂'],
  ['耗材刺客', '缺墨缺纸', '左右摆拳更容易让它失衡'],
  ['催更发条', '紧急需求', '闪红时抓反击，连续两次'],
  ['连环呼叫', '来个电话', '留意它突然的左右闪身'],
  ['方案粉碎机', '全部重来', '用上勾拳撬开防御'],
  ['加班总监', '今晚不走', '抓住反击再发动下班拳'],
  ['重启幽灵', '更新 99%', '它在闪躲，瞄准移动的屏幕'],
  ['合同巨兽', '再签一版', '用蓄力拳打穿护甲'],
  ['倒计时零号', '立刻马上', '最后一刻格挡，触发慢动作'],
  ['午夜专线', '临时拉会', '向下滑闪避，再追击'],
  ['年终黑洞', '进度清零', '上勾破防，摆拳追击'],
  ['终极星期一', '永不下班', '击破三段装甲，送它下班'],
]
export const gloves = [
  { name: '赤焰', desc: '均衡 · 连击额外蓄怒', cost: 0, c: 0xe2192b, h: 0xff4938, fx: 0xff8b39 },
  { name: '电弧', desc: '快拳 · 连击时间加长', cost: 3, c: 0x008fa9, h: 0x00eee4, fx: 0x58ffee },
  { name: '重锤', desc: '重拳 · 蓄力伤害加成', cost: 7, c: 0x37255c, h: 0xbb62ff, fx: 0xd98bff },
  { name: '鎏金', desc: '反击 · 反击伤害加成', cost: 12, c: 0xd67d0e, h: 0xffde67, fx: 0xfbef77 },
  { name: '星核', desc: '爆发 · 下班拳双倍冲击', cost: 18, c: 0x193460, h: 0x8cdcff, fx: 0x81cfff },
]
export const rating = (n) => (n >= 3 ? 'S' : n === 2 ? 'A' : n === 1 ? 'B' : '—')
export const punches = { jab: '直拳', hook: '摆拳', up: '上勾', heavy: '重拳', super: '下班拳' }
export function gesture(dx, dy, hold, span) {
  const dist = Math.hypot(dx, dy)
  if (hold > 0.38 && dist < span * 0.22) return 'heavy'
  if (dist > Math.min(45, span * 0.078))
    return Math.abs(dy) > Math.abs(dx) * 0.8 ? (dy < 0 ? 'up' : 'heavy') : 'hook'
  return 'jab'
}
export class Match {
  constructor(i, glove = 0, wave = 0, endless = false, remaining = 3) {
    this.endless = endless
    this.capacity = endless ? 3 : 100
    this.health = endless ? remaining : this.capacity
    this.damage = endless ? 1 : i < 2 ? 14 : 18 + Math.floor(i / 6) * 4 + (i % 6 === 5 ? 3 : 0)
    this.taken = 0
    this.i = i
    this.trial = trials[i]
    this.extra = new Overtime(i)
    this.progress = 0
    this.g = glove
    this.wave = wave
    this.act = Math.floor(i / 6)
    this.kind = i % 6
    this.max = 315 + i * 44 + (this.kind === 5 ? 215 : 0) + Math.min(440, wave * 40)
    this.dodges = this.misses = this.braces = this.reversals = this.pairs = this.offBalance = this.phase = 0
    this.armor = this.kind === 5 ? this.act + 1 : 0
    this.hp = this.max
    this.streak =
      this.best =
      this.points =
      this.charge =
      this.counters =
      this.hits =
      this.breaks =
      this.blocks =
      this.supers =
      this.time =
        0
    this.dead = false
    this.last = -10
    this.repeat = 0
    this.lastKind = ''
    this.lastSide = 0
    this.clock = 0
    this.cycle = 0
    this.stun = 0
    this.perfect = 0
    this.running = false
    this.seen = new Set()
  }
  get lost() {
    return this.health === 0
  }
  get over() {
    return this.dead || this.lost
  }
  get warning() {
    return this.clock > 0 ? 0 : clamp(-this.clock / this.window)
  }
  get window() {
    return 0.96 - 0.105 * this.act - (this.kind === 2 ? 0.09 : 0)
  }
  get guarding() {
    return this.i >= 4 && this.clock > 0.32 && this.clock < 1.37 + this.act * 0.13 && this.stun <= 0
  }
  get task() {
    return [
      this.trial.steps.map((step) => moves[step]).join(' → '),
      this.progress === this.trial.steps.length,
    ]
  }
  get grade() {
    return 1 + Number(this.best >= 6 + this.act * 3) + Number(this.task[1])
  }
  get comboLife() {
    return this.g === 1 ? 1.8 : 1.15
  }
  resetAttack() {
    this.clock = Math.max(
      1.52,
      3.14 -
        this.act * 0.4 -
        (this.kind === 2 ? 0.68 : 0) -
        (this.kind === 5 ? 0.32 : 0) -
        ((0.3 * this.cycle) % 0.48) -
        this.phase * 0.14,
    )
    this.cycle++
  }
  begin() {
    if (!this.running) {
      this.running = true
      this.resetAttack()
    }
  }
  tick(dt, blocking, dodging = false) {
    if (!this.running || this.over) return ''
    this.time += dt
    this.extra.tick(this)
    this.stun -= dt
    this.perfect -= dt
    this.offBalance -= dt
    if (this.time - this.last > this.comboLife) this.streak = 0
    if (this.stun > 0) return ''
    this.clock -= dt
    if (this.warning < 1) return ''
    this.resetAttack()
    if (dodging) {
      this.dodges++
      this.perfect = 1.18
      this.stun = 0.76
      this.charge = Math.min(100, this.charge + 28)
      advance(this, 'dodge')
      return 'dodge'
    }
    if (blocking) {
      this.blocks++
      this.perfect = 1
      this.stun = 0.54
      this.charge = Math.min(100, this.charge + 18)
      advance(this, 'block')
      return 'block'
    }
    this.streak = this.braces = 0
    this.charge = Math.max(0, this.charge - 8)
    this.taken++
    this.health = Math.max(0, this.health - this.damage)
    return 'stagger'
  }
  punch(kind, side, aim = 1, hold = 0) {
    if (this.over || (kind === 'super' && this.charge < 100)) return
    this.begin()
    if (aim <= 0 && kind !== 'super') {
      this.misses++
      this.streak = 0
      return { miss: true, dmg: 0, side, kind }
    }
    const ult = kind === 'super',
      hard = kind === 'heavy',
      defended = this.perfect > 0,
      predictable = this.i >= 2 && kind === 'jab' && this.lastKind === kind && this.repeat >= 2,
      counter = defended || (this.warning >= 0.52 && !predictable)
    // Only the first connecting punch after actual defense restores health.
    const heal = defended && !this.endless ? Math.min(8, this.capacity - this.health) : 0
    this.health += heal
    const guard = this.guarding,
      crush = guard && (hard || kind === 'up' || ult),
      deflect = guard && !crush && !counter
    const varied = kind !== this.lastKind || this.lastSide !== side
    if (counter || crush || ult) {
      this.stun = ult ? 0.65 : 0.5
      this.perfect = 0
      if (counter) this.resetAttack()
      else if (crush) this.clock = 0.31
    }
    if (counter) {
      this.braces++
      this.reversals = Math.max(this.braces, this.reversals)
    }
    const pair =
      this.kind === 1 &&
      kind === 'hook' &&
      this.lastKind === 'hook' &&
      this.lastSide !== side &&
      !deflect &&
      this.time - this.last < 0.78
    if (pair) {
      this.pairs++
      this.stun = 0.67
      this.offBalance = 0.95
    }
    if (deflect) {
      this.streak = 0
    } else {
      this.seen.add(kind)
      this.streak++
      this.best = Math.max(this.best, this.streak)
      this.last = this.time
    }
    this.counters += Number(counter)
    this.breaks += Number(crush)
    this.hits++
    this.repeat = kind === this.lastKind ? this.repeat + 1 : 0
    this.lastKind = kind
    this.lastSide = side
    const base = { jab: 12, hook: 19, up: 22, heavy: 26 + clamp(hold) * 14, super: this.g === 4 ? 189 : 99 }[
      kind
    ]
    const boost = counter ? (this.g === 3 ? 2.8 : 2.1) : crush ? 1.65 : deflect ? 0.23 : 1
    const resist = this.repeat >= 3 && this.i >= 3 ? 0.77 : 1
    const fault = pair
      ? '失衡！'
      : this.kind === 2 && counter && this.braces % 2 === 0
        ? '双重反击'
        : this.kind === 4 && kind === 'up' && crush
          ? '卡齿破坏'
          : this.kind === 3 && varied && !deflect
            ? '换手追击'
            : ''
    const multiplier = pair
      ? 1.48
      : this.offBalance > 0
        ? 1.25
        : fault === '双重反击'
          ? 1.8
          : fault === '卡齿破坏'
            ? 1.45
            : fault === '换手追击'
              ? 1.18
              : 1
    const plate = this.armor && this.phase < this.armor && !counter && !hard && !crush && !ult ? 0.67 : 1
    let dmg = Math.max(
      1,
      Math.round(
        base *
          plate *
          multiplier *
          (ult
            ? 1
            : resist *
              boost *
              (hard && this.g === 2 ? 1.45 : 1) *
              (varied ? 1.12 : 1) *
              (0.74 + aim * 0.26) *
              (1 + Math.min(0.22, this.streak * 0.018))),
      ),
    )
    let sheared = false
    if (this.phase < this.armor) {
      const boundary = Math.floor((this.max * (this.armor - this.phase)) / (this.armor + 1))
      if (this.hp - dmg <= boundary) {
        dmg = this.hp - boundary
        this.phase++
        sheared = true
        this.stun = 0.38
        this.clock = 0.14
        this.perfect = 0
      }
    }
    this.hp = Math.max(0, this.hp - dmg)
    this.dead = this.hp === 0
    this.points += Math.floor(dmg * (10 + Math.min(35, this.streak))) + (counter ? 450 : crush ? 300 : 0)
    this.charge = ult
      ? 0
      : clamp(
          this.charge +
            (deflect ? 3 : 9 + (varied ? 4 : 0) + (counter || crush ? 17 : 0) + (this.g === 0 ? 2 : 0)),
          0,
          100,
        )
    if (ult) this.supers++
    advance(this, { side, kind, counter, crush, deflect, ult })
    if (this.dead) this.points += 1000 * this.grade
    return {
      dmg,
      heal,
      counter,
      crush,
      deflect,
      ult,
      kind,
      side,
      ko: this.dead,
      force: sheared ? 1 : clamp(dmg / 56, 0.19, 1),
      sheared,
      fault,
    }
  }
}
