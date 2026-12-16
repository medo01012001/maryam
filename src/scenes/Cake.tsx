import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic, MicOff } from 'lucide-react'
import { cake } from '../config/content'
import { confetti, playBirthdayTune } from '../components/confetti'
import { duckMusic } from '../components/music'
import { ForgetMeNot, Sparkle } from '../components/Ornaments'
import { Floaters } from '../components/Floaters'
import { scrollToId } from '../hooks/useActiveScene'

const CANDLES = [104, 127, 150, 173, 196]
const ease = [0.22, 1, 0.36, 1] as const

function CakeSvg({ lit, onBlow }: { lit: boolean[]; onBlow: (i: number) => void }) {
  return (
    <svg viewBox="0 0 300 270" className="h-auto w-full" role="group" aria-label="Gâteau d’anniversaire">
      <defs>
        <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4F8CFF" />
          <stop offset="1" stopColor="#2F6BFF" />
        </linearGradient>
        <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#C9DCFF" />
          <stop offset="1" stopColor="#8DB8FF" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#FFE7A3" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFE7A3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plate */}
      <ellipse cx="150" cy="250" rx="138" ry="14" fill="#FFFFFF" fillOpacity="0.9" />
      <ellipse cx="150" cy="246" rx="126" ry="9" fill="#EAF1FF" />

      {/* bottom tier */}
      <rect x="40" y="152" width="220" height="92" rx="12" fill="url(#tier1)" />
      <path d="M40 166 Q 40 152 54 152 H 246 Q 260 152 260 166 V 172 Q 252 186 244 172 Q 236 192 226 172 Q 216 184 206 172 Q 196 194 184 172 Q 174 186 164 172 Q 152 190 142 172 Q 132 186 122 172 Q 110 192 98 172 Q 88 184 78 172 Q 66 190 56 172 Q 48 182 40 172 Z" fill="#FFFFFF" />
      {Array.from({ length: 11 }).map((_, i) => (
        <circle key={i} cx={52 + i * 19.6} cy="232" r="3.2" fill="#F6C9D6" />
      ))}

      {/* top tier */}
      <rect x="78" y="86" width="144" height="70" rx="10" fill="url(#tier2)" />
      <path d="M78 98 Q 78 86 90 86 H 210 Q 222 86 222 98 V 103 Q 214 116 206 103 Q 198 120 188 103 Q 178 114 168 103 Q 158 122 146 103 Q 136 116 126 103 Q 116 120 106 103 Q 96 114 88 103 Q 82 110 78 103 Z" fill="#FFFFFF" />
      {/* forget-me-not decorations */}
      {[110, 150, 190].map((x) => (
        <g key={x} transform={`translate(${x} 132) scale(0.32)`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse key={i} cx="0" cy="-11" rx="7" ry="11" fill="#2F6BFF" transform={`rotate(${i * 72})`} />
          ))}
          <circle r="5" fill="#F6E7A1" />
        </g>
      ))}

      {/* candles */}
      {CANDLES.map((x, i) => (
        <g
          key={x}
          role="button"
          tabIndex={lit[i] ? 0 : -1}
          aria-label={lit[i] ? `Souffler la bougie ${i + 1}` : `Bougie ${i + 1} éteinte`}
          onClick={() => onBlow(i)}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onBlow(i))}
          style={{ cursor: lit[i] ? 'pointer' : 'default', outline: 'none' }}
        >
          <rect x={x - 14} y={20} width={28} height={70} fill="transparent" />
          <rect x={x - 4} y={48} width={8} height={40} rx={2} fill="#FFFFFF" />
          {[54, 64, 74, 84].map((y) => (
            <path key={y} d={`M${x - 4} ${y} l8 -5`} stroke="#F6C9D6" strokeWidth="2.4" />
          ))}
          <line x1={x} y1={48} x2={x} y2={43} stroke="#1C2944" strokeWidth="1.2" />
          <AnimatePresence>
            {lit[i] ? (
              <motion.g key="flame" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, opacity: 0, transition: { duration: 0.25 } }}>
                <circle cx={x} cy={34} r={14} fill="url(#halo)" />
                <path
                  d={`M${x} 22 C ${x + 7} 32, ${x + 6} 42, ${x} 44 C ${x - 6} 42, ${x - 7} 32, ${x} 22 Z`}
                  fill="#FFC85C"
                  style={{ transformBox: 'fill-box', transformOrigin: '50% 100%', animation: `flicker ${0.9 + i * 0.13}s ease-in-out infinite` }}
                />
                <path d={`M${x} 31 C ${x + 3} 36, ${x + 3} 41, ${x} 43 C ${x - 3} 41, ${x - 3} 36, ${x} 31 Z`} fill="#FFF4D6" />
              </motion.g>
            ) : (
              <motion.g
                key="smoke"
                initial={{ opacity: 0.9, y: 0 }}
                animate={{ opacity: 0, y: -12 }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              >
                <path
                  d={`M${x} 42 C ${x - 6} 34, ${x + 6} 28, ${x} 20 C ${x - 5} 14, ${x + 4} 8, ${x} 2`}
                  fill="none"
                  stroke="#B9C8E8"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      ))}


    </svg>
  )
}

