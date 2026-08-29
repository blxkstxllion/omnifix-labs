import { Link } from 'react-router-dom'
import { useAudioPlayer } from '@/lib/audio-player-context'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { formatDuration } from '@/lib/format'
import { hrefFor } from '@/data'

export function AudioPlayerBar() {
  const { current, isPlaying, currentTime, volume, toggle, seek, setVolume, next, prev, close, queue } = useAudioPlayer()

  if (!current) return null

  return (
    <div
      role="region"
      aria-label="Audio player"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-elevated/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-8">
        <Link to={hrefFor(current)} className="flex min-w-0 flex-1 items-center gap-3 sm:flex-initial sm:w-64">
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border">
            <GeneratedArt seed={current.slug} kind="audio" accent={current.accent} className="h-full w-full" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-ink">{current.title}</span>
            <span className="block truncate text-xs text-ink-faint">{current.genre} · {current.bpm} BPM</span>
          </span>
        </Link>

        <div className="hidden flex-1 flex-col items-center gap-1 sm:flex">
          <div className="flex items-center gap-3">
            <button onClick={prev} disabled={queue.length < 2} aria-label="Previous track" className="text-ink-muted hover:text-ink disabled:opacity-30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zM20 6 10 12l10 6z" /></svg>
            </button>
            <button
              onClick={toggle}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink transition hover:brightness-110"
            >
              {isPlaying ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <button onClick={next} disabled={queue.length < 2} aria-label="Next track" className="text-ink-muted hover:text-ink disabled:opacity-30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2zM4 6l10 6-10 6z" /></svg>
            </button>
          </div>
          <div className="flex w-full max-w-md items-center gap-2">
            <span className="w-9 text-right text-[11px] tabular-nums text-ink-faint">{formatDuration(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={current.durationSeconds}
              step={0.1}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek"
              className="h-1 w-full accent-[var(--color-accent)]"
            />
            <span className="w-9 text-[11px] tabular-nums text-ink-faint">{formatDuration(current.durationSeconds)}</span>
          </div>
        </div>

        <button
          onClick={toggle}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink sm:hidden"
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-faint">
            <path d="M11 5 6 9H2v6h4l5 4V5ZM19 5a9 9 0 0 1 0 14M15.5 8.5a5 5 0 0 1 0 7" />
          </svg>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
            className="h-1 w-20 accent-[var(--color-accent)]"
          />
        </div>

        <button onClick={close} aria-label="Close player" className="shrink-0 rounded-full p-2 text-ink-faint hover:bg-surface-2 hover:text-ink">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
  )
}
