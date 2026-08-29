import { getAllContent } from './content-store'
import type { AnyContent, Software, Publication, Resource, CADDrawing, Audio } from '@/types/content'

export type DownloadCategory = 'Software' | 'Books' | 'Audio' | 'Design' | 'CAD' | 'Resources'

export interface DownloadableItem {
  id: string
  item: AnyContent
  category: DownloadCategory
  title: string
  description: string
  version?: string
  fileName: string
  fileSizeMB: number
  date: string
}

/** Normalizes every downloadable content record into one flat list for the Download Center (spec §15). */
export function getDownloadableItems(): DownloadableItem[] {
  const all = getAllContent()
  const out: DownloadableItem[] = []

  for (const item of all) {
    if (item.kind === 'software') {
      const sw = item as Software
      const release = sw.releases[0]
      const file = release?.files[0]
      if (release && file) {
        out.push({
          id: item.id, item, category: 'Software', title: sw.title, description: sw.tagline,
          version: release.version, fileName: file.fileName, fileSizeMB: file.sizeMB, date: release.date,
        })
      }
    } else if (item.kind === 'publication') {
      const pub = item as Publication
      out.push({
        id: item.id, item, category: 'Books', title: pub.title, description: pub.description,
        fileName: `${pub.slug}.${pub.format.toLowerCase()}`, fileSizeMB: pub.fileSizeMB, date: pub.publishedAt,
      })
    } else if (item.kind === 'resource') {
      const res = item as Resource
      out.push({
        id: item.id, item, category: 'Resources', title: res.title, description: res.description,
        fileName: `${res.slug}.pdf`, fileSizeMB: res.fileSizeMB, date: res.publishedAt,
      })
    } else if (item.kind === 'cad') {
      const cad = item as CADDrawing
      if (cad.downloadable) {
        out.push({
          id: item.id, item, category: 'CAD', title: cad.title, description: cad.description,
          fileName: `${cad.slug}.dwg`, fileSizeMB: cad.fileSizeMB ?? 2, date: cad.publishedAt,
        })
      }
    } else if (item.kind === 'audio') {
      const au = item as Audio
      if (au.downloadable) {
        out.push({
          id: item.id, item, category: 'Audio', title: au.title, description: au.description,
          fileName: `${au.slug}.wav`, fileSizeMB: 22, date: au.publishedAt,
        })
      }
    } else if (item.kind === 'design') {
      out.push({
        id: item.id, item, category: 'Design', title: item.title, description: item.description,
        fileName: `${item.slug}.zip`, fileSizeMB: 18, date: item.publishedAt,
      })
    }
  }
  return out.sort((a, b) => +new Date(b.date) - +new Date(a.date))
}
