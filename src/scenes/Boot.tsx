import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Gift } from 'lucide-react'
import { boot } from '../config/content'
import { Bow, ForgetMeNot, Sparkle, Window } from '../components/Ornaments'
import { Floaters } from '../components/Floaters'

const ease = [0.22, 1, 0.36, 1] as const

function useBootSequence() {
  const reduce = useReducedMotion()
  const total = boot.command.length
  const [typed, setTyped] = useState(0)
  const [lines, setLines] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (reduce) {
      setTyped(total)
      setLines(boot.lines.length)
      setReady(true)
      return
    }
    const timers: number[] = []
    let t = 500
    for (let i = 1; i <= total; i++) {
      t += 38 + (i % 5 === 0 ? 40 : 0)
      timers.push(window.setTimeout(() => setTyped(i), t))
    }
    t += 350
    boot.lines.forEach((_, i) => {
      t += 420
      timers.push(window.setTimeout(() => setLines(i + 1), t))
    })
    timers.push(window.setTimeout(() => setReady(true), t + 450))
    return () => timers.forEach(clearTimeout)
  }, [reduce, total])

  return { typed, lines, ready }
}

export function Boot({ onOpen }: { onOpen: () => void }) {
  const { typed, lines, ready } = useBootSequence()

  return (
    <section id="boot" className="relative flex min-h-svh flex-col overflow-hidden bg-night text-pearl">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-royal/30 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-blush/15 blur-[120px]" aria-hidden="true" />
      <Floaters count={16} tone="rose" seed={11} />
      {[
        'left-[8%] top-[14%] h-3 w-3',
        'right-[12%] top-[22%] h-4 w-4',
        'left-[18%] bottom-[18%] h-2.5 w-2.5',
        'right-[26%] bottom-[30%] h-3 w-3',
        'left-[48%] top-[8%] h-2 w-2',
      ].map((c, i) => (
        <Sparkle key={c} className={`pointer-events-none absolute ${c}`} delay={i * 0.6} />
      ))}

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-10 px-5 pb-14 pt-16 md:grid md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14 md:px-10">
        {/* Terminal */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} dir="ltr">
          <Window title="~/maryam — zsh" dark className="shadow-[0_40px_80px_-30px_rgba(47,107,255,0.45)]">
            <div className="min-h-[188px] p-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
              <p className="text-mist">
                <span className="text-mint">➜</span> <span className="text-sky">~/maryam</span>{' '}
                <span className={typed < boot.command.length ? 'caret' : ''}>{boot.command.slice(0, typed)}</span>
              </p>
              {boot.lines.slice(0, lines).map((l) => (
                <motion.p key={l.text} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-mist/80">
                  <span className="text-mint">✓</span> {l.text}
                </motion.p>
              ))}
              {ready && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-sky">
                  <span className="rounded bg-royal px-1.5 py-px text-[11px] font-medium text-white">READY</span> {boot.ready}{' '}
                  <span className="caret" />
                </motion.p>
              )}
            </div>
          </Window>
        </motion.div>

        {/* Title */}
        <div className="relative min-h-[360px]">
          <AnimatePresence>
            {ready && (
              <motion.div initial="hidden" animate="show" className="relative">
                <ForgetMeNot className="absolute -right-2 -top-10 h-16 w-16 md:-right-6 md:-top-14 md:h-24 md:w-24" delay={0.2} />
                <ForgetMeNot className="absolute right-12 -top-4 h-8 w-8 md:right-20" delay={0.5} />

                <motion.p
                  dir="ltr"
                  className="font-display text-[clamp(2.6rem,11vw,5.6rem)] leading-[0.95] font-light tracking-tight"
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 1, ease }}
                >
                  {boot.title},
                </motion.p>
                <motion.h1
                  dir="ltr"
                  className="glow-text -mb-[0.2em] pb-[0.2em] pr-[0.12em] font-display text-[clamp(4.2rem,19vw,9.5rem)] leading-[0.95] font-medium italic"
                  variants={{ hidden: { opacity: 0, y: 40, filter: 'blur(10px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                  transition={{ duration: 1.2, delay: 0.25, ease }}
                >
                  {boot.name}
                </motion.h1>

                <motion.p
                  lang="ar"
                  dir="rtl"
                  className="mt-4 font-ruqaa text-[clamp(1.7rem,7vw,2.6rem)] text-sky"
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  {boot.ar}
                </motion.p>
                <motion.p
                  lang="ar"
                  dir="rtl"
                  className="mt-3 max-w-md font-ar text-[1.02rem] leading-[1.95] font-light text-mist md:text-lg"
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 1, delay: 1.1, ease }}
                >
                  {boot.sub}
                </motion.p>

                <motion.div
                  className="mt-9 flex flex-wrap items-center gap-4"
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.9, delay: 1.5, ease }}
                >
                  <button
                    type="button"
                    onClick={onOpen}
                    className="group relative inline-flex min-h-14 items-center gap-3 overflow-visible rounded-2xl bg-gradient-to-br from-royal to-azure px-7 py-4 text-white shadow-[0_18px_40px_-12px_rgba(47,107,255,0.8)] transition-transform duration-500 hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    <Bow className="pointer-events-none absolute -top-5 left-1/2 h-8 w-12 -translate-x-1/2 transition-transform duration-500 group-hover:-rotate-6" />
                    <Gift size={19} strokeWidth={1.6} className="relative" />
                    <span lang="ar" dir="rtl" className="relative font-ar text-lg font-medium">
                      {boot.cta}
                    </span>
                  </button>
                  <span dir="ltr" className="font-mono text-xs text-mist/50">
                    $ {boot.ctaCode}
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
