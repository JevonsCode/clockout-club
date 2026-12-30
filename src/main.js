import { duration, contact } from './strike.js'
import { jobs, ticket, take, jobFor } from './jobs.js'
import { moves } from './trials.js'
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
let dodgeTime = 0,
  dodgeSide = 1,
  lastDodge = -10
function sidestep(s) {
  if (!m || m.over || sheet.open || (m.time - lastDodge < 0.69 && m.running)) return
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
  memoOn: true,
  job: null,
  cursors: {},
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
  shareFile,
  shareHeading,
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
  sheet.dataset.view = name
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
  if ((view === 'jobs' || view === 'memo') && !store.job) {
    if (store.memo) store.job = m.choice.job.id
    else take(store, m.choice)
    save()
  }
  if (view === 'share' && prev === 'menu') {
    menu()
    return
  }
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
  dodgeTime = 0
  lastDodge = -10
  marathon = infinite
  wave = count
  view = ''
  prev = ''
  state = 'idle'
  pending = []
  resetInput()
  side = -1
  const seenItems = m?.extra.seen
  m = new Match(i, store.glove, wave, infinite, count ? m.health : 3)
  if (seenItems) m.extra.seen = seenItems
  if (!infinite) store.stage = i
  title = lineup[m.i][0]
  const chosen = ticket(store)
  if ((store.job || ring.rival) && !(store.memo && store.memoOn)) take(store, chosen)
  save()
  applyTicket(chosen, true)
  game.style.setProperty('--accent', m.trial.color)
  game.classList.remove('bonus')
  picture = ring.picture()
  counterHint = false
  flash = 0
  $('#flash').style.opacity = 0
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
          ? '点按直拳 · 双指格挡 · 上划勾拳'
          : lineup[m.i][2],
  )
  $('#float').replaceChildren()
  toast('')
  hud()
  if (infinite && count) {
    state = 'fight'
    m.begin()
    hud()
  }
  last = performance.now()
}
let draft
function applyTicket(choice, init = false) {
  const written = store.memoOn && store.memo
  m.line = written || choice.line
  m.choice = choice
  m.reply = written ? '烦心事已打飞' : choice.job.reply
  txt('#note', (written ? '手写' : choice.job.name) + ' · ' + m.line + ' ↗')
  if (init) ring.set(m, m.line)
  else ring.label(m.line)
}
function preview() {
  for (const button of sheet.querySelectorAll('[data-job]')) {
    button.setAttribute('aria-pressed', button.dataset.job === draft.job.id)
  }
  txt('#quote', draft.line)
  txt('#retort', '打飞它  /  ' + draft.job.reply)
}
function note() {
  draft = m.choice
  open(
    'jobs',
    '今天干哪行？',
    '<div class="stamp">下班拳馆　/　CLOCK OUT</div>' +
      '<div class="slip"><div><strong id="quote" aria-live="polite"></strong><span id="retort"></span></div>' +
      b('reroll', '换一句') +
      '</div>' +
      '<div class="jobs">' +
      jobs.map((j) => b('job-' + j.id, j.name, '', 'data-job="' + j.id + '"')).join('') +
      '</div>' +
      '<p>每场换一句，职业和便签只存在本机。</p>' +
      row(b('write', store.memo ? '用手写便签' : '自己写'), b('pick', '贴上开打', 'primary')),
  )
  preview()
}
function writeNote() {
  open(
    'memo',
    '今天想打飞什么？',
    '<p>写在它胸前，几拳就打飞。最多八个字，只存在这台设备上。分享海报不会带上你写的内容。</p><input id="memo" maxlength="8" placeholder="' +
      draft.line +
      '">' +
      row(b('mode', full() ? '退出全屏' : '进入全屏'), b('mute', store.muted ? '打开声音' : '关闭声音')) +
      row(b('noteEdit', '选职业'), b('clear', '重写'), b('saveNote', '贴上去', 'primary')),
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
      row(b('noteEdit', '职业便签'), b('closet', '换拳套'), b('endless', '无尽擂台')) +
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
  const samples = ring.samples()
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
              '<img class="kit" alt="" src="' +
                samples[i] +
                '">' +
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
    '<p>双指同时轻点拳台，立即格挡。按住左下角按钮可以持续防守。双指一起滑动能同时出拳，长按后松开能打双重拳。也可以一手蓄力、一手打。瞄准机头或机身，点按直拳，横滑摆拳，上划上勾拳。按住蓄力再松开打重拳，打到空处会断连。怒气满时按下班拳。</p><p>上勾和重拳可破防。红条出现时双指格挡，或向下滑闪避。防住后马上还击，普通场回 8 点血。血量归零就输。第三场起连续直拳会被看穿，别忘了换招。无尽擂台只有三格，跨场保留，不能回血。</p><p>从道具上起手，横扫退回加班单、抢金工牌，上挑咖啡能回血，避开红闹钟。两手在 0.45 秒内都打中，额外加 2000 分。键盘 Z / X 处理左 / 右道具。</p><p>击倒得一星。达成连击目标、按顺序完成本关招式各加一星。完成招式还能加 1500 分、晕住对手、充满怒气。当前目标为 ' +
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
  else if (!m.lost) {
    store.best[m.i] = Math.max(m.points, store.best[m.i])
    store.marks[m.i] = Math.max(m.grade, store.marks[m.i])
  }
  m.reward = gloves.find((g) => g.cost > n && g.cost <= total())
  save()
  endScreen()
}
function endScreen() {
  const failed = m.lost
  const label = failed
    ? marathon
      ? '收工 · 连胜 ' + wave + ' 场'
      : '被击倒了'
    : marathon
      ? '无尽 · ' + (wave + 1) + ' 连胜'
      : total() === 18
        ? '全员下班！'
        : title + ' · 已拆解'
  open(
    'result',
    label,
    '<div class="final"><b class="rating">' +
      (failed ? '0' : rating(m.grade)) +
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
      ' 次<br>挨打 ' +
      m.taken +
      ' 次　·　格挡 ' +
      m.blocks +
      ' 次　·　闪避 ' +
      m.dodges +
      ' 次</p>' +
      (m.extra.collected
        ? '<small>打飞道具 ' + m.extra.collected + '　·　双手打卡 ' + m.extra.doubles + '</small>'
        : '') +
      '<p>' +
      m.trial.name +
      '　' +
      (m.task[1] ? '★ 完成　+1500' : m.progress + ' / ' + m.trial.steps.length) +
      '</p>' +
      '<small>' +
      (failed
        ? marathon
          ? '体力用完了 · 无尽纪录 ' + store.endless
          : '对手还剩 ' + Math.ceil((m.hp / m.max) * 100) + '% 血，双指挡住再还击能回血。'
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
                : '试试 ' + m.task[0]) +
      '</small>' +
      (failed
        ? row(b('share', '邀请朋友'), b('retry', marathon ? '再开一局' : '满血再战', 'primary'))
        : row(
            b('retry', '再打一次'),
            b('share', '分享战报'),
            b('next', marathon ? '下一波' : m.i === 17 ? '无尽擂台' : '下一场', 'primary'),
          )) +
      row(b('back', '拳馆菜单'), b('closet', '换拳套')),
  )
}
const full = () => !!(document.fullscreenElement || document.webkitFullscreenElement)
function showMode() {
  const active = full(),
    title = active ? '退出全屏' : '进入全屏'
  const btn = $('#expand')
  btn.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="' +
    (active ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6') +
    '"/></svg>'
  btn.title = title
  btn.setAttribute('aria-label', title)
  btn.setAttribute('aria-pressed', String(active))
  if ($('#mode')) txt('#mode', title)
  resetInput()
  requestAnimationFrame(() => ring?.resize())
}
async function toggleScreen() {
  const root = document.documentElement
  const method = full()
    ? document.exitFullscreen || document.webkitExitFullscreen
    : root.requestFullscreen || root.webkitRequestFullscreen
  try {
    if (!method) throw new Error('unsupported')
    await method.call(full() ? document : root)
    showMode()
  } catch {
    const tip = '当前浏览器不支持全屏，可用系统浏览器打开或添加到主屏幕。'
    if (sheet.open) {
      if (!$('#modeHint'))
        sheet
          .querySelector('#mode')
          .parentNode.insertAdjacentHTML('afterend', '<p id="modeHint">' + tip + '</p>')
    } else toast('请用系统浏览器打开或添加到主屏幕', 3200)
  }
}
$('#expand').onclick = toggleScreen
document.addEventListener('fullscreenchange', showMode)
document.addEventListener('webkitfullscreenchange', showMode)
$('#invite').onclick = () => {
  trigger()
  share()
}

function share() {
  const final = state === 'end' && !m.lost
  prev = sheet.open ? view : ''
  link = url + '?round=' + (m.i + 1) + (final ? '&score=' + m.points : '')
  shareHeading = '下班拳馆 · ' + title + (final ? '，能超过我的 ' + m.points + ' 分吗？' : '，来打一场！')
  const card = poster({
    picture,
    title,
    index: m.i,
    points: m.points,
    best: m.best,
    counters: m.counters,
    grade: final ? rating(m.grade) : null,
    url: link,
    challenge: m.trial.name,
  })
  finishImage = card.toDataURL('image/png')
  shareFile = null
  try {
    const bytes = Uint8Array.from(atob(finishImage.split(',')[1]), (c) => c.charCodeAt(0))
    const file = new File([bytes], '下班拳馆-' + stage(m.i) + '.png', { type: 'image/png' })
    if (navigator.share && navigator.canShare?.({ files: [file] })) shareFile = file
  } catch {}
  open(
    'share',
    final ? '晒出战报' : '邀请朋友上擂台',
    '<img id="poster" alt="附带挑战二维码的' +
      (final ? '战报' : '邀请卡') +
      '">' +
      '<p id="shareHint">扫码直达第 ' +
      (m.i + 1) +
      ' 关' +
      (final ? '，挑战你的 ' + m.points + ' 分' : '') +
      '。图片不含个人便签。</p>' +
      row(b('pictureShare', shareFile ? '分享图片' : '保存图片', 'primary'), b('copy', '复制链接')) +
      (navigator.share ? row(b('native', '分享链接'), shareFile ? b('download', '保存图片') : '') : ''),
  )
  $('#poster').src = finishImage
}
function savePicture() {
  const a = document.createElement('a')
  a.href = finishImage
  a.download = '下班拳馆-' + stage(m.i) + '.png'
  a.click()
  txt('#shareHint', '若未开始下载，可长按图片保存。')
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
  else if (el.dataset.job) {
    const job = jobFor(el.dataset.job)
    draft = job === m.choice.job ? m.choice : ticket(store, job)
    preview()
  } else if (id === 'reroll') {
    draft = { ...draft, index: (draft.index + 1) % draft.job.lines.length }
    draft.line = draft.job.lines[draft.index]
    preview()
  } else if (id === 'write') writeNote()
  else if (id === 'pick') {
    applyTicket(take(store, draft))
    save()
    close()
  } else if (id === 'clear') {
    $('#memo').value = ''
    $('#memo').focus()
  } else if (id === 'saveNote') {
    store.memo = $('#memo').value.trim().slice(0, 8)
    store.memoOn = !!store.memo
    store.job = draft.job.id
    applyTicket(store.memoOn ? draft : take(store, draft))
    save()
    close()
  } else if (id === 'share') share()
  else if (id === 'mode') toggleScreen()
  else if (id === 'mute') {
    $('#sound').click()
    el.textContent = store.muted ? '打开声音' : '关闭声音'
  } else if (id === 'download' || (id === 'pictureShare' && !shareFile)) savePicture()
  else if (id === 'pictureShare') {
    try {
      await navigator.share({ files: [shareFile], title: shareHeading })
    } catch (e) {
      if (e.name !== 'AbortError') txt('#shareHint', '当前应用无法接收图片，可以先保存图片再发送。')
    }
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
        text: shareHeading,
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
    progress: m.progress,
    health: m.health,
    taken: m.taken,
    collected: m.extra.collected,
    doubles: m.extra.doubles,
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
  const vital = $('#vital')
  const fraction = m.health / m.capacity
  if (
    vital.getAttribute('aria-valuenow') !== String(m.health) ||
    vital.getAttribute('aria-valuemax') !== String(m.capacity)
  ) {
    vital.setAttribute('aria-valuenow', m.health)
    vital.setAttribute('aria-valuemax', m.capacity)
    vital.classList.toggle('low', fraction <= 0.34)
    vital.classList.toggle('endless', marathon)
    $('#vital u').style.transform = 'scaleX(' + fraction + ')'
    txt('#vital b', marathon ? m.health + '/3' : m.health)
  }
  txt('#round', marathon ? '∞ ' + (wave + 1) : 'R ' + stage(m.i))
  txt('#armor', m.armor > m.phase ? '护甲 ' + (m.armor - m.phase) + ' / ' + m.armor : '')
  $('#super').classList.toggle('full', m.charge >= 100)
  $('#super i').style.transform = 'scaleX(' + m.charge / 100 + ')'
  txt('#super span', m.charge >= 100 ? 'GO!' : m.charge + '%')
  if (m.streak < 2) txt('#combo', '')
  else if ($('#combo b')?.textContent !== String(m.streak))
    $('#combo').innerHTML = '<b>' + m.streak + '</b>连击'
  const step = m.trial.steps[m.progress]
  const hint = step === '破' ? (m.guarding ? '上划破防' : '等它抱臂') : moves[step]
  txt('#trial b', m.trial.name)
  txt('#trial span', step ? hint : '★ +1500')
  txt('#trial i', m.progress + '/' + m.trial.steps.length)
  const warn = m.warning
  $('#trial').hidden = warn > 0 || (m.perfect > 0 && step !== '反') || (m.guarding && step !== '破')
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
        ? step === '反'
          ? ''
          : '快反击！'
        : m.guarding
          ? step === '破'
            ? ''
            : '上划破防'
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
  const pickup = m.extra.strike(m, a.item, a.kind)
  if (a.item && !pickup) {
    a.result = { expired: true }
    return
  }
  if (pickup) {
    a.result = pickup
    toast(pickup.tip, 1150)
    if (a.item.gone) {
      ring.fx.burst(
        a.where.clone().set(a.x, a.y, 1.2),
        pickup.bad ? 0xff1741 : 0xffdb4d,
        0.85,
        false,
        a.item.side,
      )
      audio.play(pickup.bad ? 'alert' : pickup.pair ? 'bell' : 'counter', 0.76)
      ring.hitstop = 0.045
    }
    hud()
    return
  }
  const res = m.punch(a.kind, a.side, a.aim, a.hold)
  a.result = res
  if (!res) return
  if (res.miss) {
    toast('挥空了，瞄准机头', 640)
    return
  }
  const attached = ring.tag?.parent === ring.rival.root
  const parts = ring.recoil(res, a.x, a.y)
  if (attached && ring.tag.parent !== ring.rival.root && !res.ko) toast(m.reply + '！', 1150)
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
  } else if (m.progress === m.trial.steps.length && !m.bonus) {
    m.bonus = m.aware = true
    game.classList.add('bonus')
    ring.slow = 0.55
    audio.play('bell', 0.6)
    toast('挑战达成 · 下班拳已就绪', 1300)
  } else if (res.heal) toast('防守反击 · 回血 +' + res.heal, 900)
  else if (m.charge === 100 && !m.supers && !m.aware) {
    toast('怒气已满 · 点亮下班拳', 1250)
    m.aware = true
  } else if (m.i === 0 && m.hits === 3) toast('按住蓄力，松开打重拳', 1200)
  hud()
}
function enqueue(kind, s, x = 0, y = 0, hold = 0, aim = 1, item = null) {
  if (!m || m.over || sheet.open) return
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
    const queue = pending.filter((a) => a.side === s && a.kind !== 'super')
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
    item,
    kind,
    side: s,
    x,
    y,
    hold,
    aim,
    dur: duration[kind] * (m.g === 1 ? 0.9 : 1),
    t: 0,
  })
}
function aim(e) {
  return ring.target(e.clientX, e.clientY)
}
canvas.onpointerdown = (e) => {
  if (intents.size >= 2 || sheet.open || m.over || e.button > 0) return
  e.preventDefault()
  trigger()
  canvas.setPointerCapture(e.pointerId)
  const other = intents.values().next().value
  if (other) other.paired = true
  const hand = {
    touch: e.pointerType === 'touch',
    paired: !!other,
    id: e.pointerId,
    item: ring.loot.pick(e.clientX, e.clientY),
    pt: aim(e),
    x: e.clientX,
    y: e.clientY,
    t: e.timeStamp,
    side: other
      ? -other.side
      : e.clientX < innerWidth * 0.48
        ? -1
        : e.clientX > innerWidth * 0.52
          ? 1
          : -side,
  }
  intents.set(e.pointerId, hand)
  guard.touch(other, hand, innerWidth)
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
  guard.punched(e.timeStamp)
  const dx = e.clientX - a.x,
    dy = e.clientY - a.y,
    h = (e.timeStamp - a.t) / 1000
  const kind = gesture(dx, dy, h, Math.min(innerWidth, innerHeight))
  if (dy > 42 && dy > Math.abs(dx) * 1.1 && h < 0.56) {
    sidestep(a.x < innerWidth / 2 ? -1 : 1)
    return
  }
  if (a.item && !a.item.gone) {
    enqueue(kind, a.side, clamp(a.pt.x, -1.26, 1.26), clamp(a.pt.y, -0.95, 1.05), h, 1, a.item)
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
  if (m.over) return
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
$('#guard').onlostpointercapture =
  $('#guard').onpointerup =
  $('#guard').onpointercancel =
    (e) => {
      guard.buttons.delete(e.pointerId)
      syncGuard()
    }
$('#super').onclick = () => enqueue('super', -side)
addEventListener('keydown', (e) => {
  if (!m || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
  if (sheet.open) {
    if (e.key === 'Enter' && !e.isComposing && e.target.id === 'memo') $('#saveNote').click()
    return
  }
  if (m.over) return
  const k = e.code
  if (k === 'KeyZ' || k === 'KeyX') {
    const hand = k === 'KeyZ' ? -1 : 1
    const item = m.extra.lanes.find((o) => o.side === hand && !o.gone)
    if (item) enqueue(item.type === 'C' ? 'up' : 'hook', hand, hand, 0, 0, 1, item)
    return
  }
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
  if (k === 'KeyF' && !intents.size && !m.over) {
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
    labels.push(
      (a.side < 0 ? '左' : '右') + (h >= 0.62 ? '重拳 · 松开！' : '蓄力 ' + Math.round(h / 0.0062) + '%'),
    )
  }
  txt('#hold', blocking && !labels.length ? '格挡' : labels.join('　'))
  for (let i = 0; i < pending.length;) {
    const act = pending[i]
    if (act.kind === 'super' && ring.swings.length) break
    if (ring.swings.some((a) => a.kind === 'super' || a.side === act.side)) {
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
      const at = a.dur * contact[a.kind]
      if (!a.result && !m.over && a.t >= at) {
        a.t = at
        connect(a)
      }
    }
    if (ring.swings.length)
      ring.swings = ring.swings.filter(
        (a) =>
          a.t < a.dur &&
          !(a.t > a.dur * 0.77 && pending.some((b) => b.side === a.side || b.kind === 'super')),
      )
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
      if (hitRed) {
        hud()
        if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate([35, 28, 55])
        if (m.lost) {
          state = 'down'
          delay = 1.2
          pending = []
          resetInput()
          txt('#ko', '倒地')
          toast('')
          hud()
        } else {
          toast('血量 −' + m.damage + (m.health <= m.damage ? ' · 再挨一拳就倒！' : ' · 双指格挡'), 1150)
        }
      }
    }
  }
  if ((state === 'ko' || state === 'down') && (delay -= dt) <= 0) {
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
    showMode()
    await document.fonts.load('900 20px "Grain Sans"')
    const round = Number(qs.get('round'))
    start(Number.isInteger(round) && round > 0 && round < 19 ? round - 1 : clamp(store.stage, 0, 17))
    if (round) history.replaceState(null, '', location.pathname)
    $('#boot').hidden = true
    if (!round && !store.job) note()
    requestAnimationFrame(frame)
  } catch (e) {
    console.error(e)
    txt('#boot span', '无法打开拳台，请启用 WebGL 2 后重试')
  }
}
init()
