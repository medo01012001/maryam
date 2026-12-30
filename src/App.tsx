import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { scenes, type SceneId } from './config/content'
import { useActiveScene } from './hooks/useActiveScene'
import { ProgressRail } from './components/ProgressRail'
import { SoundToggle } from './components/SoundToggle'
import { ForgetMeNot } from './components/Ornaments'
import { confetti } from './components/confetti'
import { Unlock } from './scenes/Unlock'
import { Boot } from './scenes/Boot'
import { Readme } from './scenes/Readme'
import { MaryamTs } from './scenes/MaryamTs'
import { Gallery } from './scenes/Gallery'
import { Wishes } from './scenes/Wishes'
import { Cake } from './scenes/Cake'

const ids = scenes.map((s) => s.id)
const darkScenes: SceneId[] = ['boot', 'maryam', 'wishes', 'cake']

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [opened, setOpened] = useState(false)
  const main = useRef<HTMLElement>(null)
  const [curtain, setCurtain] = useState(false)
  const active = useActiveScene(ids) as SceneId

  // The gift stays wrapped (scroll locked) until she opens it.
  useEffect(() => {
    document.body.classList.toggle('is-locked', !opened)
    if (!opened) window.scrollTo(0, 0)
  }, [opened])

  // While the code is unsolved, keyboard and screen readers stay on the Unlock screen.
  useEffect(() => {
    main.current?.toggleAttribute('inert', !unlocked)
  }, [unlocked])

  const unlock = () => {
    setUnlocked(true)
    window.setTimeout(() => confetti({ count: 150, originY: 0.45 }), 900)
  }

  const goToReadme = () => window.scrollTo({ top: document.getElementById('readme')?.offsetTop ?? 0, behavior: 'instant' })

  const open = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpened(true)
      requestAnimationFrame(goToReadme)
      return
    }
    setCurtain(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <main ref={main}>
        <Boot ready={unlocked} onOpen={open} />
        <Readme />
        <MaryamTs />
        <Gallery />
        <Wishes />
        <Cake />
      </main>

      {opened && <ProgressRail active={active} />}
      {unlocked && <SoundToggle dark={darkScenes.includes(active)} />}

      <AnimatePresence>{!unlocked && <Unlock onDone={unlock} />}</AnimatePresence>

      {/* gift-opening transition */}
      <AnimatePresence>
        {curtain && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-royal to-[#1d4fd6] text-white"
            initial={{ clipPath: 'circle(0% at 50% 70%)' }}
            animate={{ clipPath: 'circle(150% at 50% 70%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={(def) => {
              if (typeof def === 'object' && def && 'clipPath' in def && String(def.clipPath).startsWith('circle(150')) {
                window.setTimeout(() => {
                  setOpened(true)
                  requestAnimationFrame(() => {
                    goToReadme()
                    window.setTimeout(() => setCurtain(false), 200)
                  })
                }, 500)
              }
            }}
            aria-hidden="true"
          >
            <ForgetMeNot className="h-20 w-20" petal="#FFFFFF" stroke="#FFFFFF" delay={0.3} />
            <motion.p
              className="font-display text-4xl italic md:text-6xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              for you, Maryam.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
