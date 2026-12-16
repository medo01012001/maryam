import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { Lock, RotateCw } from 'lucide-react'
import { gallery } from '../config/content'
import { allMedia, pick, placements } from '../config/photos'
import { MediaView } from '../components/MediaView'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import { ForgetMeNot, Sparkle } from '../components/Ornaments'
import { Aurora, Tilt } from '../components/Motion'
import { Floaters } from '../components/Floaters'

const ease = [0.22, 1, 0.36, 1] as const

function Hero({ onOpen }: { onOpen: (id: string) => void }) {
  const hero = pick(placements.hero)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-7%', '7%'])
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50])

  return (
    <div ref={ref} className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="relative">
        <ForgetMeNot className="absolute -left-5 -top-6 z-10 h-14 w-14" inView delay={0.8} />
        <Tilt>
        <motion.div
          className="window bg-white"
          variants={{ hidden: { opacity: 0, y: 50, rotate: -2 }, show: { opacity: 1, y: 0, rotate: 0 } }}
          transition={{ duration: 1.1, ease }}
        >
          {/* browser chrome */}
          <div dir="ltr" className="flex h-10 items-center gap-2 border-b border-royal/10 bg-ice/70 px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b81]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffd36b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#6ee7b7]" />
            <span className="ml-2 flex h-6 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 font-mono text-[11px] text-slate/60 ring-1 ring-royal/10">
              <Lock size={10} className="text-mint" /> {gallery.heroUrl}
            </span>
            <RotateCw size={12} className="text-slate/40" />
          </div>
          <button
            type="button"
            onClick={() => onOpen(hero.id)}
            aria-label={`Agrandir : ${hero.caption}`}
            className="group relative block w-full overflow-hidden"
            style={{ aspectRatio: '4 / 5' }}
          >
            <motion.div
              className="absolute inset-0"
              variants={{ hidden: { clipPath: 'inset(0% 0% 100% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
              transition={{ duration: 1.5, delay: 0.3, ease }}
            >
              <motion.div className="absolute inset-x-0 -inset-y-[9%]" style={{ y: imgY }}>
                <MediaView item={hero} className="h-full w-full transition-transform duration-[1.6s] group-hover:scale-[1.03]" />
              </motion.div>
            </motion.div>
          </button>
        </motion.div>
        </Tilt>
      </motion.div>

      <motion.div style={{ y: textY }} className="relative">
        <Sparkle className="absolute -top-8 right-6 h-5 w-5" color="#2F6BFF" />
        <p dir="ltr" className="font-display text-[clamp(2rem,6.5vw,3.4rem)] leading-[1.1] font-light italic text-night">
          {gallery.heroLine}
        </p>
        <div className="mt-6 flex items-center gap-3" dir="ltr">
          <span className="rounded-full bg-royal/10 px-3 py-1 font-mono text-[11px] text-royal">release</span>
          <span className="font-mono text-xs text-slate/50">{pick(placements.hero).caption}</span>
          <span lang="ar" dir="rtl" className="font-ruqaa text-lg text-royal">
            {pick(placements.hero).captionAr}
          </span>
        </div>
      </motion.div>
    </div>
  )
}

function CommitGraph({ onOpen }: { onOpen: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const items = placements.commits.map(pick)

  return (
    <div ref={ref} className="relative mt-28 md:mt-40" dir="ltr">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-sm text-slate/70">
          <span className="text-royal">$</span> {gallery.kicker}
        </p>
        <p lang="ar" dir="rtl" className="font-ar text-sm text-slate/60">
          {gallery.hint}
        </p>
      </div>

      {/* the branch line */}
      <div className="absolute bottom-0 left-[11px] top-24 w-[2px] bg-royal/10 md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
        <motion.div className="h-full w-full origin-top bg-gradient-to-b from-royal via-azure to-blush" style={{ scaleY: scrollYProgress }} />
      </div>

      <div className="space-y-16 md:space-y-24">
        {items.map((item, i) => {
          const c = gallery.commits[i]
          const right = i % 2 === 1
          return (
            <motion.div
              key={item.id}
              className={`relative pl-10 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-14' : 'md:pr-14'}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              {/* node */}
              <motion.span
                className={`absolute left-[4px] top-2 h-4 w-4 rounded-full border-[3px] border-white bg-royal shadow-[0_0_0_4px_rgba(47,107,255,0.18)] md:top-3 ${
                  right ? 'md:-left-2' : 'md:left-auto md:-right-2'
                }`}
                variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
                transition={{ type: 'spring', bounce: 0.5 }}
              />
              <motion.div
                variants={{ hidden: { opacity: 0, x: right ? 40 : -40 }, show: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.9, ease }}
                className={right ? '' : 'md:ml-auto md:w-fit md:max-w-[440px]'}
              >
                <p className="mb-3 font-mono text-[12px] leading-relaxed">
                  <span className="text-[#c08a00]">commit {c.hash}</span>
                  <br />
                  <span className="text-slate/80">{c.msg}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onOpen(item.id)}
                  aria-label={`Agrandir : ${item.caption}`}
                  className={`group block w-full text-left ${right ? '' : 'md:ml-auto'}`}
                  style={{ maxWidth: Math.min(440, Math.round((520 * item.width) / item.height) + 16) }}
                >
                  <Tilt delay={i * 0.8}>
                  <div className="window bg-white/90 p-2 backdrop-blur">
                    <div className="overflow-hidden rounded-[9px]" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                      <MediaView item={item} className="h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                    </div>
                    <div className="flex items-center justify-between px-2 pb-1 pt-3">
                      <span className="font-mono text-[11px] text-slate/50">{item.id}.jpg</span>
                      <span lang="ar" dir="rtl" className="font-ruqaa text-lg text-royal">
                        {c.ar}
                      </span>
                    </div>
                  </div>
                  </Tilt>
                </button>
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      <motion.p
        className="relative mt-16 pl-10 font-mono text-xs text-slate/50 md:pl-0 md:text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-royal">HEAD → main</span> · and many more commits to come 💙
      </motion.p>
    </div>
  )
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const openById = useCallback((id: string) => setOpen(allMedia.findIndex((m) => m.id === id)), [])

  return (
    <section id="gallery" className="relative overflow-hidden bg-gradient-to-b from-[#d3e1ff] via-[#e3ebff] to-[#d8e4ff] px-5 py-24 md:py-36">
      <Aurora />
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <Floaters count={18} tone="burgundy" seed={5} className="opacity-60" />
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="mb-16 md:mb-24">
          <p className="kicker mb-4" dir="ltr">
            04 · ls ./gallery
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 dir="ltr" className="font-display text-[clamp(3rem,12vw,6.5rem)] leading-[0.9] font-light text-night">
              Gal<span className="italic text-royal">lery</span>
            </h2>
            <p lang="ar" dir="rtl" className="font-ar text-2xl font-medium text-slate/80 md:text-3xl">
              {gallery.title}
            </p>
          </div>
        </Reveal>

        <Hero onOpen={openById} />
        <CommitGraph onOpen={openById} />
      </div>

      <Lightbox items={allMedia} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  )
}
