import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, useReducedMotion, type MotionValue } from 'framer-motion'

export interface Parallax {
  x: MotionValue<number>
  y: MotionValue<number>
  ref: React.RefObject<HTMLDivElement | null>
}

/**
 * Tracks pointer position within `ref`'s bounding box, normalized to roughly
 * -1..1 from center, springed for smooth motion. Returns static 0 values
 * (no listeners attached) when the user prefers reduced motion.
 */
export function useParallax(): Parallax {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.5 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.5 })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const el = ref.current
    if (!el) return

    function onPointerMove(e: PointerEvent) {
      const rect = el!.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      rawX.set(px * 2)
      rawY.set(py * 2)
    }
    function onPointerLeave() {
      rawX.set(0)
      rawY.set(0)
    }

    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerleave', onPointerLeave)
    return () => {
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [prefersReducedMotion, rawX, rawY])

  return { x, y, ref }
}
