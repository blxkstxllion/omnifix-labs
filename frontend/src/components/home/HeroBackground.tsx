import { motion, useTransform, type MotionValue } from 'framer-motion'

interface HeroBackgroundProps {
  parallaxX: MotionValue<number>
  parallaxY: MotionValue<number>
}

const PARTICLES = [
  { top: '15%', left: '8%', size: 3, color: 'var(--color-accent)', delay: '0s', dur: '9s' },
  { top: '32%', left: '85%', size: 2, color: 'var(--color-cyan)', delay: '1.2s', dur: '11s' },
  { top: '68%', left: '15%', size: 2.5, color: 'var(--color-violet)', delay: '2.4s', dur: '8s' },
  { top: '80%', left: '70%', size: 2, color: 'var(--color-accent)', delay: '0.6s', dur: '10s' },
  { top: '10%', left: '55%', size: 2, color: 'var(--color-cyan)', delay: '3.1s', dur: '9.5s' },
  { top: '55%', left: '40%', size: 2.5, color: 'var(--color-violet)', delay: '1.8s', dur: '12s' },
]

/** Near-black hero backdrop: faint technical grid, ambient orange/violet/cyan glows that
 * drift very slowly, and a handful of particles that nudge slightly with the cursor. */
export function HeroBackground({ parallaxX, parallaxY }: HeroBackgroundProps) {
  const bgX = useTransform(parallaxX, (v) => v * 2)
  const bgY = useTransform(parallaxY, (v) => v * 2)

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
      <div className="motion-safe:animate-bg-shift absolute -left-1/4 -top-1/3 h-[70%] w-[70%] rounded-full bg-accent/15 blur-[110px]" />
      <div className="motion-safe:animate-bg-shift absolute -right-1/4 top-1/4 h-[60%] w-[60%] rounded-full bg-violet/10 blur-[110px]" style={{ animationDelay: '4s' }} />
      <div className="motion-safe:animate-bg-shift absolute bottom-0 left-1/3 h-[50%] w-[50%] rounded-full bg-cyan/10 blur-[110px]" style={{ animationDelay: '8s' }} />
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="motion-safe:animate-drift absolute rounded-full opacity-50 blur-[0.5px]"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
      </motion.div>
    </div>
  )
}
