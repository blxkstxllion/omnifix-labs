import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'
import { Tag } from '@/components/ui/Badge'
import { formatDate } from '@/lib/format'
import { getBySlug, useContentStore } from '@/lib/content-store'
import type { Design } from '@/types/content'
import NotFound from './NotFound'

export default function DesignDetail() {
  useContentStore()
  const { slug } = useParams()
  const item = getBySlug<Design>('design', slug ?? '')
  if (!item) return <NotFound />

  return (
    <>
      <Seo title={item.title} description={item.description} path={`/studio/${item.slug}`} />
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-faint">
          <Link to="/studio" className="hover:text-ink-muted">Studio</Link> <span aria-hidden="true">/</span> {item.title}
        </nav>

        <div className="overflow-hidden rounded-2xl border border-border">
          <GeneratedArt seed={item.slug} kind="design" accent={item.accent} className="aspect-[16/10] w-full" />
        </div>

        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-magenta">{item.category}</span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">{item.title}</h1>
            <p className="mt-4 max-w-2xl text-ink-muted">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
          <dl className="flex shrink-0 flex-col gap-2.5 rounded-xl border border-border bg-surface p-5 text-sm sm:w-56">
            <div className="flex justify-between"><dt className="text-ink-muted">Tools</dt><dd className="text-right text-ink">{item.tools.join(', ')}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Date</dt><dd className="text-ink">{formatDate(item.publishedAt)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Images</dt><dd className="text-ink">{item.imageCount}</dd></div>
          </dl>
        </div>

        {item.process && (item.process.concept || item.process.process || item.process.result) && (
          <div className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {item.process.concept && (
              <div><h2 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Concept</h2><p className="mt-2 text-sm text-ink-muted">{item.process.concept}</p></div>
            )}
            {item.process.process && (
              <div><h2 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Process</h2><p className="mt-2 text-sm text-ink-muted">{item.process.process}</p></div>
            )}
            {item.process.result && (
              <div><h2 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Final Result</h2><p className="mt-2 text-sm text-ink-muted">{item.process.result}</p></div>
            )}
          </div>
        )}

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: Math.min(item.imageCount, 4) }, (_, i) => (
            <GeneratedArt key={i} seed={`${item.slug}-img-${i}`} kind="design" accent={item.accent} className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border" />
          ))}
        </div>
      </div>
    </>
  )
}
