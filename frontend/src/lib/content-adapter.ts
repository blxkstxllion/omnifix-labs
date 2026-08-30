import type { AnyContent, ContentKind } from '@/types/content'

/**
 * Maps between the frontend's per-kind `AnyContent` shapes and the backend's
 * flat `kind` (PascalCase enum string) + `attributes` (single jsonb bag)
 * representation (see `ContentAttributes.cs`). One known, deliberate gap not
 * covered here: `Software.releases` (the backend models releases as a related
 * resource via a separate endpoint, not embedded in the attributes bag) - it
 * round-trips as empty.
 *
 * `screenshots[].src` is derived from the backend's `mediaAssetId` via
 * `mediaFileUrl()` (GET /api/media/{id}/file, the one anonymous-accessible
 * media endpoint) - never stored as a literal URL string.
 */

const MEDIA_FILE_URL_RE = /\/media\/([0-9a-fA-F-]{36})\/file$/

function mediaFileUrl(mediaAssetId: string): string {
  const base = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '')
  return `${base}/media/${mediaAssetId}/file`
}

export interface BackendContentDto {
  id: string
  kind: string
  slug: string
  title: string
  description: string
  tags: string[]
  featured: boolean
  status: string
  accent: string
  publishedAt: string
  updatedAt: string
  attributes: Record<string, unknown>
}

export interface BackendAttributes {
  category?: string | null
  tagline?: string | null
  platforms?: string[]
  statusBadge?: string | null
  screenshots?: { alt: string; caption?: string | null; mediaAssetId?: string | null }[]
  features?: { title: string; description: string }[]
  requirements?: { label: string; value: string }[]
  installation?: string[]
  githubUrl?: string | null
  docsUrl?: string | null
  liveUrl?: string | null
  androidDownloadUrl?: string | null
  windowsDownloadUrl?: string | null
  architecture?: string | null
  security?: string | null
  devStory?: string | null
  tools?: string[]
  imageCount?: number | null
  processConcept?: string | null
  processSteps?: string | null
  processResult?: string | null
  discipline?: string | null
  cadSoftware?: string[]
  downloadable?: boolean | null
  fileSizeMB?: number | null
  genre?: string | null
  bpm?: number | null
  key?: string | null
  durationSeconds?: number | null
  license?: string | null
  author?: string | null
  format?: string | null
  pages?: number | null
  free?: boolean | null
  tableOfContents?: string[]
  resourceType?: string | null
  problem?: string | null
  approach?: string | null
  technology?: string[]
  result?: string | null
}

const KIND_TO_BACKEND: Record<ContentKind, string> = {
  software: 'Software',
  design: 'Design',
  cad: 'Cad',
  audio: 'Audio',
  publication: 'Publication',
  resource: 'Resource',
  technical: 'Technical',
  engineering: 'Engineering',
}

export function kindToBackend(kind: ContentKind): string {
  return KIND_TO_BACKEND[kind]
}

export function kindFromBackend(kind: string): ContentKind {
  return kind.toLowerCase() as ContentKind
}

export function statusToBackend(status: 'draft' | 'published'): string {
  return status === 'published' ? 'Published' : 'Draft'
}

export function statusFromBackend(status: string): 'draft' | 'published' {
  return status.toLowerCase() === 'published' ? 'published' : 'draft'
}

