import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Loader2, Play } from 'lucide-react'
import { wishes } from '../config/content'
import { Window } from '../components/Ornaments'
import { Reveal } from '../components/Reveal'
import { confetti } from '../components/confetti'

type State = 'idle' | 'running' | 'done'

export function Wishes() {
  const reduce = useReducedMotion()
  const [state, setState] = useState<State>('idle')
  const [passed, setPassed] = useState(0)
  const timers = useRef<number[]>([])
  const n = wishes.tests.length

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const run = () => {
    timers.current.forEach(clearTimeout)
    setPassed(0)
    setState('running')
    const step = reduce ? 0 : 900
    wishes.tests.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setPassed(i + 1), step * (i + 1)))
    })
    timers.current.push(
      window.setTimeout(() => {
        setState('done')
        confetti({ count: 90, originY: 0.55 })
      }, step * n + 300),
    )
  }

  return (
    <section id="wishes" className="relative overflow-hidden bg-night px-4 py-24 text-pearl md:py-36">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-royal/25 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center md:mb-14">
          <p className="kicker mb-4" dir="ltr">
            05 · {wishes.file}
          </p>
          <h2 lang="ar" dir="rtl" className="font-ar text-[clamp(1.9rem,7vw,3rem)] font-medium">
            {wishes.title}
          </h2>
        </Reveal>

        <Reveal y={40}>
          <Window
            title={`~/maryam — ${wishes.run}`}
            dark
            right={
              <button
                type="button"
                onClick={run}
                disabled={state === 'running'}
                className="flex items-center gap-1.5 rounded-md bg-royal px-2.5 py-1 font-mono text-[11px] text-white transition hover:bg-azure disabled:opacity-60"
              >
                {state === 'running' ? <Loader2 size={11} className="animate-spin" /> : <Play size={11} fill="currentColor" />}
                {state === 'done' ? 're-run' : 'run'}
              </button>
            }
            bodyClassName="p-4 font-mono text-[12.5px] leading-relaxed sm:p-6 sm:text-[13.5px]"
          >
            <div dir="ltr">
              <p className="text-mist/80">
                <span className="text-mint">➜</span> <span className="text-sky">~/maryam</span> {wishes.run}
              </p>
              <p className="mt-3 text-[#c4a7ff]">{wishes.describe}</p>

              <ul className="mt-3 space-y-3">
                {wishes.tests.map((t, i) => {
                  const ok = i < passed
                  const current = state === 'running' && i === passed
                  return (
                    <li key={t.it} className="pl-3 sm:pl-5">
                      <p className={`flex items-start gap-2 transition-colors ${ok ? 'text-pearl' : 'text-mist/40'}`}>
                        <span className="w-4 shrink-0">
                          {ok ? (
                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block text-mint">
                              ✓
                            </motion.span>
                          ) : current ? (
                            <Loader2 size={13} className="mt-1 animate-spin text-sky" />
                          ) : (
                            '○'
                          )}
                        </span>
                        <span>
                          it(<span className={ok ? 'text-blush' : ''}>'{t.it}'</span>)
                          {ok && <span className="ml-2 text-mist/40">{120 + ((i * 53) % 180)}ms</span>}
                        </span>
                      </p>
                      {ok && (
                        <motion.p
                          lang="ar"
                          dir="rtl"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5 }}
                          className="mr-0 mt-1.5 rounded-lg bg-white/[0.04] px-3 py-2 text-right font-ar text-[0.98rem] leading-[1.9] text-sky sm:ml-6 sm:text-[1.05rem]"
                        >
                          {t.ar}
                        </motion.p>
                      )}
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6 border-t border-white/5 pt-4">
                {state === 'idle' && (
                  <button
                    type="button"
                    onClick={run}
                    className="group flex min-h-11 items-center gap-2 rounded-lg bg-royal/20 px-4 py-2 text-sky ring-1 ring-royal/40 transition hover:bg-royal hover:text-white"
                  >
                    <Play size={13} fill="currentColor" /> {wishes.run}
                    <span lang="ar" dir="rtl" className="mr-2 font-ar text-sm text-mist/70 group-hover:text-white/80">
                      ← كليكي هنا
                    </span>
                  </button>
                )}
                {state === 'running' && <p className="text-mist/50">running {passed}/{n}…</p>}
                {state === 'done' && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-mint">
                    <span className="mr-2 rounded bg-mint px-1.5 py-px text-[11px] font-medium text-night">PASS</span>
                    {wishes.summary}
                  </motion.p>
                )}
              </div>
            </div>
          </Window>
        </Reveal>
      </div>
    </section>
  )
}
