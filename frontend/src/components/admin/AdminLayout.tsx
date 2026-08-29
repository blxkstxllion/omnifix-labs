import { NavLink, Outlet, Link } from 'react-router-dom'
import { useAdminAuth } from '@/lib/admin-auth'
import { useState } from 'react'

const LINKS = [
  { to: '/admin', label: 'Dashboard', end: true, icon: 'M4 13h6V4H4zM14 20h6v-9h-6zM14 4v5h6V4zM4 20h6v-4H4z' },
  { to: '/admin/content', label: 'Content', end: false, icon: 'M4 6h16M4 12h16M4 18h10' },
  { to: '/admin/software', label: 'Software', end: false, icon: 'M9.75 17 5 12l4.75-5M14.25 7 19 12l-4.75 5' },
  { to: '/admin/releases', label: 'Releases', end: false, icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
  { to: '/admin/media', label: 'Media', end: false, icon: 'M4 4h16v16H4zM4 15l4-4 4 4 5-5 3 3' },
  { to: '/admin/analytics', label: 'Downloads', end: false, icon: 'M3 3v18h18M7 15l4-6 3 4 5-8' },
  { to: '/admin/settings', label: 'Settings', end: false, icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19.4 12.9a7.4 7.4 0 0 0 0-1.8l2-1.5-2-3.4-2.3.9a7.6 7.6 0 0 0-1.6-.9L15 4h-4l-.5 2.2a7.6 7.6 0 0 0-1.6.9l-2.3-.9-2 3.4 2 1.5a7.4 7.4 0 0 0 0 1.8l-2 1.5 2 3.4 2.3-.9c.5.4 1 .7 1.6.9L11 20h4l.5-2.2c.6-.2 1.1-.5 1.6-.9l2.3.9 2-3.4z' },
]

export function AdminLayout() {
  const { logout } = useAdminAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-bg">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-border bg-surface transition-transform lg:static lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center gap-2 border-b border-border px-5">
          <Link to="/" className="font-display text-sm font-semibold text-ink">OMNI FIX LABS</Link>
        </div>
        <p className="px-5 pt-4 text-[10px] font-semibold uppercase tracking-widest text-ink-faint">Admin</p>
        <nav className="flex flex-col gap-1 p-3" aria-label="Admin">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-accent-soft text-accent' : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
                }`
              }
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0">
                <path d={l.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute inset-x-0 bottom-0 border-t border-border p-3">
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-surface-2 hover:text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Log out
          </button>
        </div>
      </aside>

      {mobileOpen && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-5 lg:hidden">
          <span className="font-display text-sm font-semibold text-ink">Admin</span>
          <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-ink-muted hover:bg-surface-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </header>
        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
