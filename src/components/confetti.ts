/** Lightweight canvas confetti (no dependency). Respects reduced motion. */
const COLORS = ['#2F6BFF', '#8DB8FF', '#FFFFFF', '#F6C9D6', '#4F8CFF', '#F6E7A1']

export function confetti({ count = 140, originY = 0.35, spread = 1 }: { count?: number; originY?: number; spread?: number } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const canvas = document.createElement('canvas')
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = window.innerWidth
  const h = window.innerHeight
  canvas.width = w * dpr
  canvas.height = h * dpr
  Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '80' })
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')!
  ctx.scale(dpr, dpr)

  const parts = Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9 * spread
    const speed = 7 + Math.random() * 9
    return {
      x: w / 2 + (Math.random() - 0.5) * w * 0.2,
      y: h * originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      s: 5 + Math.random() * 6,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      shape: Math.random() < 0.3 ? 'circle' : 'rect',
    }
  })

  const start = performance.now()
  const tick = (t: number) => {
    const life = t - start
    ctx.clearRect(0, 0, w, h)
    for (const p of parts) {
      p.vy += 0.22
      p.vx *= 0.99
      p.x += p.vx
      p.y += p.vy
      p.r += p.vr
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - life / 3800)
      ctx.translate(p.x, p.y)
      ctx.rotate(p.r)
      ctx.fillStyle = p.c
      if (p.shape === 'circle') {
        ctx.beginPath()
        ctx.arc(0, 0, p.s / 2.4, 0, Math.PI * 2)
        ctx.fill()
      } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
      ctx.restore()
    }
    if (life < 3800) requestAnimationFrame(tick)
    else canvas.remove()
  }
  requestAnimationFrame(tick)
}

/** A music-box "Happy Birthday" (public-domain melody), synthesised live. */
export function playBirthdayTune() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AC()
    const G4 = 392, A4 = 440, C5 = 523.25, B4 = 493.88, D5 = 587.33, G5 = 783.99, E5 = 659.25, F5 = 698.46
    const notes: [number, number][] = [
      [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
      [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
      [G4, 0.75], [G4, 0.25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2],
      [F5, 0.75], [F5, 0.25], [E5, 1], [C5, 1], [D5, 1], [C5, 2.5],
    ]
    const beat = 0.42
    const master = ctx.createGain()
    master.gain.value = 0.18
    master.connect(ctx.destination)
    let t = ctx.currentTime + 0.1
    for (const [f, d] of notes) {
      for (const [mult, vol] of [[1, 1], [2, 0.25]] as const) {
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        o.type = 'sine'
        o.frequency.value = f * mult
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(vol, t + 0.01)
        g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.6, d * beat * 1.6))
        o.connect(g).connect(master)
        o.start(t)
        o.stop(t + d * beat * 1.8)
      }
      t += d * beat
    }
    setTimeout(() => ctx.close(), (t - ctx.currentTime + 2) * 1000)
  } catch {
    /* audio unavailable: silent is fine */
  }
}
