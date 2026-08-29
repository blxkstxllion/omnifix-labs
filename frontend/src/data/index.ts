import type { AnyContent, ContentKind } from '@/types/content'
import { software } from './software'
import { designs } from './designs'
import { cadDrawings } from './cad'
import { audio } from './audio'
import { publications } from './publications'
import { resources } from './resources'
import { technicalWork, engineeringWork } from './caseStudies'

export { software, designs, cadDrawings, audio, publications, resources, technicalWork, engineeringWork }

/** Human label + route base + card accent used across grids, filters and search. */
export const KIND_META: Record<ContentKind, { label: string; plural: string; route: string; color: string }> = {
  software: { label: 'Software', plural: 'Software', route: '/software', color: 'var(--color-cyan)' },
  design: { label: 'Design', plural: 'Studio', route: '/studio', color: 'var(--color-magenta)' },
  cad: { label: 'AutoCAD', plural: 'CAD Drawings', route: '/cad', color: 'var(--color-lime)' },
  audio: { label: 'Audio', plural: 'Audio', route: '/audio', color: 'var(--color-violet)' },
  publication: { label: 'Publication', plural: 'Library', route: '/library', color: 'var(--color-blue)' },
  resource: { label: 'Resource', plural: 'Resources', route: '/resources', color: 'var(--color-accent)' },
  technical: { label: 'Technical Project', plural: 'Technical Work', route: '/technical', color: 'var(--color-cyan)' },
  engineering: { label: 'Engineering', plural: 'Engineering Work', route: '/engineering', color: 'var(--color-blue)' },
}

export function hrefFor(item: AnyContent): string {
  return `${KIND_META[item.kind].route}/${item.slug}`
}

/**
 * Raw combined seed data (includes drafts) used ONLY to initialize the live
 * content store (see lib/content-store.ts) on first load. Pages should read
 * from the store, not from here, so admin edits are reflected everywhere.
 */
export function seedContent(): AnyContent[] {
  return [
    ...software,
    ...designs,
    ...cadDrawings,
    ...audio,
    ...publications,
    ...resources,
    ...technicalWork,
    ...engineeringWork,
  ]
}
