import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'
import { Button } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Badge'
import { formatDate, formatDuration } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { useToast } from '@/lib/toast-context'
import { useAudioPlayer } from '@/lib/audio-player-context'
import { getBySlug, getByKind, useContentStore } from '@/lib/content-store'
import type { Audio } from '@/types/content'
import NotFound from './NotFound'

export default function AudioDetail() {
  useContentStore()
  const { slug } = useParams()
  const item = getBySlug<Audio>('audio', slug ?? '')
  const { push } = useToast()
  const { current, isPlaying, play, toggle } = useAudioPlayer()
  const allTracks = getByKind<Audio>('audio')

  if (!item) return <NotFound />
  const isCurrent = current?.id === item.id
  const active = isCurrent && isPlaying

  return (
    <>
      <Seo title={item.title} description={item.description} path={`/audio/${item.slug}`} type="article" />
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-faint">
          <Link to="/audio" className="hover:text-ink-muted">Audio</Link> <span aria-hidden="true">/</span> {item.title}
        </nav>

        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-2xl border border-border-strong">
            <GeneratedArt seed={item.slug} kind="audio" accent={item.accent} className="h-full w-full" />
            <button
              onClick={() => (isCurrent ? toggle() : play(item, allTracks))}
              aria-label={active ? 'Pause' : 'Play'}
              className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/50"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg">
                {active ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
                )}
              </span>
            </button>
          </div>
          <div className="flex-1">
            <span className="text-xs font-medium uppercase tracking-wide text-violet">{item.genre}</span>
            <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">{item.title}</h1>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-ink-muted">
              <div><dt className="inline text-ink-faint">BPM </dt><dd className="inline text-ink">{item.bpm}</dd></div>
              <div><dt className="inline text-ink-faint">Key </dt><dd className="inline text-ink">{item.key}</dd></div>
              <div><dt className="inline text-ink-faint">Duration </dt><dd className="inline text-ink">{formatDuration(item.durationSeconds)}</dd></div>
            </dl>
            <p className="mt-4 max-w-lg text-ink-muted">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => (isCurrent ? toggle() : play(item, allTracks))}>{active ? 'Pause' : 'Play Preview'}</Button>
              {item.downloadable && (
                <Button
                  variant="secondary"
                  onClick={() => { triggerDownload(item, `${item.slug}.wav`); push(`${item.title} — download started`, 'success') }}
                >
                  Download
                </Button>
              )}
            </div>
          </div>
        </div>

        {item.license && (
          <div className="mt-10 rounded-xl border border-border bg-surface p-4 text-sm text-ink-muted">
            <span className="font-semibold text-ink">Licensing: </span>{item.license}
          </div>
        )}

        <p className="mt-10 text-xs text-ink-faint">
          Published {formatDate(item.publishedAt)}. Playback above is a generative preview of this track's tempo, key and genre —
          not the final mixed/mastered file.
        </p>
      </div>
    </>
  )
}
