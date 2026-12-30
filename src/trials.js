// The ribbon shows one input at a time. A clean hit advances it, misses cost
// combo as usual but do not wipe the whole sequence.
export const trials = [
  ['强制重启', '直 摆 勾', '#57ffde'],
  ['拆卡口', '左摆 右摆', '#ffab44'],
  ['按掉闹铃', '反 勾', '#ff5974'],
  ['掐断来电', '左 右 左 重', '#a1ff56'],
  ['反转齿轮', '破 摆 勾', '#b89aff'],
  ['周一免打扰', '挡 反 重', '#ff395d'],
  ['清空弹窗', '重 直 直 勾', '#38eafa'],
  ['断开供墨', '右摆 左摆 重', '#ff5aea'],
  ['拨回指针', '反 反', '#fee13a'],
  ['无人接听', '闪 反 摆', '#88aaff'],
  ['卡死刀轴', '破 重 破', '#4aff89'],
  ['拒绝加班', '挡 勾 摆 必', '#ff7138'],
  ['抓住残影', '闪 左 右 勾', '#77e3ff'],
  ['撕毁合同', '左摆 右摆 破 重', '#ff9076'],
  ['停在零秒', '挡 反 闪 反', '#55ffac'],
  ['拔掉专线', '闪 勾 闪 重', '#ff6db9'],
  ['击穿黑洞', '破 摆 破 必', '#b8a0ff'],
  ['准点下班', '挡 反 破 闪 必', '#ffcd45'],
].map(([name, sequence, color]) => ({ name, steps: sequence.split(' '), color }))

export const moves = {
  直: '点按直拳',
  摆: '横滑摆拳',
  勾: '上划勾拳',
  重: '蓄力重拳',
  左摆: '向左横滑',
  右摆: '向右横滑',
  左: '左手出拳',
  右: '右手出拳',
  挡: '挡住一拳',
  闪: '下滑闪避',
  反: '抓准反击',
  破: '破防',
  必: '下班拳',
}

export function advance(m, event) {
  const step = m.trial.steps[m.progress]
  if (!step || event.deflect || event.miss) return false
  const hit = event.kind
  const ok = {
    直: hit === 'jab',
    摆: hit === 'hook',
    勾: hit === 'up',
    重: hit === 'heavy',
    左摆: hit === 'hook' && event.side === 1,
    右摆: hit === 'hook' && event.side === -1,
    左: event.side === -1 && hit !== 'super',
    右: event.side === 1 && hit !== 'super',
    挡: event === 'block',
    闪: event === 'dodge',
    反: event.counter,
    破: event.crush,
    必: event.ult,
  }[step]
  if (!ok) return false
  m.progress++
  if (m.progress === m.trial.steps.length) {
    m.points += 1500
    m.charge = 100
    m.stun = 1.25
    m.resetAttack()
    return true
  }
  return false
}
