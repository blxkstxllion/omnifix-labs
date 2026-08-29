import { motion, useReducedMotion } from 'framer-motion'
import { ButtonLink } from '../ui/Button'
import { HeroBackground } from './HeroBackground'
import { HeroVisual } from './HeroVisual'
import { useParallax } from '@/lib/use-parallax'

interface HeroProps {
  projectCount: number
  downloadCount: number
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export function Hero({ projectCount, downloadCount }: HeroProps) {
  const prefersReducedMotion = useReducedMotion()
  const { x, y, ref } = useParallax()

  return (
    <section
      ref={ref}
      className="relative mx-auto grid max-w-7xl gap-12 overflow-hidden px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-2 lg:items-center lg:gap-16"
    >
      <HeroBackground parallaxX={x} parallaxY={y} />

      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p variants={item} className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="relative flex h-1.5 w-1.5">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          by Kwesi Agyapong
        </motion.p>

        <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl">
          <motion.span variants={item} className="block overflow-hidden">OMNI FIX</motion.span>
          <motion.span variants={item} className="block text-accent">LABS</motion.span>
        </h1>

        <motion.p variants={item} className="mt-5 font-display text-xl text-ink-muted">
          Build. <span className="text-violet">Create.</span> Fix. Share.
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-lg text-base text-ink-muted">
          A creative technology laboratory for software, digital design, AutoCAD, music, technical projects and useful digital resources.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/explore" size="lg" className="btn-sweep hover:-translate-y-0.5">Explore the Lab</ButtonLink>
          <ButtonLink to="/downloads" size="lg" variant="secondary" className="border-glow hover:-translate-y-0.5">Browse Downloads</ButtonLink>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <HeroVisual parallaxX={x} parallaxY={y} projectCount={projectCount} downloadCount={downloadCount} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <span className="motion-safe:animate-scroll-hint flex h-8 w-5 items-start justify-center rounded-full border border-border-strong p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-ink-faint" />
        </span>
      </motion.div>
    </section>
  )
}
