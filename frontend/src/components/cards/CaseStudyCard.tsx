import type { CaseStudy } from '@/types/content'
import { Tag } from '../ui/Badge'

export function CaseStudyCard({ item }: { item: CaseStudy }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-wide" style={{ color: `var(--color-${item.accent})` }}>{item.category}</span>
        <div className="flex gap-1.5">{item.tags.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </div>
      <h3 className="mt-3 font-display text-xl font-semibold text-ink sm:text-2xl">{item.title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{item.description}</p>

      <dl className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Problem</dt>
          <dd className="mt-1.5 text-sm text-ink-muted">{item.problem}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Approach</dt>
          <dd className="mt-1.5 text-sm text-ink-muted">{item.approach}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Technology</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">{item.technology.map((t) => <Tag key={t}>{t}</Tag>)}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Result</dt>
          <dd className="mt-1.5 text-sm text-ink-muted">{item.result}</dd>
        </div>
      </dl>
    </article>
  )
}
