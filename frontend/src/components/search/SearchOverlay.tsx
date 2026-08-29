import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { searchContent } from '@/lib/content-store'
import { KIND_META, hrefFor } from '@/data'

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 30)
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
      document.addEventListener('keydown', onKey)
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.removeEventListener('keydown', onKey)
        document.body.style.overflow = prev
      }
    }
  }, [open, onClose])

  if (!open) return null

  const results = searchContent(query).slice(0, 8)

  function goToResults(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      onClose()
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]">
      <button aria-label="Close search" className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Site search" className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-elevated shadow-2xl">
        <form onSubmit={goToResults} className="flex items-center gap-3 border-b border-border px-5 py-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-ink-faint">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search software, designs, CAD, audio, publications…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            aria-label="Search the Lab"
          />
          <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 text-[10px] text-ink-faint sm:block">ESC</kbd>
        </form>
        <div className="max-h-[50vh] overflow-y-auto">
          {query.trim() === '' && (
            <p className="px-5 py-8 text-center text-sm text-ink-faint">Start typing to search across the whole Lab.</p>
          )}
          {query.trim() !== '' && results.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-ink-faint">No results for "{query}".</p>
          )}
          <ul>
            {results.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => { navigate(hrefFor(item)); onClose() }}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-surface-2"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">{item.title}</span>
                    <span className="block truncate text-xs text-ink-faint">{item.description}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-ink-muted">
                    {KIND_META[item.kind].label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {results.length > 0 && (
          <div className="border-t border-border px-5 py-3">
            <button onClick={goToResults} className="text-xs font-medium text-accent hover:underline">
              See all results for "{query}" →
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
