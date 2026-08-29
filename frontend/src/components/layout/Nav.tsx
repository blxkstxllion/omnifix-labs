import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Logo } from './Logo'
import { SearchOverlay } from '../search/SearchOverlay'
import { ButtonLink } from '../ui/Button'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/software', label: 'Software' },
  { to: '/studio', label: 'Studio' },
  { to: '/audio', label: 'Audio' },
  { to: '/library', label: 'Library' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'border-b border-border bg-bg/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const isActive = l.end ? location.pathname === l.to : location.pathname.startsWith(l.to)
              return (
                <li key={l.to} className="relative">
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {l.label}
                  </NavLink>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_var(--color-accent)]"
                    />
                  )}
                </li>
              )
            })}
          </ul>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="rounded-full p-2.5 text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <ButtonLink to="/downloads" variant="secondary" size="sm" className="border-glow hidden sm:inline-flex">
              Downloads
            </ButtonLink>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="rounded-full p-2.5 text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col gap-1 overflow-y-auto border-l border-border bg-elevated p-6">
            <div className="mb-4 flex items-center justify-between">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Close" className="rounded-full p-2 text-ink-muted hover:bg-surface-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            {[...LINKS, { to: '/downloads', label: 'Downloads', end: false }, { to: '/contact', label: 'Contact', end: false }].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-base font-medium transition-colors ${isActive ? 'bg-accent-soft text-accent' : 'text-ink-muted hover:bg-surface-2 hover:text-ink'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
