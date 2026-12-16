import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Forget-me-not: a small five-petal blue flower that blooms petal by petal.
 * (Its name says it all for a birthday — "لا تنسني".)
 */
export function ForgetMeNot({
  className,
  delay = 0,
  inView = false,
  petal = '#8DB8FF',
  center = '#F6E7A1',
  stroke = '#2F6BFF',
}: {
  className?: string
  delay?: number
  inView?: boolean
  petal?: string
  center?: string
  stroke?: string
}) {
  const reduce = useReducedMotion()
  const trigger = inView ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } } : { animate: 'show' }
  return (
    <motion.svg viewBox="-30 -30 60 60" className={className} aria-hidden="true" initial="hidden" {...trigger}>
      <motion.g
        animate={reduce ? undefined : { rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.5 }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 72})`}>
            <motion.path
              d="M0 -3 C -9 -8, -10 -21, 0 -25 C 10 -21, 9 -8, 0 -3 Z"
              fill={petal}
              fillOpacity={0.85}
              stroke={stroke}
              strokeWidth={0.8}
              variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
              transition={{ duration: 0.7, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            />
          </g>
        ))}
        <motion.circle
          r={5}
          fill={center}
          stroke="#FFFFFF"
          strokeWidth={1.2}
          variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
          transition={{ type: 'spring', bounce: 0.5, delay: delay + 0.55 }}
        />
      </motion.g>
    </motion.svg>
  )
}

/** A four-point sparkle that twinkles. */
export function Sparkle({ className, color = '#FFFFFF', delay = 0 }: { className?: string; color?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      viewBox="-10 -10 20 20"
      className={className}
      aria-hidden="true"
      animate={reduce ? undefined : { scale: [0.6, 1, 0.6], opacity: [0.3, 1, 0.3], rotate: [0, 45, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <path d="M0 -9 C 1 -2, 2 -1, 9 0 C 2 1, 1 2, 0 9 C -1 2, -2 1, -9 0 C -2 -1, -1 -2, 0 -9 Z" fill={color} />
    </motion.svg>
  )
}

/** A soft ribbon bow, used as a gift accent. */
export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 50" className={className} aria-hidden="true">
      <path d="M40 25 C 26 6, 6 6, 8 22 C 10 36, 28 34, 40 25 Z" fill="#F6C9D6" stroke="#E7A3B8" strokeWidth="1.2" />
      <path d="M40 25 C 54 6, 74 6, 72 22 C 70 36, 52 34, 40 25 Z" fill="#F6C9D6" stroke="#E7A3B8" strokeWidth="1.2" />
      <path d="M38 27 L 30 48 L 36 44 L 40 49 L 42 28 Z" fill="#EFB3C6" />
      <path d="M42 27 L 50 48 L 44 44 L 40 49 Z" fill="#E7A3B8" />
      <circle cx="40" cy="25" r="5" fill="#EFB3C6" stroke="#E7A3B8" />
    </svg>
  )
}

/** macOS-style window chrome around any content. */
export function Window({
  title,
  children,
  dark = false,
  className = '',
  bodyClassName = '',
  right,
}: {
  title: string
  children: ReactNode
  dark?: boolean
  className?: string
  bodyClassName?: string
  right?: ReactNode
}) {
  return (
    <div className={`window ${dark ? 'bg-ink' : 'bg-white'} ${className}`}>
      <div
        className={`flex h-9 items-center gap-2 border-b px-3.5 ${dark ? 'border-white/5 bg-[#0b1731]' : 'border-royal/10 bg-ice/70'}`}
        dir="ltr"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b81]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffd36b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#6ee7b7]" />
        <span className={`ml-2 truncate font-mono text-[11px] ${dark ? 'text-mist/70' : 'text-slate/60'}`}>{title}</span>
        {right && <span className="ml-auto">{right}</span>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