function attributesToBackend(item: AnyContent): BackendAttributes {
  switch (item.kind) {
    case 'software':
      return {
        category: item.category,
        tagline: item.tagline,
        platforms: item.platforms,
        statusBadge: item.status_badge,
        screenshots: item.screenshots.map((s) => ({
          alt: s.alt,
          caption: s.caption ?? null,
          mediaAssetId: (s.src && s.src.match(MEDIA_FILE_URL_RE)?.[1]) ?? null,
        })),
        features: item.features,
        requirements: item.requirements,
        installation: item.installation,
        githubUrl: item.githubUrl ?? null,
        docsUrl: item.docsUrl ?? null,
        liveUrl: item.liveUrl ?? null,
        androidDownloadUrl: item.androidDownloadUrl ?? null,
        windowsDownloadUrl: item.windowsDownloadUrl ?? null,
        problem: item.problem ?? null,
        approach: item.solution ?? null,
        technology: item.technology ?? [],
        architecture: item.architecture ?? null,
        security: item.security ?? null,
        devStory: item.devStory ?? null,
      }
    case 'design':
      return {
        category: item.category,
        tools: item.tools,
        imageCount: item.imageCount,
        processConcept: item.process?.concept ?? null,
        processSteps: item.process?.process ?? null,
        processResult: item.process?.result ?? null,
      }
    case 'cad':
      return {
        discipline: item.discipline,
        cadSoftware: item.software,
        downloadable: item.downloadable,
        fileSizeMB: item.fileSizeMB ?? null,
      }
    case 'audio':
      return {
        genre: item.genre,
        bpm: item.bpm,
        key: item.key,
        durationSeconds: item.durationSeconds,
        downloadable: item.downloadable,
        license: item.license ?? null,
      }
    case 'publication':
      return {
        author: item.author,
        category: item.category,
        format: item.format,
        pages: item.pages,
        fileSizeMB: item.fileSizeMB,
        free: item.free,
        tableOfContents: item.tableOfContents,
      }
    case 'resource':
      return {
        resourceType: item.type,
        fileSizeMB: item.fileSizeMB,
      }
    case 'technical':
    case 'engineering':
      return {
        category: item.category,
        problem: item.problem,
        approach: item.approach,
        technology: item.technology,
        result: item.result,
      }
  }
}

