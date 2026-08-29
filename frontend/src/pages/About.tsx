import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink } from '@/components/ui/Button'

const CAPABILITIES = [
  { title: 'Technology', items: ['Software Development', 'Data Analysis', 'Automation'], color: 'cyan' as const },
  { title: 'Engineering', items: ['Materials Science', 'Metallurgy', 'Mining / Laboratory', 'AutoCAD Drafting'], color: 'lime' as const },
  { title: 'Creative', items: ['Graphic Design', 'Photoshop', 'Music'], color: 'magenta' as const },
  { title: 'Productivity', items: ['Microsoft Office', 'Technical Reporting', 'Documentation'], color: 'blue' as const },
]

export default function About() {
  return (
    <>
      <Seo title="About Omni Fix Labs" description="Who Kwesi Agyapong is, why Omni Fix Labs exists, and the philosophy behind the Lab." path="/about" />
      <PageHeader eyebrow="The Lab" title="About Omni Fix Labs" />

      <div className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-display text-2xl font-semibold text-accent">
            KA
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Kwesi Agyapong</h2>
            <p className="mt-3 max-w-2xl text-ink-muted">
              Kwesi is an engineer and developer who builds things across two worlds that don't usually share a portfolio:
              hands-on technical work — materials, metallurgy, laboratory systems, AutoCAD drafting — and digital creative
              work — software, design and music. Omni Fix Labs exists to put both under one roof instead of splitting them
              across a GitHub profile, a Behance page and a SoundCloud nobody finds.
            </p>
            <p className="mt-4 max-w-2xl text-ink-muted">
              The name is the mission statement. <strong className="text-ink">Omni</strong> — everything, across
              disciplines. <strong className="text-ink">Fix</strong> — the instinct to find what's broken, inefficient
              or missing, and build the thing that solves it. <strong className="text-ink">Labs</strong> — because it's
              a place for ongoing work, not a finished showcase.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="font-display text-2xl text-ink sm:text-3xl">Build. Create. Fix. Share.</p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink-muted">
            Every project in the Lab follows the same loop: build something that works, create it with intention, fix
            what doesn't hold up, and ship it where someone else can actually use it.
          </p>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-xl font-semibold text-ink">Capability Areas</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="font-display text-base font-semibold" style={{ color: `var(--color-${c.color})` }}>{c.title}</h3>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {c.items.map((i) => <li key={i} className="text-sm text-ink-muted">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Professional Links</h2>
            <p className="mt-1 text-sm text-ink-muted">Find the work, the code and a direct line.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://github.com/blxkstxllion" target="_blank" rel="noreferrer" className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink-muted hover:border-accent hover:text-accent">GitHub</a>
            <a href="https://www.linkedin.com/in/joseph-adjei-agyapong-2a2a18421" target="_blank" rel="noreferrer" className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink-muted hover:border-accent hover:text-accent">LinkedIn</a>
            <a href="/cv/joseph-adjei-agyapong-cv.pdf" target="_blank" rel="noreferrer" className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink-muted hover:border-accent hover:text-accent">Download CV</a>
            <ButtonLink to="/contact" size="sm">Email / Contact</ButtonLink>
          </div>
        </div>
      </div>
    </>
  )
}
