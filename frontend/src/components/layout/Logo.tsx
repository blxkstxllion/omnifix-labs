import { Link } from 'react-router-dom'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Omni Fix Labs — Home">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="8" stroke="var(--color-accent)" strokeWidth="1.5" />
        <path d="M9 21 L16 9 L23 21" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="16" cy="21" r="1.6" fill="var(--color-accent)" className="transition-transform duration-300 group-hover:scale-125" />
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
        OMNI FIX LABS
      </span>
    </Link>
  )
}
