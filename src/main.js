import { Guard } from './guard.js'
import { Ring } from './ring.js'
import { Impact } from './impact.js'
import { Match, stages, lineup, gloves, gesture, punches, clamp, rating } from './fight.js'
import { poster } from './report.js'
const $ = (s) => document.querySelector(s),
  txt = (s, v) => {
    const el = $(s)
    if (el.textContent !== String(v)) el.textContent = v
  }
const game = $('#game'),
  canvas = $('#ring'),
  sheet = $('#sheet'),
  audio = new Impact(),
  guard = new Guard()
const theme = new Audio('art/overtime.mp3')
theme.loop = true
theme.volume = 0.19
let lives = 3,
  failed = false,
  dodgeTime = 0,
  dodgeSide = 1,
  lastDodge = -10
function sidestep(s) {
  if (!m || m.dead || sheet.open || (m.time - lastDodge < 0.69 && m.running)) return
  trigger()
  lastDodge = m.time
  dodgeTime = 0.44
  dodgeSide = s
  guard.cancelTouch()
  syncGuard()
  audio.play('dodge', 0.85, s * 0.7)
}
const key = 'clockout-v1'
const def = {
  stage: 0,
  glove: 0,
  muted: false,
  marks: Array(18).fill(0),
  best: Array(18).fill(0),
  endless: 0,
  memo: '',
}
let store = def
try {
  const p = JSON.parse(localStorage.getItem(key))
  if (p && p.best?.length === 18 && p.marks?.length === 18) store = { ...def, ...p }
} catch {}
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(store))
  } catch {
    toast('存档不可用，成绩仅本次有效')
  }
}
const total = () => store.marks.filter(Boolean).length
const stage = (n) => String(n + 1).padStart(2, '0')
const url = 'https://jevonscode.github.io/clockout-club/'
let ring,
  m,
  state = 'idle',
  intents = new Map(),
  blocking = false,
  pending = [],
  side = -1,
  view = '',
  prev = '',
  picture,
  finishImage,
  link,
  title,
  toastTimer,
  flash = 0,
  hitRed = false,
  paused = false,
  wave = 0,
  marathon = false,
  series = 0,
  clock = 0,
  delay = 0,
  last = 0,
  counterHint = false
const qs = new URLSearchParams(location.search)
const target = clamp(Number(qs.get('score')) || 0, 0, 99999999)
function toast(t, ms = 1450) {
  clearTimeout(toastTimer)
  txt('#toast', t)
  toastTimer = setTimeout(() => txt('#toast', ''), ms)
}
function sound() {
  audio.mute(store.muted)
  $('#sound').innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z ' +
    (store.muted ? 'M16 9l6 6m0-6-6 6' : 'M16 8q4 4 0 8M19 5q7 7 0 14') +
    '"/></svg>'
  $('#sound').setAttribute('aria-pressed', String(!store.muted))
}
function trigger() {
  audio.unlock()
  if (theme.paused && !store.muted) theme.play().catch(() => {})
}
const b = (id, label, style = '', attrs = '') =>
  '<button id="' + id + '" class="' + style + '" ' + attrs + '>' + label + '</button>'
