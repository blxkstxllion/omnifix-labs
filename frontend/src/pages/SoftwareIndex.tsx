import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { SoftwareCard } from '@/components/cards/SoftwareCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { Software } from '@/types/content'

export default function SoftwareIndex() {
  useContentStore()
  const items = getByKind<Software>('software')

  return (
    <>
      <Seo title="Software" description="Applications and tools built by Omni Fix Labs." path="/software" />
      <PageHeader eyebrow="Product" title="Software" subtitle="Applications and tools built by Omni Fix Labs." />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        {items.length === 0 ? (
          <EmptyState title="No software published yet" description="Check back soon — new applications are added here as they ship." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <SoftwareCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </>
  )
}
