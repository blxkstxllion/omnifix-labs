import { motion, useTransform, type MotionValue } from 'framer-motion'
import { CountUp } from './CountUp'

interface HeroVisualProps {
  /** Springed pointer offset (-1..1) from the parent parallax hook. Omit for a static (reduced-motion) render. */
  parallaxX?: MotionValue<number>
  parallaxY?: MotionValue<number>
  /** Real counts from the content store / download log — never invented placeholder numbers. */
  projectCount: number
  downloadCount: number
}

const WAVE_HEIGHTS = [22, 40, 16, 55, 30, 60, 24, 45, 18, 50, 35, 62, 20, 42, 28, 58, 15, 48, 33, 56]

function useLayerOffset(mv: MotionValue<number> | undefined, strength: number) {
  const fallback = useTransform(() => 0)
  return useTransform(mv ?? fallback, (v) => v * strength)
}

/** The Lab's "living system" hero illustration — a floating project window, an animated
 * waveform, and live-looking stat cards, each drifting independently and nudged by
 * cursor-driven parallax at different strengths to read as layered depth. */
export function HeroVisual({ parallaxX, parallaxY, projectCount, downloadCount }: HeroVisualProps) {
  const mainX = useLayerOffset(parallaxX, 6)
  const mainY = useLayerOffset(parallaxY, 6)
  const cardX = useLayerOffset(parallaxX, 16)
  const cardY = useLayerOffset(parallaxY, 16)
  const orbitX = useLayerOffset(parallaxX, 3)
  const orbitY = useLayerOffset(parallaxY, 3)

  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-xl lg:mx-0">
      {/* orbital ring */}
      <motion.svg
        style={{ x: orbitX, y: orbitY }}
        viewBox="0 0 100 100"
        className="motion-safe:animate-orbit pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <ellipse cx="50" cy="50" rx="46" ry="34" fill="none" stroke="var(--color-accent)" strokeWidth="0.3" strokeDasharray="1 4" />
      </motion.svg>
      <motion.svg
        style={{ x: orbitX, y: orbitY }}
        viewBox="0 0 100 100"
        className="motion-safe:animate-orbit-reverse pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <ellipse cx="50" cy="50" rx="38" ry="44" fill="none" stroke="var(--color-violet)" strokeWidth="0.3" strokeDasharray="0.5 5" />
      </motion.svg>

      {/* ambient particles */}
      {[
        { top: '8%', left: '18%', color: 'var(--color-accent)', delay: '0s' },
        { top: '68%', left: '6%', color: 'var(--color-cyan)', delay: '1.4s' },
        { top: '20%', left: '92%', color: 'var(--color-violet)', delay: '2.1s' },
        { top: '85%', left: '78%', color: 'var(--color-accent)', delay: '0.7s' },
        { top: '45%', left: '2%', color: 'var(--color-cyan)', delay: '3s' },
      ].map((p, i) => (
        <span
          key={i}
          className="motion-safe:animate-drift pointer-events-none absolute h-1.5 w-1.5 rounded-full opacity-60 blur-[0.5px]"
          style={{ top: p.top, left: p.left, backgroundColor: p.color, animationDelay: p.delay }}
        />
      ))}

      {/* PROJECTS stat card */}
      <motion.div
        style={{ x: cardX, y: cardY }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="motion-safe:animate-float-medium absolute left-0 top-[6%] z-20 w-32 rounded-xl border border-border bg-elevated/90 p-3.5 shadow-xl backdrop-blur-sm sm:w-36"
      >
        <p className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Projects</p>
        <p className="mt-1 font-display text-2xl font-semibold text-ink">
          <CountUp value={projectCount} />
        </p>
        <p className="mt-0.5 text-[11px] text-success">published in the Lab</p>
      </motion.div>

      {/* main project window */}
      <motion.div
        style={{ x: mainX, y: mainY }}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="motion-safe:animate-float-slow absolute left-[16%] top-[16%] z-10 w-[68%] rounded-2xl border border-border-strong bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-1.5 rounded-t-2xl border-b border-border bg-surface-2 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        </div>
        <div className="flex items-center gap-4 p-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent-soft text-accent">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <div className="flex-1 space-y-2">
            <span className="block h-2.5 w-4/5 rounded-full bg-ink-faint/40" />
            <span className="block h-2.5 w-3/5 rounded-full bg-ink-faint/25" />
            <span className="block h-2.5 w-2/5 rounded-full bg-ink-faint/15" />
          </div>
        </div>
        {/* waveform */}
        <div className="flex h-14 items-end gap-[3px] px-5 pb-4">
          {WAVE_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="motion-safe:animate-waveform w-full rounded-full bg-gradient-to-t from-violet to-cyan"
              style={{ height: `${h}%`, animationDelay: `${i * 70}ms`, backgroundColor: i % 2 === 0 ? 'var(--color-violet)' : 'var(--color-cyan)' }}
            />
          ))}
        </div>
      </motion.div>

      {/* DOWNLOADS stat card */}
      <motion.div
        style={{ x: cardX, y: cardY }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="motion-safe:animate-float-fast absolute bottom-[10%] left-[4%] z-20 w-32 rounded-xl border border-border bg-elevated/90 p-3.5 shadow-xl backdrop-blur-sm sm:w-36"
      >
        <p className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Downloads</p>
        <p className="mt-1 font-display text-2xl font-semibold text-ink">
          <CountUp value={downloadCount} />
        </p>
        <p className="mt-0.5 text-[11px] text-accent">this session</p>
      </motion.div>

      {/* STATUS card */}
      <motion.div
        style={{ x: cardX, y: cardY }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="motion-safe:animate-float-medium absolute bottom-[2%] right-0 z-20 rounded-xl border border-border bg-elevated/90 px-4 py-3 shadow-xl backdrop-blur-sm"
      >
        <p className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Status</p>
        <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-ink">
          <span className="relative flex h-2 w-2">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          Lab active
        </p>
      </motion.div>
    </div>
  )
}