function attributesFromBackend(kind: ContentKind, attrs: BackendAttributes): Omit<AnyContent, keyof AnyContentBase> {
  switch (kind) {
    case 'software':
      return {
        kind,
        category: attrs.category ?? '',
        tagline: attrs.tagline ?? '',
        platforms: (attrs.platforms ?? []) as Software['platforms'],
        status_badge: (attrs.statusBadge ?? 'Beta') as Software['status_badge'],
        screenshots: (attrs.screenshots ?? []).map((s) => ({
          alt: s.alt,
          caption: s.caption ?? undefined,
          src: s.mediaAssetId ? mediaFileUrl(s.mediaAssetId) : undefined,
        })),
        features: attrs.features ?? [],
        requirements: attrs.requirements ?? [],
        installation: attrs.installation ?? [],
        releases: [],
        githubUrl: attrs.githubUrl ?? undefined,
        docsUrl: attrs.docsUrl ?? undefined,
        liveUrl: attrs.liveUrl ?? undefined,
        androidDownloadUrl: attrs.androidDownloadUrl ?? undefined,
        windowsDownloadUrl: attrs.windowsDownloadUrl ?? undefined,
        problem: attrs.problem ?? undefined,
        solution: attrs.approach ?? undefined,
        technology: attrs.technology ?? undefined,
        architecture: attrs.architecture ?? undefined,
        security: attrs.security ?? undefined,
        devStory: attrs.devStory ?? undefined,
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'design':
      return {
        kind,
        category: (attrs.category ?? 'Graphic Design') as Design['category'],
        tools: attrs.tools ?? [],
        imageCount: attrs.imageCount ?? 0,
        process:
          attrs.processConcept || attrs.processSteps || attrs.processResult
            ? { concept: attrs.processConcept ?? undefined, process: attrs.processSteps ?? undefined, result: attrs.processResult ?? undefined }
            : undefined,
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'cad':
      return {
        kind,
        discipline: (attrs.discipline ?? 'Mechanical') as CADDrawing['discipline'],
        software: attrs.cadSoftware ?? [],
        downloadable: attrs.downloadable ?? false,
        fileSizeMB: attrs.fileSizeMB ?? undefined,
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'audio':
      return {
        kind,
        genre: (attrs.genre ?? 'Hip-Hop') as Audio['genre'],
        bpm: attrs.bpm ?? 0,
        key: attrs.key ?? '',
        durationSeconds: attrs.durationSeconds ?? 0,
        downloadable: attrs.downloadable ?? false,
        license: attrs.license ?? undefined,
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'publication':
      return {
        kind,
        author: attrs.author ?? '',
        category: (attrs.category ?? 'Guides') as Publication['category'],
        format: (attrs.format ?? 'PDF') as Publication['format'],
        pages: attrs.pages ?? 0,
        fileSizeMB: attrs.fileSizeMB ?? 0,
        free: attrs.free ?? true,
        tableOfContents: attrs.tableOfContents ?? [],
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'resource':
      return {
        kind,
        type: (attrs.resourceType ?? 'Document') as Resource['type'],
        fileSizeMB: attrs.fileSizeMB ?? 0,
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
    case 'technical':
    case 'engineering':
      return {
        kind,
        category: attrs.category ?? '',
        problem: attrs.problem ?? '',
        approach: attrs.approach ?? '',
        technology: attrs.technology ?? [],
        result: attrs.result ?? '',
      } as unknown as Omit<AnyContent, keyof AnyContentBase>
  }
}

// local helper types so the switch above type-checks against the concrete interfaces
type AnyContentBase = { id: string; slug: string; title: string; description: string; tags: string[]; featured: boolean; status: 'draft' | 'published'; publishedAt: string; updatedAt: string; accent: AnyContent['accent'] }
type Software = Extract<AnyContent, { kind: 'software' }>
type Design = Extract<AnyContent, { kind: 'design' }>
type CADDrawing = Extract<AnyContent, { kind: 'cad' }>
type Audio = Extract<AnyContent, { kind: 'audio' }>
type Publication = Extract<AnyContent, { kind: 'publication' }>
type Resource = Extract<AnyContent, { kind: 'resource' }>

export function fromBackend(dto: BackendContentDto): AnyContent {
  const kind = kindFromBackend(dto.kind)
  const base = {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    description: dto.description,
    tags: dto.tags,
    featured: dto.featured,
    status: statusFromBackend(dto.status),
    publishedAt: dto.publishedAt,
    updatedAt: dto.updatedAt,
    accent: dto.accent as AnyContent['accent'],
  }
  return { ...base, ...attributesFromBackend(kind, dto.attributes as BackendAttributes) } as AnyContent
}

export interface CreateContentRequest {
  kind: string
  title: string
  description: string
  tags: string[]
  accent: string
  attributes: BackendAttributes
}

export function toCreateRequest(item: AnyContent): CreateContentRequest {
  return {
    kind: kindToBackend(item.kind),
    title: item.title,
    description: item.description,
    tags: item.tags,
    accent: item.accent,
    attributes: attributesToBackend(item),
  }
}

export interface UpdateContentRequest {
  title?: string
  description?: string
  tags?: string[]
  featured?: boolean
  status?: string
  accent?: string
  attributes?: BackendAttributes
}

/** `patch` is applied to `current` first so the attributes bag is always sent in full
 * (the backend replaces the whole jsonb column on update, it doesn't merge fields). */
export function toUpdateRequest(current: AnyContent, patch: Partial<AnyContent>): UpdateContentRequest {
  const merged = { ...current, ...patch } as AnyContent
  const request: UpdateContentRequest = {}
  if (patch.title !== undefined) request.title = patch.title
  if (patch.description !== undefined) request.description = patch.description
  if (patch.tags !== undefined) request.tags = patch.tags
  if (patch.featured !== undefined) request.featured = patch.featured
  if (patch.status !== undefined) request.status = statusToBackend(patch.status)
  if (patch.accent !== undefined) request.accent = patch.accent
  request.attributes = attributesToBackend(merged)
  return request
}
