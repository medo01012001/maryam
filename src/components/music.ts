/**
 * Background music: "Soft Piano" by AtlasAudio (Pixabay), free to use under the
 * Pixabay Content License — https://pixabay.com/music/modern-classical-soft-piano-631951/
 * Never autoplays: it starts only when the visitor taps the sound button.
 */
const SRC = `${import.meta.env.BASE_URL}audio/soft-piano.mp3`
const MAX = 0.55

let el: HTMLAudioElement | null = null
let fade = 0
let wanted = false

function audio() {
  if (!el) {
    el = new Audio(SRC)
    el.loop = true
    el.preload = 'none'
    el.volume = 0
  }
  return el
}

function rampTo(target: number, ms: number, then?: () => void) {
  const a = audio()
  window.clearInterval(fade)
  const start = a.volume
  const t0 = performance.now()
  fade = window.setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms)
    a.volume = start + (target - start) * k
    if (k >= 1) {
      window.clearInterval(fade)
      then?.()
    }
  }, 30)
}

export async function playMusic() {
  wanted = true
  const a = audio()
  await a.play()
  rampTo(MAX, 1800)
}

export function pauseMusic() {
  wanted = false
  rampTo(0, 700, () => audio().pause())
}

/** Lower the music while something else plays (e.g. the birthday tune). */
export function duckMusic(ms: number) {
  if (!wanted || !el) return
  rampTo(0.12, 400)
  window.setTimeout(() => wanted && rampTo(MAX, 1500), ms)
}