export function Cake() {
  const [lit, setLit] = useState<boolean[]>(CANDLES.map(() => true))
  const [listening, setListening] = useState(false)
  const [micError, setMicError] = useState(false)
  const stopMic = useRef<() => void>(() => {})
  const celebrated = useRef(false)
  const done = lit.every((l) => !l)

  const blow = (i: number) => setLit((l) => l.map((v, j) => (j === i ? false : v)))

  useEffect(() => {
    if (!done || celebrated.current) return
    celebrated.current = true
    stopMic.current()
    setListening(false)
    window.setTimeout(() => {
      confetti({ count: 180, originY: 0.4 })
      duckMusic(12500)
      playBirthdayTune()
    }, 450)
  }, [done])

  useEffect(() => () => stopMic.current(), [])

  const startMic = async () => {
    if (listening) {
      stopMic.current()
      setListening(false)
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AC()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(analyser)
      const data = new Uint8Array(analyser.fftSize)
      let raf = 0
      let loud = 0
      const loop = () => {
        analyser.getByteTimeDomainData(data)
        let sum = 0
        for (const v of data) sum += ((v - 128) / 128) ** 2
        const rms = Math.sqrt(sum / data.length)
        loud = rms > 0.18 ? loud + 1 : Math.max(0, loud - 1)
        if (loud > 6) {
          loud = 0
          setLit((l) => {
            const idx = l.findIndex(Boolean)
            return idx === -1 ? l : l.map((v, j) => (j === idx ? false : v))
          })
        }
        raf = requestAnimationFrame(loop)
      }
      loop()
      stopMic.current = () => {
        cancelAnimationFrame(raf)
        stream.getTracks().forEach((t) => t.stop())
        void ctx.close()
        stopMic.current = () => {}
      }
      setListening(true)
      setMicError(false)
    } catch {
      setMicError(true)
    }
  }

  const relight = () => {
    celebrated.current = false
    setLit(CANDLES.map(() => true))
  }

  return (
    <section id="cake" className="relative flex min-h-svh items-center overflow-hidden bg-gradient-to-b from-night via-[#0a1838] to-[#0d1f4a] px-5 py-24 text-pearl">
      <Floaters count={22} tone="rose" seed={77} />
      {['left-[10%] top-[12%]', 'right-[14%] top-[20%]', 'left-[20%] bottom-[16%]', 'right-[10%] bottom-[28%]'].map((c, i) => (
        <Sparkle key={c} className={`pointer-events-none absolute h-3 w-3 ${c}`} delay={i * 0.7} />
      ))}

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <p className="kicker mb-4" dir="ltr">
          06 · cake.tsx
        </p>
        <h2 lang="ar" dir="rtl" className="font-ar text-[clamp(1.9rem,7vw,3rem)] font-medium">
          {done ? '💙' : cake.title}
        </h2>
        {!done && (
          <p lang="ar" dir="rtl" className="mt-2 font-ar text-lg text-mist/80">
            {cake.sub}
          </p>
        )}

        <motion.div
          className="relative mt-8 w-full max-w-[420px]"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease }}
        >
          <div className="pointer-events-none absolute inset-x-8 bottom-0 h-24 rounded-full bg-royal/40 blur-3xl" aria-hidden="true" />
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-full bg-sky/30 blur-[70px]"
            animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.7 }}
            transition={{ duration: 1.4 }}
            aria-hidden="true"
          />
          <CakeSvg lit={lit} onBlow={blow} />
          <ForgetMeNot className="absolute -left-2 bottom-4 h-12 w-12" inView delay={0.4} />
          <ForgetMeNot className="absolute -right-1 bottom-10 h-9 w-9" inView delay={0.7} />
        </motion.div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key="controls" exit={{ opacity: 0 }} className="mt-8 flex flex-col items-center gap-4">
              <p lang="ar" dir="rtl" className="font-ar text-sm text-mist/70">
                {cake.tap}
              </p>
              <button
                type="button"
                onClick={startMic}
                className={`flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm ring-1 transition ${
                  listening ? 'bg-blush text-night ring-blush' : 'bg-white/5 text-sky ring-white/15 hover:bg-white/10'
                }`}
              >
                {listening ? <MicOff size={15} /> : <Mic size={15} />}
                <span lang="ar" dir="rtl" className="font-ar">
                  {listening ? cake.micOn : cake.mic}
                </span>
              </button>
              {micError && (
                <p lang="ar" dir="rtl" className="font-ar text-xs text-mist/50">
                  الميكرو ما خدمش… كليكي على الشمع وصافي 😊
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div key="final" className="mt-8" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.5, delayChildren: 0.6 } } }}>
              {[
                <p key="d" dir="ltr" className="font-mono text-xs text-mint">
                  {cake.deploy}
                </p>,
                <p key="1" lang="ar" dir="rtl" className="mt-6 font-ruqaa text-[clamp(2.2rem,9vw,3.8rem)] leading-[1.5] text-white">
                  {cake.final1}
                </p>,
                <p key="2" lang="ar" dir="rtl" className="mx-auto mt-3 max-w-lg font-ar text-lg leading-[2] text-mist md:text-xl">
                  {cake.final2}
                </p>,
                <div key="6" className="mt-10 flex flex-wrap justify-center gap-3" dir="ltr">
                  <button
                    type="button"
                    onClick={relight}
                    className="min-h-11 rounded-full bg-white/5 px-5 py-2 font-mono text-xs text-mist ring-1 ring-white/15 transition hover:bg-white/10"
                  >
                    🕯️ relight()
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId('boot')}
                    className="flex min-h-11 items-center gap-2 rounded-full bg-royal px-5 py-2 font-mono text-xs text-white transition hover:bg-azure"
                  >
                    <ArrowUp size={13} /> {cake.replay}
                  </button>
                </div>,
              ].map((el, i) => (
                <motion.div key={i} variants={{ hidden: { opacity: 0, y: 14, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }} transition={{ duration: 0.9, ease }}>
                  {el}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
