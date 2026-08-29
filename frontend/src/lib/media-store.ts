import { safeLocalStorage } from './safe-storage'

export interface MediaAsset {
  id: string
  contentId: string
  fileName: string
  sizeKB: number
  mime: string
  uploadedAt: string
}

const KEY = 'ofl_media_v1'

export function getMediaAssets(): MediaAsset[] {
  try {
    const raw = safeLocalStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addMediaAssets(files: File[], contentId: string) {
  const existing = getMediaAssets()
  const next: MediaAsset[] = files.map((f) => ({
    id: crypto.randomUUID(),
    contentId,
    fileName: f.name,
    sizeKB: Math.round(f.size / 1024),
    mime: f.type || 'application/octet-stream',
    uploadedAt: new Date().toISOString(),
  }))
  safeLocalStorage.setItem(KEY, JSON.stringify([...next, ...existing]))
  return next
}

export function removeMediaAsset(id: string) {
  safeLocalStorage.setItem(KEY, JSON.stringify(getMediaAssets().filter((a) => a.id !== id)))
}
