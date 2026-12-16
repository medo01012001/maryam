import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { readme } from '../config/content'
import { ForgetMeNot, Window } from '../components/Ornaments'
import { Reveal } from '../components/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Readme() {
  return (
    <section id="readme" className="dots-bg relative overflow-hidden bg-ice px-4 py-24 md:py-36">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-sky/40 blur-[100px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center md:mb-14">
          <p className="kicker mb-4" dir="ltr">
            02 · cat README.md
          </p>
          <h2 lang="ar" dir="rtl" className="font-ar text-[clamp(1.9rem,7vw,3rem)] font-medium text-night">
            واحد الرسالة ليك…
          </h2>
        </Reveal>

        <Reveal y={40}>
          <Window
            title={`${readme.file} — preview`}
            right={<BookOpen size={13} className="text-slate/40" />}
            bodyClassName="relative px-6 pb-12 pt-10 sm:px-12 md:px-16"
          >
            <ForgetMeNot className="absolute left-5 top-5 h-10 w-10 opacity-90" inView delay={0.4} />
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={{ show: { transition: { staggerChildren: 0.55, delayChildren: 0.3 } } }}
            >
              <motion.h3
                lang="ar"
                dir="rtl"
                className="flex items-baseline gap-3 border-b border-royal/10 pb-4 font-ar text-3xl font-semibold text-night md:text-4xl"
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.8, ease }}
              >
                <span dir="ltr" className="font-mono text-xl font-normal text-royal/40">
                  #
                </span>
                {readme.heading}
              </motion.h3>

              <div lang="ar" dir="rtl" className="mt-8 space-y-6 text-right">
                {readme.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    className={`font-ar leading-[2.1] text-slate/90 ${
                      i === 0
                        ? 'text-xl font-medium text-night md:text-2xl'
                        : i === 3
                          ? 'border-r-[3px] border-sky pr-4 text-[1.08rem] text-night md:text-[1.15rem]'
                          : 'text-[1.06rem] md:text-[1.15rem]'
                    }`}
                    variants={{ hidden: { opacity: 0, y: 12, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                    transition={{ duration: 0.9, ease }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.div
                className="mt-12 flex items-center justify-between gap-4 border-t border-royal/10 pt-6"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                transition={{ duration: 1 }}
              >
                <span dir="ltr" className="font-mono text-[11px] text-slate/40">
                  last edited · with 💙
                </span>
                <p dir="ltr" lang="fr" className="font-display text-2xl italic text-royal md:text-3xl">
                  {readme.signoff}
                </p>
              </motion.div>
            </motion.div>
          </Window>
        </Reveal>
      </div>
    </section>
  )
}
