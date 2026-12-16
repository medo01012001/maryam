import { motion, useScroll, useSpring } from 'framer-motion'
import { scenes, type SceneId } from '../config/content'
import { scrollToId } from '../hooks/useActiveScene'

const darkScenes: SceneId[] = ['boot', 'maryam', 'wishes', 'cake']

/** Journey indicator styled as an editor's file tree / open tab. */
export function ProgressRail({ active }: { active: SceneId }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const index = scenes.findIndex((s) => s.id === active)
  const dark = darkScenes.includes(active)

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-gradient-to-r from-royal via-sky to-blush"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Mobile: current file as an editor tab */}
      <div
        dir="ltr"
        className={`fixed left-4 top-[max(0.75rem,env(safe-area-inset-top))] z-40 flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-[11px] backdrop-blur-md transition-colors duration-500 md:hidden ${
          dark ? 'bg-white/8 text-mist ring-1 ring-white/10' : 'bg-white/80 text-slate/80 ring-1 ring-royal/10 shadow-[0_2px_10px_rgba(47,107,255,0.08)]'
        }`}
        aria-live="polite"
      >
        <span className="text-azure">{String(index + 1).padStart(2, '0')}</span>
        <span className="opacity-30">/</span>
        <span>{scenes[index]?.file}</span>
      </div>

      {/* Desktop: file tree */}
      <nav
        aria-label="Progression"
        dir="ltr"
        className={`fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 rounded-xl p-2 font-mono text-[11px] backdrop-blur-md transition-colors duration-500 lg:flex ${
          dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-white/70 ring-1 ring-royal/10'
        }`}
      >
        <span className={`px-2 pb-1 pt-0.5 text-[10px] tracking-wider uppercase ${dark ? 'text-mist/40' : 'text-slate/40'}`}>maryam/</span>
        {scenes.map((s, i) => {
          const on = s.id === active
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToId(s.id)}
              aria-current={on ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-md px-2 py-1 text-left transition-all duration-300 ${
                on
                  ? dark
                    ? 'bg-royal/30 text-white'
                    : 'bg-royal/10 text-royal'
                  : dark
                    ? 'text-mist/50 hover:text-mist'
                    : 'text-slate/45 hover:text-slate'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${i <= index ? 'bg-azure' : dark ? 'bg-white/20' : 'bg-slate/20'}`} />
              {s.file}
            </button>
          )
        })}
      </nav>
    </>
  )
}
