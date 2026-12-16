import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'

/** Slow drifting blurred colour blobs: gives a light section depth and life. */
export function Aurora() {
  const reduce = useReducedMotion()
  const blobs = [
    { c: 'bg-royal/25', s: 'h-[30rem] w-[30rem]', p: '-left-40 top-10', x: [0, 120, 0], y: [0, 80, 0], d: 26 },
    { c: 'bg-sky/45', s: 'h-[26rem] w-[26rem]', p: '-right-32 top-[30%]', x: [0, -100, 0], y: [0, 120, 0], d: 30 },
    { c: 'bg-blush/45', s: 'h-[24rem] w-[24rem]', p: 'left-[20%] top-[55%]', x: [0, 90, 0], y: [0, -90, 0], d: 34 },
    { c: 'bg-azure/25', s: 'h-[28rem] w-[28rem]', p: '-right-20 bottom-0', x: [0, -80, 0], y: [0, -60, 0], d: 28 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[110px] ${b.c} ${b.s} ${b.p}`}
          animate={reduce ? undefined : { x: b.x, y: b.y }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

/**
 * Wraps a photo card: it floats gently, tilts in 3D toward the pointer,
 * and a soft light sweeps across it on hover.
 */
export function Tilt({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 15 })
  const sry = useSpring(ry, { stiffness: 150, damping: 15 })

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      className={`group/tilt relative [perspective:1000px] ${className}`}
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <motion.div onPointerMove={onMove} onPointerLeave={reset} style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }} className="relative">
        {children}
        <span
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[14px]"
          aria-hidden="true"
        >
          <span className="absolute -inset-y-10 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-[1.1s] ease-out group-hover/tilt:left-[130%] group-hover/tilt:opacity-100" />
        </span>
      </motion.div>
    </motion.div>
  )
}
