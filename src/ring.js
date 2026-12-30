import * as T from 'three'
import { strikePose, elbowPose } from './strike.js'
import { Loot } from './loot.js'
import { marquee } from './marquee.js'
import { Rival } from './rival.js'
import { clamp, gloves, palette } from './fight.js'
import { glove, guardPose } from './glove.js'
import { buildStage, cleanup, haze, note, ink } from './workshop.js'
const V = T.Vector3,
  pi = Math.PI,
  sin = Math.sin,
  cos = Math.cos,
  rand = Math.random
const upAxis = new V(0, 1, 0)
const m4 = new T.Object3D(),
  origin = new V()
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
class Shards {
  constructor(scene) {
    this.scene = scene
    this.list = []
    this.parts = []
    this.inst = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), 320)
    this.inst.frustumCulled = false
    this.inst.count = 0
    scene.add(this.inst)
    this.smoke = Array.from({ length: 20 }, () => {
      const o = new T.Sprite(
        new T.SpriteMaterial({ color: 0x617487, map: haze, transparent: true, depthWrite: false }),
      )
      scene.add(o)
      o.visible = false
      return o
    })
    this.group = 0
  }
  part(o, power, d = 1) {
    this.scene.attach(o)
    this.parts.push({
      o,
      v: new V(
        (o.position.x < 0 ? -1 : 1) * (0.62 + rand() * 1.95) * power,
        (rand() * 3.2 + 1) * power,
        (rand() * 2.1 - 0.8) * power,
      ),
      r: new V(rand() * 13 - 6, rand() * 9, rand() * 11 - 5),
      t: 7.4 + d,
      b: 0,
    })
  }
  burst(point, color, power, ko, side) {
    let n = ko ? 165 : 12 + Math.round(34 * power)
    for (let j = 0; j < n; j++) {
      let a = rand() * pi * 2,
        f = (ko ? 2 : 1) * (1 + rand() * 6) * (0.6 + power * 0.6),
        type = rand()
      let v = new V(cos(a) * f + side * power, sin(a) * f + 0.8, rand() * 4 - 1)
      let c = type < 0.22 ? 0xfff1bd : type < 0.46 ? color : 0xff9326
      if (type > 0.78) c = type > 0.89 ? 0x32425c : 0x9bacc4
      this.list.push({
        p: point.clone(),
        v,
        c,
        type,
        t: (0.22 + rand() * 0.33) * (ko ? 2 : 1),
        s: rand() * 0.03 + 0.012,
        a,
      })
    }
    if (this.list.length > 320) this.list.splice(0, this.list.length - 320)
    for (let j = 0; j < (ko ? 14 : 2); j++) {
      const o = this.smoke[this.group++ % 20]
      o.position.copy(point)
      o.position.z -= 0.12
      o.visible = true
      o.userData = {
        v: new V(rand() * 3 - 1.5, rand() * 2 + 0.8, rand()),
        t: 0,
        life: 0.45 + rand() * 0.38,
        size: ko ? 3 : 1.18,
      }
    }
  }
  step(dt) {
    let n = 0
    for (let j = this.list.length - 1; j >= 0; j--) {
      let obj = this.list[j]
      obj.t -= dt
      if (obj.t <= 0 || obj.p.z > 4.6) {
        this.list.splice(j, 1)
        continue
      }
      obj.v.y -= dt * (obj.type < 0.78 ? 6 : 11)
      obj.p.addScaledVector(obj.v, dt)
      if (obj.p.y < -2.5) {
        obj.p.y = -2.5
        obj.v.y *= -0.48
      }
      m4.position.copy(obj.p)
      const w = obj.s * clamp(obj.t * 6)
      if (obj.type > 0.78) {
        m4.rotation.set(obj.t * 14, obj.a + obj.t * 18, obj.t * 22)
        m4.scale.set(w * 2.7, w * 1.63, w * 1.2)
      } else {
        m4.rotation.set(0, 0, Math.atan2(obj.v.y, obj.v.x))
        m4.scale.set(w * (1 + obj.v.length() * 1.2), w * 0.54, w * 0.55)
      }
      m4.updateMatrix()
      this.inst.setMatrixAt(n, m4.matrix)
      this.inst.setColorAt(n++, new T.Color(obj.c))
    }
    this.inst.count = n
    this.inst.instanceMatrix.needsUpdate = true
    if (n) this.inst.instanceColor.needsUpdate = true
    for (const m of this.smoke) {
      if (!m.visible) continue
      const k = m.userData
      k.t += dt / k.life
      m.position.addScaledVector(k.v, dt)
      m.scale.setScalar(k.size * (0.3 + k.t))
      m.material.opacity = 0.33 * (1 - k.t)
      if (k.t >= 1) m.visible = false
    }
    for (let j = this.parts.length - 1; j >= 0; j--) {
      const k = this.parts[j],
        m = k.o
      k.t -= dt
      k.v.y -= dt * 11
      m.position.addScaledVector(k.v, dt)
      m.rotation.x += k.r.x * dt
      m.rotation.y += k.r.y * dt
      m.rotation.z += k.r.z * dt
      if (m.position.y < -2.44) {
        m.position.y = -2.44
        k.v.y *= -0.49
        k.v.x *= 0.7
        k.r.multiplyScalar(0.7)
      }
      if (k.t < 0.31) m.scale.multiplyScalar(Math.max(0.01, k.t / (k.t + dt)))
      if (k.t <= 0 || m.position.z > 4.8) {
        cleanup(m)
        this.parts.splice(j, 1)
      }
    }
  }
  clear() {
    this.list.length = 0
    this.inst.count = 0
    this.parts.forEach(({ o }) => cleanup(o))
    this.parts = []
    this.smoke.forEach((o) => (o.visible = false))
  }
}
export class Ring {
  constructor(canvas) {
    this.canvas = canvas
    this.scene = new T.Scene()
    this.cam = new T.PerspectiveCamera(46, 1, 0.09, 55)
    this.renderer = new T.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    })
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.14
    this.scene.add(new T.HemisphereLight(0xdce6ff, 0xa16a77, 1.41))
    const light = (c, k, x, y, z) => {
      let l = new T.DirectionalLight(c, k)
      l.position.set(x, y, z)
      this.scene.add(l)
      return l
    }
    light(0xffebce, 2.46, -3, 5, 4)
    this.rim = light(0x20ffe9, 3.1, -3, 1, -3)
    this.edge = light(0xff5140, 3.1, 4, 2, -2)
    this.flare = new T.PointLight(0xff7731, 0, 5)
    this.scene.add(this.flare)
    const spot = new T.Mesh(
      new T.PlaneGeometry(3.6, 2.5),
      new T.MeshBasicMaterial({
        map: haze,
        color: 0x000000,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
      }),
    )
    this.scene.add(spot)
    spot.rotation.x = -pi / 2
    spot.position.y = -2.565
    this.spot = spot
    this.fx = new Shards(this.scene)
    const weave = ink(512, 512, (g, w, h) => {
      g.fillStyle = '#202137'
      g.fillRect(0, 0, w, h)
      for (let i = -512; i < 1024; i += 6) {
        g.strokeStyle = '#53587377'
        g.beginPath()
        g.moveTo(i, 0)
        g.lineTo(i + 512, 512)
        g.stroke()
        g.strokeStyle = '#00091677'
        g.beginPath()
        g.moveTo(i, 0)
        g.lineTo(i - 512, 512)
        g.stroke()
      }
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 4; i++) {
          g.strokeStyle = j === 1 ? '#ba3825' : '#cdc1b4'
          g.lineWidth = 7
          g.beginPath()
          g.moveTo(128 * i, 70 + j * 19)
          g.lineTo(128 * i + 64, 95 + j * 19)
          g.lineTo(128 * i + 128, 70 + j * 19)
          g.stroke()
        }
    })
    this.arms = [-1, 1].map(() => {
      const mesh = new T.Mesh(
        new T.CylinderGeometry(1, 1.46, 1, 28),
        new T.MeshStandardMaterial({ map: weave, roughness: 0.69 }),
      )
      this.scene.add(mesh)
      return mesh
    })
    this.sleeves = this.arms.map((fore) => {
      const arm = new T.Mesh(new T.CylinderGeometry(1, 1.4, 1, 20), fore.material)
      const joint = new T.Mesh(new T.SphereGeometry(1, 16, 12), fore.material)
      this.scene.add(arm, joint)
      return { arm, joint }
    })
    this.traces = Array.from({ length: 6 }, () => {
      const o = new T.Mesh(
        new T.CylinderGeometry(0.004, 0.016, 1, 5),
        new T.MeshBasicMaterial({ transparent: true, blending: T.AdditiveBlending, depthWrite: false }),
      )
      this.scene.add(o)
      o.visible = false
      return o
    })
    this.t = 0
    this.shake =
      this.zoom =
      this.hitstop =
      this.hurt =
      this.blocking =
      this.sway =
      this.kot =
      this.attack =
      this.guard =
        0
    this.shift = new V()
    this.spin = new V()
    this.ang = new V()
    this.v = new V()
    this.resize()
  }
  resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight,
      r = w / h
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.max(0.75, Math.sqrt(2592000 / (w * h)))))
    this.renderer.setSize(w, h, false)
    const vh = Math.max(4.86, 3.91 / r)
    this.view = { w: vh * r, h: vh, ratio: r, y: r < 0.85 ? -0.29 : -0.28 }
    this.cam.aspect = r
    this.baseFov = (2 * Math.atan(vh / 11.6) * 180) / pi
    this.cam.fov = this.baseFov
    this.cam.position.set(0, this.view.y, 5.8)
    this.cam.updateProjectionMatrix()
  }
  set(m, memo) {
    this.m = m
    this.loot ??= new Loot()
    this.loot.clear()
    this.fx.clear()
    this.lean = 0
    this.slow = 0
    if (this.act !== m.act) {
      if (this.stage) cleanup(this.stage)
      this.act = m.act
      this.stage = buildStage(this.scene, m.act)
      const p = palette[m.act]
      this.rim.color.setHex(p.glow)
      this.edge.color.setHex(p.side)
    }
    if (this.rival) {
      this.rival.root.removeFromParent()
      if (this.tag?.parent) cleanup(this.tag)
      this.rival.dispose()
    }
    if (this.marquee) cleanup(this.marquee)
    this.marquee = marquee(m)
    this.scene.add(this.marquee)
    this.rim.color.set(m.trial.color)
    this.rival = new Rival(m.i)
    this.scene.add(this.rival.root)
    if (this.index !== m.g) {
      this.index = m.g
      this.hands?.forEach(cleanup)
      this.hands = [glove(-1, m.g), glove(1, m.g)]
      this.scene.add(...this.hands)
    }
    this.pulse =
      this.kot =
      this.hurt =
      this.attack =
      this.blocking =
      this.guard =
      this.shake =
      this.zoom =
      this.hitstop =
      this.sway =
        0
    this.flare.intensity = 0
    for (let v of [this.ang, this.spin, this.shift, this.v]) v.set(0, 0, 0)
    this.swings = []
    this.tag = null
    this.label(memo)
    this.step(0.001, false)
  }
  label(text) {
    if (this.tag?.parent === this.rival.root) cleanup(this.tag)
    this.tag = note(text)
    this.tag.userData.private = true
    this.rival.root.add(this.tag)
  }
  target(x, y) {
    const pos = new V(
      (x / this.canvas.clientWidth) * 2 - 1,
      1 - (y / this.canvas.clientHeight) * 2,
      0.4,
    ).unproject(this.cam)
    const d = pos.sub(this.cam.position).normalize()
    const pt = this.cam.position.clone().addScaledVector(d, (0.68 - this.cam.position.z) / d.z)
    return pt.sub(this.rival.root.position)
  }
  recoil(res, x, y) {
    const { force: f, side: s, ko, kind, ult } = res
    const up = kind === 'up',
      hook = kind === 'hook'
    const root = this.rival.root,
      point = new V(x, y, 0.89).add(root.position)
    this.hitstop = (ko ? 0.105 : ult ? 0.09 : 0.014 + 0.044 * f) * (reduce ? 0.4 : 1)
    this.hurt = 1
    this.shake = reduce ? 0.01 : ko ? 0.23 : 0.026 + 0.085 * f
    this.zoom = reduce ? 0 : ko ? 0.13 : 0.024 + 0.05 * f
    this.flare.position.copy(point)
    this.flare.position.z += 0.43
    this.flare.color.setHex(gloves[this.m.g].fx)
    this.flare.intensity = (reduce ? 0.3 : 1) * (6 + 18 * f)
    const thrust = f * (hook ? 9 : 2)
    this.v.set(-s * thrust, (up ? 9 : 2.5) * f, -2 - f * 6)
    this.spin.set(-1.35 - 3.8 * f, -s * (hook ? 10 : 3) * f, -s * (hook ? 6 : 2.4) * f)
    if (ko) {
      this.v.set(-1.35 * s, 6.45, -8.8)
      this.spin.set(-5.3, -s * 4.3, -s * 2.4)
    }
    this.fx.burst(point, gloves[this.m.g].fx, ko ? 1 : f, ko, -s)
    const parts = this.rival.hit(x, y, f, this.m.hp / this.m.max)
    for (const part of parts) this.fx.part(part, ko ? 1.36 : 1)
    if (
      this.tag?.parent === root &&
      (ko || (this.m.hits >= 3 && this.m.hp / this.m.max < 0.68) || (y < -0.56 && this.m.hits > 1))
    )
      this.fx.part(this.tag, 1.3)
    return parts.length
  }
  step(dt, block, holds = {}) {
    const hold = Math.max(holds[-1] || 0, holds[1] || 0)
    const m = this.m,
      root = this.rival.root,
      cam = this.cam
    const freeze = this.hitstop > 0
    this.hitstop -= dt
    if (m.dead) this.kot += dt
    this.slow = Math.max(0, this.slow - dt)
    const speed = freeze
      ? 0.05
      : m.dead && this.kot < 0.83
        ? 0.42
        : this.slow
          ? 0.31
          : this.sway > 0
            ? 0.68
            : 1
    const d = dt * speed
    this.t += d
    const sign = this.marquee
    if (!reduce) {
      sign.rotation.z += d * (m.kind % 2 ? -1 : 1) * (0.065 + 0.06 * m.act + (m.bonus ? 0.29 : 0))
      sign.scale.setScalar(1 + this.hurt * 0.052 + 0.018 * sin(this.t * 2))
    }
    sign.material.opacity = m.warning ? 0.72 : m.bonus ? 0.73 : 0.47
    sign.material.color.setHex(m.warning ? 0xff4141 : 0xffffff)
    this.sway = Math.max(0, this.sway - dt)
    this.hurt = Math.max(0, this.hurt - 4.4 * d)
    this.attack *= Math.exp(-d * 5)
    this.guard += ((m.guarding ? 1 : 0) - this.guard) * clamp(d * 14)
    this.blocking += ((block ? 1 : 0) - this.blocking) * clamp(d * 23)
    this.shake *= Math.exp(-dt * 12)
    this.zoom *= Math.exp(-dt * 6)
    this.flare.intensity *= Math.exp(-dt * 20)
    if (!m.dead) {
      this.v.addScaledVector(this.shift, -d * 118).multiplyScalar(Math.exp(-14 * d))
      this.spin.addScaledVector(this.ang, -d * 91).multiplyScalar(Math.exp(-11 * d))
    } else this.v.y -= d * 13
    this.shift.addScaledVector(this.v, d)
    this.ang.addScaledVector(this.spin, d)
    const tm = this.t
    const sway = m.running
      ? m.kind === 3 || (m.kind === 0 && m.act === 2)
        ? 0.49
        : 0.14 + 0.044 * m.act
      : 0.067
    root.position.set(
      sway * sin(tm * (m.kind === 3 ? 3.2 : 1.7)),
      0.078 * sin(tm * 2.89),
      0.067 * cos(2 * tm) + Math.abs(this.attack) * 0.68,
    )
    root.position.add(this.shift)
    if (m.offBalance > 0) root.position.x += 0.19 * sin(tm * 15)
    root.rotation.set(this.ang.x, this.ang.y + 0.073 * cos(tm * 1.95), this.ang.z + sin(tm * 1.3) * 0.026)
    this.spot.position.x = root.position.x
    this.spot.position.z = root.position.z
    this.rival.update(d, tm, {
      hurt: this.hurt,
      rage: 1 - m.hp / m.max,
      guard: this.guard,
      dead: m.dead,
      hp: m.hp / m.max,
      swing: this.attack,
    })
    for (const trail of this.traces) trail.visible = false
    for (const hand of this.hands) {
      const s = hand.userData.side
      guardPose(hand, this.view, tm, this.blocking, holds[s] || 0, s, this.sway)
      const a = this.swings.find((move) => move.side === s || move.kind === 'super')
      let weight = 0
      if (a) {
        const u = clamp(a.t / a.dur)
        weight = strikePose(hand, a, a.result ? a.where : root.position, u)
        if (!reduce && u < 0.575) {
          const prev = hand.userData.previous
          const delta = prev?.clone().sub(hand.position)
          if (delta && delta.length() > 0.045) {
            delta.setLength(Math.min(0.88, delta.length() * 2.3))
            for (let n = 0; n < 3; n++) {
              const line = this.traces[n + (s === 1 ? 3 : 0)]
              line.visible = true
              line.position.copy(hand.position).addScaledVector(delta, 0.65)
              line.position.x += s * (0.26 + 0.042 * n) * hand.scale.x
              line.position.y += 0.13 * (n - 1)
              line.scale.y = delta.length()
              line.quaternion.setFromUnitVectors(upAxis, delta.clone().normalize().negate())
              line.material.color.setHex(n === 1 ? 0xffeebc : gloves[m.g].fx)
              line.material.opacity = 0.62 * sin((u / 0.575) * pi)
            }
          }
        }
      }
      hand.userData.previous ??= new V()
      hand.userData.previous.copy(hand.position)
      const fore = this.arms[s === 1 ? 1 : 0]
      const wrist = hand.localToWorld(new V(0, -0.82, 0.17))
      const elbow = elbowPose(hand, this.view, a, weight, wrist)
      const { arm, joint } = this.sleeves[s === 1 ? 1 : 0]
      const shoulder = new V(s * 0.93, -1.82, 5.53)
      const width = 0.348 * hand.scale.x
      arm.position.addVectors(elbow, shoulder).multiplyScalar(0.5)
      arm.scale.set(width, elbow.distanceTo(shoulder), width)
      arm.quaternion.setFromUnitVectors(upAxis, elbow.clone().sub(shoulder).normalize())
      joint.position.copy(elbow)
      joint.scale.setScalar(width)
      fore.position.addVectors(wrist, elbow).multiplyScalar(0.5)
      fore.scale.set(0.239 * hand.scale.x, wrist.distanceTo(elbow), 0.239 * hand.scale.x)
      fore.quaternion.setFromUnitVectors(new V(0, 1, 0), wrist.sub(elbow).normalize())
    }
    this.fx.step(d)
    const shake = () => this.shake * (rand() - 0.5) * 2
    cam.position.set(
      shake() + sin(tm * 1.55) * 0.012,
      this.view.y + shake() + sin(tm * 2) * 0.019,
      5.8 + this.sway * 0.3,
    )
    cam.position.x += this.lean * (reduce ? 0.1 : 0.39)
    cam.rotation.z = shake() * 0.13 + this.sway * 0.08 - this.lean * (reduce ? 0 : 0.11)
    cam.fov = this.baseFov * (1 - this.zoom - clamp(hold) * 0.034)
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    this.renderer.render(this.scene, cam)
    this.loot.draw(this.renderer, m)
    return speed
  }
  samples() {
    if (this.kit) return this.kit
    const scene = new T.Scene()
    scene.background = new T.Color(0x141d32)
    const camera = new T.OrthographicCamera(-0.91, 0.91, 0.91, -0.91, 0.01, 12)
    camera.position.z = 4
    const light = new T.DirectionalLight(0xffeedb, 3.1)
    light.position.set(-3, 4, 4)
    scene.add(light, new T.HemisphereLight(0xffffff, 0xffb7bc, 1.8))
    const size = Math.min(160, this.canvas.width, this.canvas.height)
    const v = this.renderer.getViewport(new T.Vector4())
    const span = size / this.renderer.getPixelRatio()
    const img = document.createElement('canvas')
    img.height = img.width = size
    this.renderer.setViewport(0, 0, span, span)
    try {
      this.kit = gloves.map((_, index) => {
        const mitt = glove(1, index)
        mitt.rotation.set(-0.12, 0.46, -0.45)
        mitt.position.y = 0.1
        scene.add(mitt)
        this.renderer.render(scene, camera)
        img
          .getContext('2d')
          .drawImage(this.canvas, 0, this.canvas.height - size, size, size, 0, 0, size, size)
        cleanup(mitt)
        return img.toDataURL()
      })
    } finally {
      this.renderer.setViewport(v)
      this.renderer.render(this.scene, this.cam)
    }
    return this.kit
  }
  picture() {
    const tags = [this.tag, ...this.fx.parts.map((p) => p.o)].filter((o) => o?.userData.private && o.visible)
    for (const tag of tags) tag.visible = false
    this.renderer.render(this.scene, this.cam)
    const c = document.createElement('canvas')
    const k = Math.min(1, 1536 / Math.max(this.canvas.width, this.canvas.height))
    c.width = Math.round(this.canvas.width * k)
    c.height = Math.round(this.canvas.height * k)
    c.getContext('2d').drawImage(this.canvas, 0, 0, c.width, c.height)
    for (const tag of tags) tag.visible = true
    return c
  }
}
