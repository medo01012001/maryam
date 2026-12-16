import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { pauseMusic, playMusic } from './music'

/** Optional background music — off until the visitor turns it on. */
export function SoundToggle({ dark = false }: { dark?: boolean }) {
  const [on, setOn] = useState(false)

  useEffect(() => () => pauseMusic(), [])

  const toggle = () => {
    if (on) {
      pauseMusic()
      setOn(false)
    } else {
      setOn(true)
      playMusic().catch(() => setOn(false))
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Couper la musique' : 'Mettre une musique douce'}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-11 items-center gap-2 rounded-full px-4 text-xs tracking-[0.14em] uppercase backdrop-blur-md transition-all duration-500 hover:scale-[1.03] active:scale-95 md:right-6 ${
        dark ? 'bg-white/10 text-pearl ring-1 ring-white/20' : 'bg-pearl/80 text-royal ring-1 ring-royal/15 shadow-[0_4px_18px_rgba(47,107,255,0.12)]'
      }`}
    >
      {on ? <Volume2 size={16} strokeWidth={1.5} /> : <VolumeX size={16} strokeWidth={1.5} />}
      <span className="hidden sm:inline">{on ? 'Music' : 'Sound'}</span>
      {on && (
        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-[2px] rounded-full bg-current"
              style={{ height: '100%', animation: `eq 1.${2 + i}s ease-in-out ${i * 0.15}s infinite alternate` }}
            />
          ))}
          <style>{`@keyframes eq{from{transform:scaleY(.3)}to{transform:scaleY(1)}}`}</style>
        </span>
      )}
    </button>
  )
}
