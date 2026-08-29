import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'
import { Button } from '@/components/ui/Button'
import { Badge, Tag } from '@/components/ui/Badge'
import { formatDate, formatFileSize } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { useToast } from '@/lib/toast-context'
import { getBySlug, useContentStore } from '@/lib/content-store'
import type { Publication } from '@/types/content'
import NotFound from './NotFound'

export default function PublicationDetail() {
  useContentStore()
  const { slug } = useParams()
  const item = getBySlug<Publication>('publication', slug ?? '')
  const { push } = useToast()
  if (!item) return <NotFound />

  return (
    <>
      <Seo title={item.title} description={item.description} path={`/library/${item.slug}`} type="article" />
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-faint">
          <Link to="/library" className="hover:text-ink-muted">Library</Link> <span aria-hidden="true">/</span> {item.title}
        </nav>

        <div className="flex flex-col gap-10 sm:flex-row">
          <div className="w-48 shrink-0 overflow-hidden rounded-xl border border-border-strong shadow-xl">
            <GeneratedArt seed={item.slug} kind="publication" accent={item.accent} className="aspect-[3/4] w-full" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-medium uppercase tracking-wide text-blue">{item.category}</span>
            <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">{item.title}</h1>
            <p className="mt-1 text-sm text-ink-faint">by {item.author}</p>
            <p className="mt-4 max-w-xl text-ink-muted">{item.description}</p>
            {item.free && <div className="mt-4"><Badge accent="lime">Free Download</Badge></div>}
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-ink-faint">
              <span>{item.format}</span><span>{item.pages} pages</span><span>{formatFileSize(item.fileSizeMB)}</span>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  triggerDownload(item, `${item.slug}.${item.format.toLowerCase()}`)
                  push(`${item.title} — download started`, 'success')
                }}
              >
                {item.free ? 'Free Download' : `Download (${item.format})`}
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-border pt-10 sm:grid-cols-2">
          <section>
            <h2 className="font-display text-lg font-semibold text-ink">Table of Contents</h2>
            <ol className="mt-4 flex flex-col gap-2">
              {item.tableOfContents.map((c, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-muted">
                  <span className="font-mono text-ink-faint">{String(i + 1).padStart(2, '0')}</span>{c}
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="font-display text-lg font-semibold text-ink">Preview</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border">
              <GeneratedArt seed={`${item.slug}-preview`} kind="publication" accent={item.accent} className="aspect-[4/3] w-full" />
            </div>
            <p className="mt-2 text-xs text-ink-faint">Published {formatDate(item.publishedAt)}</p>
          </section>
        </div>
      </div>
    </>
  )
}
