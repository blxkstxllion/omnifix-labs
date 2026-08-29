import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { CaseStudyCard } from '@/components/cards/CaseStudyCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { CaseStudy } from '@/types/content'

export default function TechnicalWork() {
  useContentStore()
  const items = getByKind<CaseStudy>('technical')

  return (
    <>
      <Seo title="Technical Work" description="Data analysis, automation, web development and software engineering projects by Omni Fix Labs." path="/technical" />
      <PageHeader eyebrow="Case Studies" title="Technical Work" subtitle="Data analysis, Excel dashboards, automation, web development, software engineering and AI experiments — presented as case studies, not documentation." />
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 pb-24 sm:px-8">
        {items.length === 0 ? (
          <EmptyState title="Coming soon" description="Technical case studies are being written up - check back soon." />
        ) : (
          items.map((item) => <div key={item.id} id={item.slug}><CaseStudyCard item={item} /></div>)
        )}
      </div>
    </>
  )
}
