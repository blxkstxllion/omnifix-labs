// ============================================================================
// OMNI FIX LABS — content model
// Minimum content types per spec §30: Project, Software, Design, CADDrawing,
// Audio, Publication, Resource. Each type carries fields appropriate to how
// it is actually presented (§49) rather than sharing one generic shape.
// ============================================================================

export type ContentKind =
  | 'software'
  | 'design'
  | 'cad'
  | 'audio'
  | 'publication'
  | 'resource'
  | 'technical'
  | 'engineering'

export type AccentColor = 'accent' | 'cyan' | 'magenta' | 'violet' | 'lime' | 'blue'

/** Fields shared by every publishable content record. */
export interface BaseContent {
  id: string
  slug: string
  title: string
  description: string
  tags: string[]
  featured: boolean
  status: 'draft' | 'published'
  publishedAt: string // ISO date
  updatedAt: string // ISO date
  /** CSS gradient/token used for generated cover art when no image asset exists. */
  accent: AccentColor
}

// ---------------------------------------------------------------------------
// Software
// ---------------------------------------------------------------------------
export interface SoftwareRelease {
  version: string
  date: string
  changelog: string[]
  files: {
    platform: 'Windows' | 'macOS' | 'Linux'
    architecture: 'x64' | 'arm64'
    sizeMB: number
    fileName: string
  }[]
}

export interface SoftwareRequirement {
  label: string
  value: string
}

export interface Software extends BaseContent {
  kind: 'software'
  category: string
  tagline: string
  platforms: ('Windows' | 'macOS' | 'Linux' | 'Web' | 'Android')[]
  status_badge: 'Active' | 'Beta' | 'Archived'
  /** src is a real captured screenshot path (public/screenshots/...) - when absent, the
   * detail page falls back to generated placeholder art instead of claiming a fake image. */
  screenshots: { alt: string; caption?: string; src?: string }[]
  features: { title: string; description: string }[]
  requirements: SoftwareRequirement[]
  installation: string[]
  releases: SoftwareRelease[]
  githubUrl?: string
  docsUrl?: string
  /** Direct link to a real, externally-hosted installer - distinct from `releases`, which
   * models a file this site itself stores (not yet wired to a real download endpoint). */
  androidDownloadUrl?: string
  windowsDownloadUrl?: string
  /** For web apps with nothing to download - link to the live app instead. Takes priority
   * over the releases/download flow when both a liveUrl and files are absent. */
  liveUrl?: string
  /** Case-study narrative sections - all optional, rendered only when present so a plain
   * software entry without this content doesn't show empty sections. */
  problem?: string
  solution?: string
  architecture?: string
  technology?: string[]
  security?: string
  devStory?: string
}

// ---------------------------------------------------------------------------
// Design (Studio)
// ---------------------------------------------------------------------------
export interface Design extends BaseContent {
  kind: 'design'
  category:
    | 'Photoshop'
    | 'Graphic Design'
    | 'Posters'
    | 'Flyers'
    | 'Branding'
    | 'Album Artwork'
    | 'Photo Manipulation'
    | 'UI Design'
  tools: string[]
  imageCount: number
  process?: { concept?: string; process?: string; result?: string }
}

// ---------------------------------------------------------------------------
// CAD Drawings
// ---------------------------------------------------------------------------
export interface CADDrawing extends BaseContent {
  kind: 'cad'
  discipline: 'Mechanical' | 'Civil' | 'Electrical' | 'Architectural' | 'Industrial'
  software: string[]
  downloadable: boolean
  fileSizeMB?: number
}

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------
export interface Audio extends BaseContent {
  kind: 'audio'
  genre: 'Hip-Hop' | 'Drill' | 'Afrobeats' | 'Trap' | 'R&B'
  bpm: number
  key: string
  durationSeconds: number
  downloadable: boolean
  license?: string
}

// ---------------------------------------------------------------------------
// Publication (Library)
// ---------------------------------------------------------------------------
export interface Publication extends BaseContent {
  kind: 'publication'
  author: string
  category: 'eBooks' | 'Guides' | 'Tutorials' | 'Technical' | 'Business' | 'Creative' | 'Educational'
  format: 'PDF' | 'EPUB'
  pages: number
  fileSizeMB: number
  free: boolean
  tableOfContents: string[]
}

// ---------------------------------------------------------------------------
// Resource
// ---------------------------------------------------------------------------
export interface Resource extends BaseContent {
  kind: 'resource'
  type: 'Template' | 'Document' | 'Checklist' | 'Tool' | 'Reference'
  fileSizeMB: number
}

// ---------------------------------------------------------------------------
// Technical / Engineering case studies
// ---------------------------------------------------------------------------
export interface CaseStudy extends BaseContent {
  kind: 'technical' | 'engineering'
  category: string
  problem: string
  approach: string
  technology: string[]
  result: string
}

export type AnyContent = Software | Design | CADDrawing | Audio | Publication | Resource | CaseStudy

export interface DownloadableFile {
  name: string
  sizeMB: number
  mime: string
}
