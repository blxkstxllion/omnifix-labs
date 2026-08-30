import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'
import { Button, ButtonLink } from '@/components/ui/Button'
import { StatusDot } from '@/components/ui/Badge'
import { Tag } from '@/components/ui/Badge'
import { formatDate, formatFileSize } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { useToast } from '@/lib/toast-context'
import { getBySlug, useContentStore } from '@/lib/content-store'
import type { Software } from '@/types/content'
import NotFound from './NotFound'

export default function SoftwareDetail() {
  useContentStore()
  const { slug } = useParams()
  const item = getBySlug<Software>('software', slug ?? '')
  const { push } = useToast()

  if (!item) return <NotFound />
  const latest = item.releases[0]
  const downloadFile = latest?.files[0]

  return (
    <>
      <Seo title={item.title} description={item.tagline} path={`/software/${item.slug}`} type="product" />

      <div className="border-b border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-faint">
            <Link to="/software" className="hover:text-ink-muted">Software</Link> <span aria-hidden="true">/</span> {item.title}
          </nav>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border-strong">
                <GeneratedArt seed={item.slug} kind="software" accent={item.accent} className="h-full w-full" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{item.title}</h1>
                  <StatusDot status={item.status_badge} />
                </div>
                <p className="mt-2 max-w-xl text-ink-muted">{item.tagline}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-faint">
                  <span>v{latest?.version}</span>
                  <span>{item.platforms.join(' · ')}</span>
                  <span>Updated {formatDate(item.updatedAt)}</span>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              {downloadFile ? (
                <Button
                  size="lg"
                  onClick={() => {
                    triggerDownload(item, downloadFile.fileName)
                    push(`${item.title} ${latest?.version} — download started`, 'success')
                  }}
                >
                  Download v{latest?.version}
                </Button>
              ) : item.liveUrl ? (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                >
                  Open App
                </a>
              ) : !item.androidDownloadUrl && !item.windowsDownloadUrl ? (
                <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong px-6 text-sm font-medium text-ink-faint">
                  Not yet publicly available
                </span>
              ) : null}
              {item.androidDownloadUrl && (
                <a
                  href={item.androidDownloadUrl}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Download for Android
                </a>
              )}
              {item.windowsDownloadUrl && (
                <a
                  href={item.windowsDownloadUrl}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Download for Windows
                </a>
              )}
              {item.docsUrl && <ButtonLink to={item.docsUrl} variant="secondary" size="lg">Documentation</ButtonLink>}
              {item.githubUrl && (
                <a href={item.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-accent hover:text-accent">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-16">
          {item.screenshots.length > 0 && (
            <section aria-labelledby="screenshots-h">
              <h2 id="screenshots-h" className="font-display text-xl font-semibold text-ink">Screenshots</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {item.screenshots.map((s, i) => (
                  <figure key={i} className="overflow-hidden rounded-xl border border-border">
                    {s.src ? (
                      <img src={s.src} alt={s.alt} className="aspect-video w-full object-cover object-top" loading="lazy" />
                    ) : (
                      <GeneratedArt seed={`${item.slug}-shot-${i}`} kind="software" accent={item.accent} className="aspect-video w-full" />
                    )}
                    {s.caption && <figcaption className="border-t border-border bg-surface px-3 py-2 text-xs text-ink-muted">{s.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="overview-h">
            <h2 id="overview-h" className="font-display text-xl font-semibold text-ink">Overview</h2>
            <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.description}</p>
          </section>

          {item.problem && (
            <section aria-labelledby="problem-h">
              <h2 id="problem-h" className="font-display text-xl font-semibold text-ink">Problem</h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.problem}</p>
            </section>
          )}

          {item.solution && (
            <section aria-labelledby="solution-h">
              <h2 id="solution-h" className="font-display text-xl font-semibold text-ink">Solution</h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.solution}</p>
            </section>
          )}

          {item.architecture && (
            <section aria-labelledby="architecture-h">
              <h2 id="architecture-h" className="font-display text-xl font-semibold text-ink">Architecture</h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.architecture}</p>
            </section>
          )}

          {item.features.length > 0 && (
            <section aria-labelledby="features-h">
              <h2 id="features-h" className="font-display text-xl font-semibold text-ink">Key Capabilities</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {item.features.map((f) => (
                  <div key={f.title} className="rounded-xl border border-border bg-surface p-4">
                    <h3 className="text-sm font-semibold text-ink">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted">{f.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {item.technology && item.technology.length > 0 && (
            <section aria-labelledby="technology-h">
              <h2 id="technology-h" className="font-display text-xl font-semibold text-ink">Technology</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.technology.map((t) => (
                  <span key={t} className="rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-muted">
                    {t}
                  </span>
                ))}
              </div>
            </section>
          )}

          {item.security && (
            <section aria-labelledby="security-h">
              <h2 id="security-h" className="font-display text-xl font-semibold text-ink">Security &amp; Reliability</h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.security}</p>
            </section>
          )}

          {item.devStory && (
            <section aria-labelledby="devstory-h">
              <h2 id="devstory-h" className="font-display text-xl font-semibold text-ink">Development Story</h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-ink-muted">{item.devStory}</p>
            </section>
          )}

          {item.requirements.length > 0 && (
            <section aria-labelledby="requirements-h">
              <h2 id="requirements-h" className="font-display text-xl font-semibold text-ink">Requirements</h2>
              <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
                {item.requirements.map((r) => (
                  <div key={r.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                    <dt className="text-ink-muted">{r.label}</dt>
                    <dd className="text-right font-mono text-ink">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {item.installation.length > 0 && (
            <section aria-labelledby="install-h">
              <h2 id="install-h" className="font-display text-xl font-semibold text-ink">Installation</h2>
              <ol className="mt-6 flex flex-col gap-3">
                {item.installation.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-ink-muted">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-2 font-mono text-xs text-accent">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(item.liveUrl || item.androidDownloadUrl || item.windowsDownloadUrl) && (
            <section aria-labelledby="launch-h" className="rounded-2xl border border-border-strong bg-surface p-8 text-center">
              <h2 id="launch-h" className="font-display text-xl font-semibold text-ink">See it in action</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                {item.title} is live and ready to explore{(item.androidDownloadUrl || item.windowsDownloadUrl) && ' — or install it directly'}.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                  >
                    Launch App
                  </a>
                )}
                {item.androidDownloadUrl && (
                  <a
                    href={item.androidDownloadUrl}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong px-6 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Download for Android
                  </a>
                )}
                {item.windowsDownloadUrl && (
                  <a
                    href={item.windowsDownloadUrl}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong px-6 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Download for Windows
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">
              {downloadFile ? 'Release Information' : 'Status'}
            </h3>
            <dl className="mt-4 flex flex-col gap-2.5 text-sm">
              {downloadFile ? (
                <>
                  <div className="flex justify-between"><dt className="text-ink-muted">Current version</dt><dd className="font-mono text-ink">{latest?.version}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink-muted">Release date</dt><dd className="text-ink">{latest && formatDate(latest.date)}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink-muted">File size</dt><dd className="text-ink">{formatFileSize(downloadFile.sizeMB)}</dd></div>
                </>
              ) : (
                <>
                  <div className="flex justify-between"><dt className="text-ink-muted">Status</dt><dd className="text-ink">{item.status_badge}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink-muted">Last updated</dt><dd className="text-ink">{formatDate(item.updatedAt)}</dd></div>
                </>
              )}
            </dl>
          </div>

          {item.releases.length > 0 && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">
                {downloadFile ? 'Changelog' : 'Development log'}
              </h3>
              <div className="mt-4 flex flex-col gap-5">
                {item.releases.map((r) => (
                  <div key={r.version}>
                    <p className="flex items-baseline justify-between font-mono text-xs text-ink-faint">
                      <span className="text-ink">v{r.version}</span>{formatDate(r.date)}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {r.changelog.map((c, i) => (
                        <li key={i} className="flex gap-2 text-xs text-ink-muted"><span className="text-accent">–</span>{c}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </aside>
      </div>
    </>
  )
}
