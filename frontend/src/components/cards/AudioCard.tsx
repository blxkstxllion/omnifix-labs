import type { Audio } from '@/types/content'
import { Link } from 'react-router-dom'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { useAudioPlayer } from '@/lib/audio-player-context'
import { formatDuration } from '@/lib/format'
import { hrefFor } from '@/data'
import { Tag } from '../ui/Badge'

export function AudioCard({ item, queue }: { item: Audio; queue: Audio[] }) {
  const { current, isPlaying, play, toggle } = useAudioPlayer()
  const isCurrent = current?.id === item.id
  const active = isCurrent && isPlaying

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-border-strong sm:p-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border sm:h-20 sm:w-20">
        <GeneratedArt seed={item.slug} kind="audio" accent={item.accent} className="h-full w-full" />
        <button
          onClick={() => (isCurrent ? toggle() : play(item, queue))}
          aria-label={active ? `Pause ${item.title}` : `Play ${item.title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink">
            {active ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
            )}
          </span>
        </button>
        {active && (
          <span className="absolute bottom-1 right-1 flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-0.5 animate-pulse-slow rounded-full bg-accent" style={{ height: 6 + i * 3, animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        )}
      </div>

      <Link to={hrefFor(item)} className="min-w-0 flex-1">
        <h3 className="truncate font-display text-sm font-semibold text-ink sm:text-base">{item.title}</h3>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-faint">
          <span>{item.genre}</span><span aria-hidden="true">·</span>
          <span className="font-mono">{item.bpm} BPM</span><span aria-hidden="true">·</span>
          <span className="font-mono">{item.key}</span>
        </div>
        <div className="mt-2 hidden gap-1.5 sm:flex">
          {item.tags.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
      </Link>

      <span className="hidden shrink-0 font-mono text-xs text-ink-faint sm:block">{formatDuration(item.durationSeconds)}</span>
    </div>
  )
}
