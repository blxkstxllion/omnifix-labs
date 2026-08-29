import type { AnyContent } from '@/types/content'
import { SoftwareCard } from './SoftwareCard'
import { DesignCard } from './DesignCard'
import { CadPreviewCard } from './CadPreviewCard'
import { AudioCard } from './AudioCard'
import { PublicationCard } from './PublicationCard'
import { ResourceCard } from './ResourceCard'
import { CaseStudyPreviewCard } from './CaseStudyPreviewCard'

/** Dispatches to the kind-appropriate card so mixed grids (Explore, Featured, Latest, Search) still respect §49. */
export function PortfolioCard({ item }: { item: AnyContent }) {
  switch (item.kind) {
    case 'software': return <SoftwareCard item={item} />
    case 'design': return <DesignCard item={item} />
    case 'cad': return <CadPreviewCard item={item} />
    case 'audio': return <AudioCard item={item} queue={[item]} />
    case 'publication': return <PublicationCard item={item} />
    case 'resource': return <ResourceCard item={item} />
    case 'technical':
    case 'engineering':
      return <CaseStudyPreviewCard item={item} />
    default:
      return null
  }
}
