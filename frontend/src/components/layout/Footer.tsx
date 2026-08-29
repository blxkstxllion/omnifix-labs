import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const COLUMNS = [
  { title: 'Explore', links: [
    { to: '/explore', label: 'All Work' },
    { to: '/software', label: 'Software' },
    { to: '/studio', label: 'Studio' },
    { to: '/cad', label: 'CAD Drawings' },
    { to: '/audio', label: 'Audio' },
    { to: '/library', label: 'Library' },
  ]},
  { title: 'Lab', links: [
    { to: '/resources', label: 'Resources' },
    { to: '/technical', label: 'Technical Work' },
    { to: '/engineering', label: 'Engineering Work' },
    { to: '/downloads', label: 'Downloads' },
  ]},
  { title: 'Lab Info', links: [
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]},
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-ink-muted">by Kwesi Agyapong</p>
            <p className="mt-4 font-display text-lg text-ink">Build. Create. Fix. Share.</p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href="https://github.com/blxkstxllion" label="GitHub">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.35 4.7-4.58 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/in/joseph-adjei-agyapong-2a2a18421" label="LinkedIn">
                <path d="M6.94 5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88ZM5.1 8.5h3.68v12H5.1v-12ZM12.9 8.5h3.53v1.64h.05c.49-.93 1.7-1.9 3.5-1.9 3.74 0 4.43 2.46 4.43 5.66v6.6h-3.68v-5.85c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.09v5.96H12.9v-12Z" />
              </SocialLink>
              <SocialLink href="mailto:josephadjeiagyapong@gmail.com" label="Email">
                <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2 7.6 6.2L19.6 7H4.4Zm-.4 1.6V17h18V8.6l-8.4 6.86a1 1 0 0 1-1.2 0L4 8.6Z" />
              </SocialLink>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-ink-faint">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Omni Fix Labs by Kwesi Agyapong. All rights reserved.</p>
          <Link to="/admin" className="hover:text-ink-muted">Admin</Link>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-ink-muted transition-colors hover:border-accent hover:text-accent"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{children}</svg>
    </a>
  )
}
