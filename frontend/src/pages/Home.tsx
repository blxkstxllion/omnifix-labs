import { Seo } from '@/components/seo/Seo'
import { Hero } from '@/components/home/Hero'
import { Reveal } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { PortfolioCard } from '@/components/cards/PortfolioCard'
import { KIND_META } from '@/data'
import { getAllContent, getDownloadEvents, getFeatured, getLatest, useContentStore } from '@/lib/content-store'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'

const MotionLink = motion(Link)

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

const CATEGORY_CARDS = [
  { kind: 'software' as const, title: 'Software', description: 'Apps, tools and digital products.', icon: 'M9.75 17 5 12l4.75-5M14.25 7 19 12l-4.75 5' },
  { kind: 'design' as const, title: 'Studio', description: 'Photoshop, graphics, AutoCAD and visual work.', icon: 'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z' },
  { kind: 'audio' as const, title: 'Audio', description: 'Beats, instrumentals and music.', icon: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' },
  { kind: 'publication' as const, title: 'Library', description: 'eBooks, guides and publications.', icon: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z' },
  { kind: 'technical' as const, title: 'Tech', description: 'Data, development and technical projects.', icon: 'M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3' },
  { kind: 'engineering' as const, title: 'Engineering', description: 'Materials, metallurgy, mining and laboratory-related work.', icon: 'M14.7 6.3a4 4 0 0 1-5.4 5.4L5 16l3 3 4.3-4.3a4 4 0 0 1 5.4-5.4z' },
]

export default function Home() {
  const items = useContentStore() // subscribe so featured/latest/counts reflect live admin edits
  const featured = useMemo(() => getFeatured(6), [items])
  const latest = useMemo(() => getLatest(6), [items])
  const projectCount = useMemo(() => getAllContent().length, [items])
  const downloadCount = useMemo(() => getDownloadEvents().length, [items])
  const prefersReducedMotion = useReducedMotion()
  const tiltHover = prefersReducedMotion ? undefined : { y: -4, rotateX: 3, rotateY: -3 }

  return (
    <>
      <Seo
        title="Omni Fix Labs"
        description="A creative technology laboratory for software, digital design, AutoCAD, music, technical projects and useful digital resources — by Kwesi Agyapong."
        path="/"
      />

      <Hero projectCount={projectCount} downloadCount={downloadCount} />

      {/* LAB OVERVIEW */}
      <section className="border-t border-border bg-surface/40 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">What's in the Lab?</h2></Reveal>
          <motion.div
            variants={cardContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            style={{ perspective: 800 }}
          >
            {CATEGORY_CARDS.map((c) => (
              <motion.div key={c.title} variants={cardItem}>
                <MotionLink
                  to={KIND_META[c.kind].route}
                  whileHover={tiltHover}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group block rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 ease-lab hover:border-border-strong"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border" style={{ color: KIND_META[c.kind].color }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={c.icon} strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Browse {c.title} →
                  </span>
                </MotionLink>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Featured Work</h2>
              <Link to="/explore?featured=1" className="hidden text-sm font-medium text-accent hover:underline sm:block">View all →</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((item) => <PortfolioCard key={item.id} item={item} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LATEST RELEASES */}
      <section className="border-t border-border bg-surface/40 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Latest from the Lab</h2>
              <Link to="/explore?sort=latest" className="hidden text-sm font-medium text-accent hover:underline sm:block">View all →</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((item) => <PortfolioCard key={item.id} item={item} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20">
        <Reveal>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-border bg-surface font-display text-3xl font-semibold text-accent sm:h-48 sm:w-48">
              KA
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">About the Lab</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">Kwesi Agyapong</h2>
              <p className="mt-4 max-w-2xl text-base text-ink-muted">
                Kwesi is the creator behind Omni Fix Labs — an engineer and developer working across software, materials science
                and creative media. Omni Fix Labs is where that work actually lives: shipped software, technical drafting,
                design work and music, released as it's made.
              </p>
              <ButtonLink to="/about" variant="secondary" className="border-glow mt-6 hover:-translate-y-0.5">More About the Lab</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-border bg-surface/40 py-24">
        <Reveal>
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Explore everything from the Lab.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/explore" size="lg" className="btn-sweep hover:-translate-y-0.5">Explore the Lab</ButtonLink>
              <ButtonLink to="/downloads" size="lg" variant="secondary" className="border-glow hover:-translate-y-0.5">Downloads</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