const row = (...els) => '<div class="row">' + els.join('') + '</div>'
function open(name, heading, content) {
  view = name
  resetInput()
  pending = []
  txt('#hold', '')
  toast('')
  sheet.innerHTML = b('close', '×', '', 'aria-label="关闭"') + '<h2>' + heading + '</h2>' + content
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
}
function close() {
  if (view === 'share' && prev === 'result') {
    endScreen()
    return
  }
  if (view === 'result') {
    start(m.i, marathon)
    return
  }
  if (state === 'end') {
    endScreen()
    return
  }
  view = ''
  sheet.close()
  last = performance.now()
}
function start(i, infinite = false, count = 0) {
  if (sheet.open) sheet.close()
  if (!infinite || !count) series = 0
  if (!count) lives = 3
  dodgeTime = 0
  lastDodge = -10
  failed = false
  marathon = infinite
  wave = count
  view = ''
  prev = ''
  state = 'idle'
  pending = []
  resetInput()
  side = -1
  m = new Match(i, store.glove, wave)
  if (!infinite) {
    store.stage = i
    save()
  }
  title = lineup[m.i][0]
  ring.set(m, store.memo || lineup[m.i][1])
  picture = ring.picture()
  counterHint = false
  flash = 0
  delay = 0
  txt('#enemy', title)
  txt('#round', infinite ? '∞ ' + (count + 1) : 'R ' + stage(i))
  txt('#ko', '')
  txt('#warning', '')
  txt('#hold', '')
  txt(
    '#tip',
    infinite
      ? '三格体力 · 挡住攻击或下滑闪避'
      : target && i === Number(qs.get('round')) - 1
        ? '好友挑战 · 超过 ' + target + ' 分'
        : !i
          ? '单指直拳　双指格挡　上划勾拳'
          : lineup[m.i][2],
  )
  $('#float').replaceChildren()
  toast('')
  hud()
  if (infinite && count) {
    state = 'fight'
    m.begin()
  }
  last = performance.now()
}
function note() {
  open(
    'memo',
    '今天想打飞什么？',
    '<p>写在它胸前，几拳就打飞。最多八个字，只存在这台设备上。分享海报不会带上你写的内容。</p><input id="memo" maxlength="8" placeholder="' +
      lineup[m.i][1] +
      '">' +
      row(b('clear', '重写'), b('saveNote', '贴上去', 'primary')),
  )
  $('#memo').value = store.memo
  $('#memo').focus()
  $('#memo').select()
}
function menu() {
  const n = total()
  open(
    'menu',
    '拳馆休息区',
    '<small>已击破 ' +
      n +
      ' / 18　·　无尽纪录 ' +
      store.endless +
      '</small>' +
      row(b('resume', '回到拳台', 'primary'), b('help', '招式表'), b('share', '分享')) +
      row(b('noteEdit', '烦心事'), b('closet', '换拳套'), b('endless', '无尽擂台')) +
      stages
        .map(
          (v, i) =>
            '<h3>0' +
            (i + 1) +
            '　' +
            v +
            '</h3><div class="grid">' +
            lineup
              .slice(i * 6, i * 6 + 6)
              .map(([name], k) => {
                const j = i * 6 + k
                return b(
                  'stage' + j,
                  '<small>' +
                    stage(j) +
                    '　' +
                    rating(store.marks[j]) +
                    '</small>' +
                    name +
                    '<small>' +
                    (store.best[j] || '挑战') +
                    '</small>',
                  m.i === j ? 'chosen' : '',
                  'data-stage="' + (j + 1) + '"',
                )
              })
              .join('') +
            '</div>',
        )
        .join(''),
  )
}
function closet() {
  open(
    'closet',
    '更衣室',
    '<p>击破不同对手，解锁带专属效果的拳套。换拳套后会重新开始这一场。</p>' +
      gloves
        .map(
          ({ name, desc, cost, c }, i) =>
            '<div class="row">' +
            b(
              'glove' + i,
              '<span style="display:inline-block;background:#' +
                c.toString(16).padStart(6, '0') +
                ';width:18px;height:18px;border-radius:6px"></span>' +
                name +
                ' <small>' +
                (cost > total() ? '击破 ' + cost + ' 种对手解锁' : desc) +
                '</small>',
              i === store.glove ? 'chosen' : '',
              cost > total() ? 'disabled' : '',
            ) +
            '</div>',
        )
        .join('') +
      row(b('back', '返回')),
  )
}
function help() {
  open(
    'help',
    '出拳有讲究',
    '<p>双指同时轻点拳台，立即格挡。按住左下角按钮可以持续防守。双指一起滑动能同时出拳，长按后松开能打双重拳。也可以一手蓄力、一手打。瞄准机头或机身，点按直拳，横滑摆拳，上划上勾拳。按住蓄力再松开打重拳，打到空处会断连。怒气满时按下班拳。</p><p>上勾和重拳可破防。第三场起，等提示变成「反击」再出拳，或按住格挡、向下滑闪避。普通场挨打只会断连，无尽擂台三格体力用完就结算。</p><p>一星击倒，二星与三星分别看连击和本场任务。当前目标为 ' +
      (6 + m.act * 3) +
      ' 连击、' +
      m.task[0] +
      '。</p><p>键盘 A / D 直拳，Q / E 摆拳，W 上勾，长按 F 蓄力，S 格挡，左右键闪避，空格下班拳。Esc 暂停。</p>' +
      row(b('back', '返回'), b('resume', '开打', 'primary')),
  )
}
function settle() {
  state = 'end'
  hud()
  series += m.points
  const n = total()
  if (marathon) store.endless = Math.max(store.endless, series)
  else {
    store.best[m.i] = Math.max(m.points, store.best[m.i])
    store.marks[m.i] = Math.max(m.grade, store.marks[m.i])
  }
  m.reward = gloves.find((g) => g.cost > n && g.cost <= total())
  save()
  endScreen()
}
function endScreen() {
  const label = failed
    ? '收工 · 连胜 ' + wave + ' 场'
    : marathon
      ? '无尽 · ' + (wave + 1) + ' 连胜'
      : total() === 18
        ? '全员下班！'
        : title + ' · 已拆解'
  open(
    'result',
    label,
    '<div class="final"><b class="rating">' +
      (failed ? 'KO' : rating(m.grade)) +
      '</b><div><small>' +
      (marathon ? '连续得分' : '本场得分') +
      '</small><br><b class="big">' +
      (marathon ? series : m.points).toLocaleString() +
      '</b></div></div><p>最高 ' +
      m.best +
      ' 连击　·　反击 ' +
      m.counters +
      '　·　破防 ' +
      m.breaks +
      '<br>' +
      m.hits +
      ' 拳　·　' +
      m.time.toFixed(1) +
      ' 秒　·　下班拳 ' +
      m.supers +
      ' 次</p>' +
      '<small>' +
      (failed
        ? '体力用完了 · 无尽纪录 ' + store.endless
        : m.reward
          ? '解锁拳套 · ' + m.reward.name
          : target && m.i === Number(qs.get('round')) - 1
            ? m.points > target
              ? '赢了好友挑战！'
              : '好友纪录 ' + target
            : m.grade === 3
              ? '三颗星都拿到了！'
              : m.best < 6 + m.act * 3
                ? '下个目标 · 打出 ' + (6 + m.act * 3) + ' 连击'
                : '下个目标 · ' + m.task[0]) +
      '</small>' +
      (failed
        ? row(b('retry', '再开一局', 'primary'))
        : row(
            b('retry', '再打一次'),
            b('share', '分享战报'),
            b('next', marathon ? '下一波' : m.i === 17 ? '无尽擂台' : '下一场', 'primary'),
          )) +
      row(b('back', '拳馆菜单'), b('closet', '换拳套')),
  )
}
function share() {
  const final = state === 'end' && !failed
  prev = view
  link = url + '?round=' + (m.i + 1) + (final ? '&score=' + m.points : '')
  if (final)
    finishImage = poster({
      picture,
      title,
      index: m.i,
      points: m.points,
      best: m.best,
      counters: m.counters,
      grade: rating(m.grade),
      url: link,
    }).toDataURL()
  open(
    'share',
    final ? '战报出炉' : '约一场拳',
    (final
      ? '<img id="poster" src="' + finishImage + '" alt="下班拳馆个人战报">'
      : '<p>把「' + title + '」这一场分享给朋友，个人便签不会发出去。</p>') +
      row(
        b('copy', '复制链接', 'primary'),
        final ? b('download', '存海报') : '',
        navigator.share ? b('native', '系统分享') : '',
      ),
  )
}
sheet.addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})
sheet.addEventListener('click', async (e) => {
  const el = e.target.closest('button')
  if (!el) return
  trigger()
  const id = el.id
  audio.play('tap', 0.4)
  if (id === 'close') close()
  else if (id === 'resume') {
    view = ''
    sheet.close()
    last = performance.now()
    if (state === 'end') start(m.i)
  } else if (id === 'back') menu()
  else if (id.startsWith('stage')) start(+el.dataset.stage - 1)
  else if (id === 'endless') start(m.i, true)
  else if (id === 'next') {
    audio.play('bell')
    start((m.i + 1) % 18, marathon || m.i === 17, marathon ? wave + 1 : 0)
  } else if (id === 'retry') start(m.i, marathon)
  else if (id === 'closet') closet()
  else if (id.startsWith('glove')) {
    store.glove = +id.slice(5)
    save()
    start(m.i, marathon)
  } else if (id === 'help') help()
  else if (id === 'noteEdit') note()
  else if (id === 'clear') {
    $('#memo').value = ''
    $('#memo').focus()
  } else if (id === 'saveNote') {
    store.memo = $('#memo').value.trim().slice(0, 8)
    save()
    ring.label(store.memo || lineup[m.i][1])
    close()
  } else if (id === 'share') share()
  else if (id === 'download') {
    const a = document.createElement('a')
    a.href = finishImage
    a.download = '下班拳馆-' + stage(m.i) + '.png'
    a.click()
  } else if (id === 'copy') {
    try {
      await navigator.clipboard.writeText(link)
      el.textContent = '已复制'
    } catch {
      if (!$('#url')) sheet.insertAdjacentHTML('beforeend', '<p>长按复制链接</p><input id="url" readonly>')
      $('#url').value = link
      $('#url').select()
    }
  } else if (id === 'native') {
    try {
      await navigator.share({
        title: '下班拳馆',
        text: '来打一场「' + title + '」' + (state === 'end' ? '，能超过我的 ' + m.points + ' 分吗？' : '！'),
        url: link,
      })
    } catch (e) {
      if (e.name !== 'AbortError') $('#copy').click()
    }
  }
})
let guardedAt = -10
function resetInput() {
  intents.clear()
  guard.reset()
  syncGuard()
}
function syncGuard(now = performance.now()) {
  const active = guard.update(now)
  if (blocking === active) return
  if (active) guardedAt = m.time
  blocking = active
  $('#guard').classList.toggle('on', active)
  $('#guard').setAttribute('aria-pressed', String(active))
}
function hud() {
  const ratio = m.hp / m.max
  const info = {
    stage: m.i + 1,
    hp: m.hp,
    max: m.max,
    charge: m.charge,
    streak: m.streak,
    hits: m.hits,
    counters: m.counters,
    breaks: m.breaks,
    blocks: m.blocks,
    state,
    warning: m.warning.toFixed(2),
    guarding: +m.guarding,
  }
  for (let k in info) if (game.dataset[k] !== String(info[k])) game.dataset[k] = info[k]
  txt('#percent', Math.ceil(ratio * 100) + '%')
  $('#bar u').style.transform = 'scaleX(' + ratio + ')'
  $('#bar').classList.toggle('critical', ratio < 0.28)
  txt('#score b', String(m.points).padStart(5, '0'))
  txt('#score small', marathon ? '体力 ' + lives + '/3' : '得分')
  txt('#round', marathon ? '♥ ' + lives : 'R ' + stage(m.i))
  txt('#armor', m.armor > m.phase ? '护甲 ' + (m.armor - m.phase) + ' / ' + m.armor : '')
  $('#super').classList.toggle('full', m.charge >= 100)
  $('#super i').style.transform = 'scaleX(' + m.charge / 100 + ')'
  txt('#super span', m.charge >= 100 ? 'GO!' : m.charge + '%')
  if (m.streak < 2) txt('#combo', '')
  else if ($('#combo b')?.textContent !== String(m.streak))
    $('#combo').innerHTML = '<b>' + m.streak + '</b>连击'
  const warn = m.warning
  if (warn > 0 && !counterHint) {
    audio.play('alert', 0.42)
    counterHint = true
  }
  if (!warn) counterHint = false
  txt(
    '#warning',
    warn > 0
      ? warn > 0.52
        ? '反击！'
        : '双指点按格挡'
      : m.perfect > 0
        ? '快反击！'
        : m.guarding
          ? '上划破防'
          : '',
  )
  $('#warning').style.background = warn
    ? 'linear-gradient(to right,#f74d20 ' + Math.round(warn * 100) + '%,#791530 0)'
    : '#124956'
}
function fly(a, res) {
  let div = document.createElement('div')
  div.innerHTML =
    '<small>' +
    (res.sheared
      ? '装甲碎裂'
      : res.fault ||
        (res.counter ? '完美反击' : res.crush ? '破防！' : res.deflect ? '被挡住' : punches[a.kind])) +
    '</small>−' +
    res.dmg
  div.style.left = clamp(50 + (100 * a.x) / ring.view.w + 14 * a.side, 15, 85) + '%'
  div.style.top = clamp(46 - (100 * a.y) / ring.view.h, 32, 63) + '%'
  $('#float').append(div)
  setTimeout(() => div.remove(), 700)
}
function connect(a) {
  a.where = ring.rival.root.position.clone()
  // Key controls aim down a lane. A lateral dodge or a recoiling rival can
  // pull that lane outside the hitbox before the glove gets there.
  if (a.aim === null) {
    const dx = a.x + 0.48 * ring.lean - a.where.x
    a.x = clamp(dx, -1.2, 1.2)
    a.aim = Math.abs(dx) > 1.15 ? 0 : 1 - 0.21 * Math.abs(dx)
  }
  const res = m.punch(a.kind, a.side, a.aim, a.hold)
  a.result = res
  if (!res) return
  if (res.miss) {
    toast('挥空了，瞄准机头', 640)
    return
  }
  const parts = ring.recoil(res, a.x, a.y)
  if (res.ult) toast('')
  audio.play(
    res.ko ? 'ko' : res.deflect ? 'guard' : res.counter ? 'counter' : 'smack',
    0.49 + 0.67 * res.force,
    a.side * 0.4,
  )
  if (parts) audio.play('break', res.ko ? 1 : 0.52)
  if (!res.ko) fly(a, res)
  if (navigator.vibrate && navigator.userActivation?.hasBeenActive && matchMedia('(pointer:coarse)').matches)
    navigator.vibrate(res.ko ? [32, 35, 57] : res.ult ? 32 : res.force > 0.5 ? 17 : 7)
  hitRed = false
  flash = res.ko ? 0.53 : res.ult ? 0.33 : 0.12 * res.force
  if (res.ko) {
    state = 'ko'
    txt('#ko', 'K.O.')
    pending = []
    delay = 1.76
    resetInput()
    toast('')
  } else if (m.charge === 100 && !m.supers && !m.aware) {
    toast('怒气已满 · 点亮下班拳', 1250)
    m.aware = true
  } else if (m.i === 0 && m.hits === 3) toast('按住蓄力，松开打重拳', 1200)
  hud()
}
function enqueue(kind, s, x = 0, y = 0, hold = 0, aim = 1) {
  if (!m || m.dead || sheet.open) return
  if (kind === 'super') {
    if (m.charge < 100) {
      toast('连续出拳攒怒气', 900)
      return
    }
    pending = []
  }
  guard.cancelTouch()
  syncGuard()
  // Buffer the next strike per glove. A super uses both hands.
  if (kind !== 'super') {
    const queue = pending.filter(a => a.side === s && a.kind !== 'super')
    if (queue.length >= 2) pending.splice(pending.indexOf(queue[0]), 1)
  }
  trigger()
  if (state === 'idle') {
    state = 'fight'
    m.begin()
    hud()
  }
  side = s
  pending.push({
    kind,
    side: s,
    x,
    y,
    hold,
    aim,
    dur: { jab: 0.226, hook: 0.28, up: 0.298, heavy: 0.357, super: 0.44 }[kind] * (m.g === 1 ? 0.9 : 1),
    t: 0,
  })
}
function aim(e) {
  return ring.target(e.clientX, e.clientY)
}
canvas.onpointerdown = (e) => {
  if (intents.size >= 2 || sheet.open || m.dead || e.button > 0) return
  e.preventDefault()
  trigger()
  canvas.setPointerCapture(e.pointerId)
  const other = intents.values().next().value
  if (other) other.paired = true
  const hand = {
    touch: e.pointerType === 'touch',
    paired: !!other,
    id: e.pointerId,
    pt: aim(e),
    x: e.clientX,
    y: e.clientY,
    t: e.timeStamp,
    side: other ? -other.side : e.clientX < innerWidth * 0.48 ? -1 : e.clientX > innerWidth * 0.52 ? 1 : -side,
  }
  intents.set(e.pointerId, hand)
  guard.touch(other, hand)
  syncGuard(hand.t)
}
function trackMotion(e) {
  const a = intents.get(e.pointerId)
  if (!a?.touch || a.moved) return
  if (Math.hypot(e.clientX - a.x, e.clientY - a.y) > 18) {
    a.moved = true
    syncGuard(e.timeStamp)
  }
}
canvas.onpointermove = trackMotion
canvas.onpointerup = (e) => {
  const a = intents.get(e.pointerId)
  if (!a) return
  trackMotion(e)
  syncGuard(e.timeStamp)
  if (guard.consume(intents)) return
  intents.delete(e.pointerId)
  const dx = e.clientX - a.x,
    dy = e.clientY - a.y,
    h = (e.timeStamp - a.t) / 1000
  const kind = gesture(dx, dy, h, Math.min(innerWidth, innerHeight))
  if (dy > 42 && dy > Math.abs(dx) * 1.1 && h < 0.56) {
    sidestep(a.x < innerWidth / 2 ? -1 : 1)
    return
  }
  const end = aim(e)
  const p = kind === 'hook' || kind === 'up' ? a.pt.clone().lerp(end, 0.6) : a.pt
  if (Math.abs(p.x) > 1.84 || p.y > 1.3 || p.y < -2.15) {
    enqueue(kind, a.side, clamp(p.x, -1.5, 1.5), clamp(p.y, -1.5, 1.15), h, 0)
    return
  }
  const x = clamp(p.x, -0.94, 0.94),
    y = clamp(p.y, -0.97, 0.58)
  enqueue(
    kind,
    kind === 'hook' && !a.paired ? -Math.sign(dx) : a.side,
    x,
    y,
    h,
    Math.max(0.23, 1 - clamp(Math.hypot(p.x - x, p.y - y))),
  )
}
canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
  if (!intents.has(e.pointerId)) return
  if (guard.consume(intents)) guard.cancelTouch()
  else intents.delete(e.pointerId)
  syncGuard()
}
canvas.oncontextmenu = (e) => e.preventDefault()
$('#sound').onclick = () => {
  store.muted = !store.muted
  sound()
  if (store.muted) theme.pause()
  else trigger()
  save()
  audio.play('tap')
}
$('#menu').onclick = () => {
  trigger()
  menu()
}
$('#note').onclick = () => {
  trigger()
  note()
}
$('#guard').onpointerdown = (e) => {
  trigger()
  e.currentTarget.setPointerCapture(e.pointerId)
  guard.buttons.add(e.pointerId)
  syncGuard()
}
$('#guard').onlostpointercapture = $('#guard').onpointerup = $('#guard').onpointercancel = (e) => {
  guard.buttons.delete(e.pointerId)
  syncGuard()
}
$('#super').onclick = () => enqueue('super', -side)
addEventListener('keydown', (e) => {
  if (!m || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
  if (sheet.open) {
    if (e.key === 'Enter' && $('#memo')) $('#saveNote').click()
    return
  }
  const k = e.code
  if (k === 'Escape') {
    menu()
    return
  }
  if (k === 'ArrowLeft' || k === 'ArrowRight') sidestep(k === 'ArrowLeft' ? -1 : 1)
  if (k === 'Space') {
    e.preventDefault()
    enqueue('super', -side)
  }
  if (k === 'KeyS') {
    trigger()
    guard.buttons.add('key')
    syncGuard()
  }
  if (k === 'KeyF' && !intents.size && !m.dead) {
    trigger()
    intents.set('key', { id: 'key', side: -side, t: performance.now() })
  }
  if (['KeyA', 'KeyD', 'KeyW', 'KeyQ', 'KeyE'].includes(k)) {
    const s = k === 'KeyW' ? -side : ['KeyA', 'KeyQ'].includes(k) ? -1 : 1
    enqueue(k === 'KeyW' ? 'up' : ['KeyQ', 'KeyE'].includes(k) ? 'hook' : 'jab', s, s * 0.37, -0.07, 0, null)
  }
})
addEventListener('keyup', (e) => {
  if (e.code === 'KeyS') {
    guard.buttons.delete('key')
    syncGuard()
  }
  if (e.code === 'KeyF' && intents.has('key')) {
    const a = intents.get('key')
    intents.delete('key')
    enqueue('heavy', a.side, 0, 0, (performance.now() - a.t) * 0.001, null)
  }
})
addEventListener('blur', () => {
  resetInput()
  pending = []
})
document.addEventListener('visibilitychange', () => {
  last = performance.now()
  if (document.hidden) {
    resetInput()
    theme.pause()
    if (state === 'fight' && !sheet.open) menu()
  }
})
addEventListener('resize', () => ring?.resize())
function frame(now) {
  requestAnimationFrame(frame)
  if (document.hidden || sheet.open) return
  const dt = Math.min(0.052, (now - last) / 1000)
  if (dt < 0.012) return
  last = now
  syncGuard(now)
  const holds = { '-1': 0, 1: 0 }
  const labels = []
  for (const a of intents.values()) {
    if (guard.pair) continue
    const h = (now - a.t) * 0.001
    holds[a.side] = clamp(h / 0.65)
    if (h <= 0.22) continue
    if (!a.began) audio.play('charge', 0.6, a.side * 0.4)
    a.began = true
    labels.push((a.side < 0 ? '左' : '右') + (h >= 0.62 ? '重拳 · 松开！' : '蓄力 ' + Math.round(h / 0.0062) + '%'))
  }
  txt('#hold', blocking && !labels.length ? '格挡' : labels.join('　'))
  for (let i = 0; i < pending.length;) {
    const act = pending[i]
    if (act.kind === 'super' && ring.swings.length) break
    if (ring.swings.some(a => a.kind === 'super' || a.side === act.side)) {
      i++
      continue
    }
    pending.splice(i, 1)
    ring.swings.push(act)
    audio.play('whoosh', act.kind === 'jab' ? 0.55 : 0.95, act.side * 0.55)
  }
  // Advance both hands on the same clock. The first impact's hitstop
  // must not delay the second glove until after this simulation frame.
  if (ring.hitstop <= 0) {
    for (const a of ring.swings) {
      a.t += dt
      if (!a.result && !m.dead && a.t >= a.dur * 0.4) connect(a)
    }
    if (ring.swings.length) ring.swings = ring.swings.filter(a =>
      a.t < a.dur && !(a.t > a.dur * 0.77 && pending.some(b => b.side === a.side || b.kind === 'super')))
  }
  if (state === 'fight') {
    const event = m.tick(ring.hitstop > 0 ? 0 : dt, blocking, dodgeTime > 0)
    if (event) {
      ring.attack = m.cycle % 2 === 0 ? 1 : -1
      ring.sway = event === 'stagger' ? 0.41 : 0.15
      if (event === 'block') guard.consume(intents)
      if (event === 'block' && m.time - guardedAt <= 0.24) {
        ring.slow = 0.68
        m.perfect = 1.6
        m.charge = Math.min(100, m.charge + 12)
        toast('极限格挡 · 反击！', 720)
      }
      audio.play(event === 'block' ? 'guard' : event === 'dodge' ? 'dodge' : 'smack', 0.8)
      hitRed = event === 'stagger'
      flash = 0.29
      if (event === 'dodge') toast('漂亮闪避！反击加成', 730)
      if (hitRed && marathon && --lives <= 0) {
        failed = true
        m.dead = true
        settle()
        return
      }
      if (hitRed) toast('被击中 · 连击中断', 560)
    }
  }
  if (state === 'ko' && (delay -= dt) <= 0) {
    settle()
    return
  }
  if (state === 'fight') hud()
  flash *= Math.exp(-dt * 14)
  $('#flash').style.opacity =
    flash < 0.005 ? 0 : flash * (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.26 : 1)
  $('#flash').style.background = hitRed ? '#ff2600' : '#fff4d2'
  dodgeTime = Math.max(0, dodgeTime - dt)
  ring.lean = dodgeSide * Math.sin((Math.PI * dodgeTime) / 0.44)
  ring.step(dt, blocking, holds)
  if (state === 'ko' && !m.captured && ring.kot > 0.39) {
    picture = ring.picture()
    m.captured = true
  }
}
async function init() {
  try {
    ring = new Ring(canvas)
    sound()
    await document.fonts.load('900 20px "Grain Sans"')
    const round = Number(qs.get('round'))
    start(Number.isInteger(round) && round > 0 && round < 19 ? round - 1 : clamp(store.stage, 0, 17))
    if (round) history.replaceState(null, '', location.pathname)
    $('#boot').hidden = true
    requestAnimationFrame(frame)
  } catch (e) {
    console.error(e)
    txt('#boot span', '无法打开拳台，请启用 WebGL 2 后重试')
  }
}
init()
