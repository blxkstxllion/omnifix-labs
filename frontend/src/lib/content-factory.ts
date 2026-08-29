import type { AnyContent, ContentKind } from '@/types/content'

function slugify(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `item-${Date.now()}`
}

interface DraftInput {
  title: string
  description: string
  tags: string[]
}

/** Builds a fully valid, safe-to-render record for a new content item of any kind (used by the admin "Add content" flow). */
export function createDefaultItem(kind: ContentKind, input: DraftInput): AnyContent {
  const slug = slugify(input.title)
  const now = new Date().toISOString().slice(0, 10)
  const base = {
    id: `${kind}-${slug}-${Date.now().toString(36)}`,
    slug,
    title: input.title,
    description: input.description,
    tags: input.tags,
    featured: false,
    status: 'draft' as const,
    publishedAt: now,
    updatedAt: now,
    accent: 'accent' as const,
  }

  switch (kind) {
    case 'software':
      return {
        ...base, kind, category: 'Software', tagline: input.description, platforms: ['Windows'], status_badge: 'Beta',
        screenshots: [{ alt: `${input.title} screenshot` }], features: [], requirements: [], installation: ['Download the installer and run it.'],
        releases: [{ version: '0.1.0', date: now, changelog: ['Initial release'], files: [{ platform: 'Windows', architecture: 'x64', sizeMB: 20, fileName: `${slug}-0.1.0-win-x64.zip` }] }],
      }
    case 'design':
      return { ...base, kind, category: 'Graphic Design', tools: [], imageCount: 1 }
    case 'cad':
      return { ...base, kind, discipline: 'Mechanical', software: ['AutoCAD'], downloadable: false }
    case 'audio':
      return { ...base, kind, genre: 'Hip-Hop', bpm: 90, key: 'C Minor', durationSeconds: 120, downloadable: false }
    case 'publication':
      return { ...base, kind, author: 'Kwesi Agyapong', category: 'Guides', format: 'PDF', pages: 1, fileSizeMB: 1, free: true, tableOfContents: [] }
    case 'resource':
      return { ...base, kind, type: 'Document', fileSizeMB: 0.5 }
    case 'technical':
    case 'engineering':
      return { ...base, kind, category: 'General', problem: '', approach: '', technology: [], result: '' }
    default:
      throw new Error(`Unknown content kind: ${kind}`)
  }
}
