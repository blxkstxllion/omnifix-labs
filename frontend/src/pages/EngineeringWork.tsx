import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { CaseStudyCard } from '@/components/cards/CaseStudyCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { CaseStudy } from '@/types/content'

export default function EngineeringWork() {
  useContentStore()
  const items = getByKind<CaseStudy>('engineering')

  return (
    <>
      <Seo title="Engineering Work" description="Materials science, metallurgy, mining and laboratory work by Omni Fix Labs." path="/engineering" />
      <PageHeader eyebrow="Professional Work" title="Engineering Work" subtitle="Materials science, metallurgy, mining, assay and laboratory work — presented to demonstrate capability and experience." />
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 pb-24 sm:px-8">
        {items.length === 0 ? (
          <EmptyState title="Coming soon" description="Engineering case studies are being written up - check back soon." />
        ) : (
          items.map((item) => <div key={item.id} id={item.slug}><CaseStudyCard item={item} /></div>)
        )}
      </div>
    </>
  )
}
