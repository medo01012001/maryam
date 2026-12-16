import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { traits, type Trait } from '../config/content'
import { Window } from '../components/Ornaments'
import { Reveal } from '../components/Reveal'

const valueColor: Record<Trait['kind'], string> = {
  string: 'text-blush',
  number: 'text-[#ffd36b]',
  color: 'text-blush',
  keyword: 'text-[#c4a7ff]',
}

function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex">
      <span className="w-8 shrink-0 select-none pr-3 text-right text-mist/25 sm:w-10">{n}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export function MaryamTs() {
  const [open, setOpen] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  const n0 = 3
  return (
    <section id="maryam" className="relative overflow-hidden bg-night px-4 py-24 text-pearl md:py-36">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-royal/25 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl">
        <Reveal className="mb-10 flex flex-col items-center gap-3 text-center md:mb-14">
          <p className="kicker" dir="ltr">
            03 · maryam.ts
          </p>
          <h2 lang="ar" dir="rtl" className="font-ar text-[clamp(1.9rem,7vw,3rem)] font-medium">
            {traits.title}
          </h2>
          <p lang="ar" dir="rtl" className="flex items-center gap-2 font-ar text-sm text-mist/70">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blush" />
            {traits.hint}
          </p>
        </Reveal>

        <Reveal y={40}>
          <Window title="maryam.ts" dark bodyClassName="py-5 font-mono text-[12.5px] leading-7 sm:text-[14px]">
            <div dir="ltr">
              <Line n={1}>
                <span className="text-mist/40">{'// the most important object in this repo'}</span>
              </Line>
              <Line n={2}>
                <span className="text-[#c4a7ff]">export const</span> <span className="text-white">maryam</span> <span className="text-mist/60">=</span>{' '}
                <span className="text-[#ffd36b]">{'{'}</span>
              </Line>

              {traits.items.map((t, i) => {
                const isOpen = open.has(i)
                return (
                  <div key={t.key}>
                    <motion.button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      className={`group flex w-full text-left transition-colors ${isOpen ? 'bg-royal/15' : 'hover:bg-white/[0.04]'}`}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                    >
                      <span className="w-8 shrink-0 select-none pr-3 text-right text-mist/25 sm:w-10">{n0 + i}</span>
                      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 pl-4 sm:pl-6">
                        <ChevronRight
                          size={13}
                          className={`-ml-4 text-azure transition-transform duration-300 sm:-ml-5 ${isOpen ? 'rotate-90' : 'group-hover:translate-x-0.5'}`}
                        />
                        <span>
                          <span className="text-sky">{t.key}</span>
                          <span className="text-mist/50">:</span>
                        </span>
                        {t.kind === 'color' && <span className="inline-block h-3 w-3 rounded-sm bg-royal ring-1 ring-white/30" />}
                        <span>
                          <span className={valueColor[t.kind]}>{t.value}</span>
                          <span className="text-mist/50">,</span>
                        </span>
                        {!isOpen && (
                          <span className="ml-2 hidden text-mist/25 transition-opacity group-hover:opacity-100 sm:inline sm:opacity-0">{'// click me'}</span>
                        )}
                      </span>
                    </motion.button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden bg-royal/15"
                        >
                          <div className="flex pb-3">
                            <span className="w-8 shrink-0 sm:w-10" />
                            <div className="mr-4 flex-1 rounded-xl border border-sky/20 bg-gradient-to-br from-royal/25 to-transparent px-4 py-3 sm:ml-6">
                              <p lang="ar" dir="rtl" className="font-ar text-[0.98rem] leading-[1.9] text-pearl sm:text-[1.05rem]">
                                {t.note}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}

              <Line n={n0 + traits.items.length}>
                <span className="text-[#ffd36b]">{'}'}</span> <span className="text-[#c4a7ff]">as const</span>
              </Line>
              <Line n={n0 + traits.items.length + 1}>
                <span />
              </Line>
              <Line n={n0 + traits.items.length + 2}>
                <span className="text-mist/40">{'// '}</span>
                <span className="text-mint">{`${open.size}/${traits.items.length} explored`}</span>
                {open.size === traits.items.length && <span className="text-mist/40">{' — and still not everything 💙'}</span>}
              </Line>
            </div>
          </Window>
        </Reveal>
      </div>
    </section>
  )
}
