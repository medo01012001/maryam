import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CornerDownLeft, Play } from 'lucide-react'
import { boot, unlock } from '../config/content'
import { Window } from '../components/Ornaments'

const ease = [0.22, 1, 0.36, 1] as const
const clean = (s: string) => s.trim().toLowerCase().replace(/["'`“”‘’«»;]/g, '').trim()
const hasArabic = (s: string) => /[\u0600-\u06FF]/.test(s)

type Message = { ok: boolean; code: string; text: string }

function Line({ n, active, children }: { n: number; active?: boolean; children: ReactNode }) {
  return (
    <div className={`flex min-h-9 items-center gap-3 px-3 transition-colors duration-500 sm:px-4 ${active ? 'bg-white/[0.06]' : ''}`}>
      <span className="w-4 shrink-0 select-none text-right text-[11px] text-mist/35">{n}</span>
      <span className="min-w-0 whitespace-pre [font-variant-ligatures:none]">{children}</span>
    </div>
  )
}

/** First screen: she completes three lines of code, then runs them to unwrap the site. */
export function Unlock({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [value, setValue] = useState('')
  const [tries, setTries] = useState(0)
  const [message, setMessage] = useState<Message | null>(null)
  const [running, setRunning] = useState(false)
  const [printed, setPrinted] = useState(0)
  const [blackout, setBlackout] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const runButton = useRef<HTMLButtonElement>(null)

  const { questions } = unlock
  const current = questions[step]
  const solved = step >= questions.length
  const blue = step >= 2

  // Layout effect: focusing inside the same tap keeps the phone keyboard open between lines.
  useLayoutEffect(() => {
    if (solved) runButton.current?.focus({ preventScroll: true })
    else if (step > 0 || window.matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true })
  }, [step, solved])

  useEffect(() => {
    if (!running) return
    const gap = reduce ? 60 : 480
    const timers = boot.lines.map((_, i) => window.setTimeout(() => setPrinted(i + 1), gap * (i + 1)))
    const end = gap * (boot.lines.length + 1) + 250
    timers.push(window.setTimeout(() => setBlackout(true), end))
    timers.push(window.setTimeout(onDone, end + (reduce ? 100 : 1100)))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const answer = (raw: string) => {
    const given = clean(raw)
    if (!given || !current) return
    if (current.accept.includes(given)) {
      setMessage({ ok: true, code: current.okCode, text: current.okText })
      setStep(step + 1)
      setValue('')
      setTries(0)
      return
    }
    const next = tries + 1
    setTries(next)
    if (current.latinOnly && hasArabic(given)) setMessage({ ok: false, code: 'SyntaxError', text: unlock.latinHint })
    else setMessage({ ok: false, code: current.errCode, text: next >= 2 ? current.hint : current.errText })
    input.current?.select()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    answer(value)
  }

  const slot = (i: number) => {
    const q = questions[i]
    if (step > i) return <span className="text-mint">{q.shown}</span>
    if (step < i) return <span className="text-mist/30">____</span>
    return (
      <input
        ref={input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label={q.ask}
        aria-describedby="unlock-ask"
        placeholder="____"
        maxLength={12}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        className="h-8 w-[8.5ch] rounded-md border-b-2 border-azure bg-white/[0.08] px-1 text-[16px] text-white caret-mint outline-none placeholder:text-mist/40"
      />
    )
  }

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto text-pearl"
      initial={false}
      animate={{ backgroundColor: blue ? '#07112a' : '#050506' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      role="dialog"
      aria-modal="true"
      aria-label="birthday.js"
    >
      {/* her answer paints the room blue */}
      <motion.div
        className="pointer-events-none fixed inset-0"
        initial={false}
        animate={{ opacity: blue ? 1 : 0 }}
        transition={{ duration: 1.6 }}
        aria-hidden="true"
      >
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -left-32 top-0 h-[26rem] w-[26rem] rounded-full bg-royal/40 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-azure/25 blur-[120px]" />
      </motion.div>

      <div className="relative mx-auto flex min-h-full w-full max-w-xl flex-col px-4 pb-8 pt-10 sm:justify-center sm:py-12">
        <p lang="ar" dir="rtl" className="mb-5 text-center font-ar text-lg leading-relaxed text-mist">
          {unlock.intro}
        </p>

        <form onSubmit={submit} dir="ltr">
          <Window title="~/maryam/birthday.js" dark className="shadow-[0_40px_80px_-30px_rgba(47,107,255,0.45)]">
            <div className="py-3 font-mono text-[14px] sm:text-[15px]">
              <Line n={1} active={step === 0}>
                <span className="text-blush">const</span> <span className="text-sky">name</span> = <span className="text-mint">"</span>
                {slot(0)}
                <span className="text-mint">"</span>
              </Line>
              <Line n={2} active={step === 1}>
                <span className="text-blush">const</span> <span className="text-sky">color</span> = <span className="text-mint">"</span>
                {slot(1)}
                <span className="text-mint">"</span>
              </Line>
              <Line n={3} active={step === 2}>
                <span className="text-sky">me</span>.birthday === <span className="text-sky">you</span>.birthday
              </Line>
              <Line n={4} active={step === 2}>
                <span className="text-mist/40">{'// → '}</span>
                {step === 2 ? (
                  <span className="inline-flex gap-2 py-1 align-middle">
                    {['true', 'false'].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => answer(v)}
                        className="min-h-11 rounded-lg bg-white/10 px-4 text-[15px] text-white ring-1 ring-white/20 transition-colors hover:bg-royal active:scale-95"
                      >
                        {v}
                      </button>
                    ))}
                  </span>
                ) : (
                  <span className={step > 2 ? 'text-mint' : 'text-mist/30'}>{step > 2 ? 'true' : '____'}</span>
                )}
              </Line>
            </div>

            {/* terminal panel */}
            <div className="min-h-[196px] border-t border-white/10 bg-black/25 p-4">
              {running ? (
                <div className="font-mono text-[13px] leading-relaxed text-mist" aria-live="polite">
                  <p>
                    <span className="text-mint">➜</span> <span className="text-sky">~/maryam</span> {boot.command}
                  </p>
                  {boot.lines.slice(0, printed).map((l) => (
                    <motion.p key={l.text} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                      <span className="text-mint">✓</span> {l.text}
                    </motion.p>
                  ))}
                  <span className="caret" />
                </div>
              ) : (
                <>
                  <div className="min-h-[52px]" aria-live="polite">
                    {message && (
                      <motion.div
                        key={`${step}-${tries}`}
                        initial={{ opacity: 0, x: message.ok ? 0 : -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <p className={`font-mono text-[13px] ${message.ok ? 'text-mint' : 'text-blush'}`}>
                          {message.ok ? '✓' : '✗'} {message.code}
                        </p>
                        <p lang="ar" dir="rtl" className="font-ar text-[15px] text-pearl/90">
                          {message.text}
                        </p>
                      </motion.div>
                    )}
                  </div>
                  <div className="mt-3 flex min-h-[88px] flex-col items-stretch justify-end gap-3">
                    <p id="unlock-ask" lang="ar" dir="rtl" className="font-ar text-lg font-medium text-white">
                      {solved ? unlock.readyText : current.ask}
                    </p>
                    {solved ? (
                      <motion.button
                        ref={runButton}
                        type="button"
                        onClick={() => setRunning(true)}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease }}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-royal to-azure font-mono text-base font-medium text-white shadow-[0_14px_36px_-10px_rgba(47,107,255,0.9)] active:scale-[0.98]"
                      >
                        <Play size={16} fill="currentColor" /> Run
                      </motion.button>
                    ) : (
                      step < 2 && (
                        <button
                          type="submit"
                          disabled={!value.trim()}
                          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white/10 font-mono text-sm text-white ring-1 ring-white/15 transition-opacity hover:bg-white/15 disabled:opacity-40"
                        >
                          Enter <CornerDownLeft size={15} />
                        </button>
                      )
                    )}
                  </div>
                </>
              )}
            </div>
          </Window>
        </form>

        {!running && (
          <button
            type="button"
            onClick={onDone}
            className="mx-auto mt-4 min-h-11 px-4 font-mono text-xs text-mist/55 underline-offset-4 hover:text-mist hover:underline"
          >
            {unlock.skip}
          </button>
        )}
      </div>

      <AnimatePresence>
        {blackout && (
          <motion.div className="fixed inset-0 z-10 bg-black" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} aria-hidden="true" />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
