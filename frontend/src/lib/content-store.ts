import { useSyncExternalStore } from 'react'
import type { AnyContent, ContentKind } from '@/types/content'
import { seedContent, KIND_META } from '@/data'
import { safeLocalStorage } from './safe-storage'
import { apiFetch, getAuthToken } from './api-client'
import { fromBackend, toCreateRequest, toUpdateRequest, type BackendContentDto } from './content-adapter'

/**
 * Backed by the real ASP.NET Core + PostgreSQL API in /backend. Every exported
 * function here keeps its original synchronous-looking signature (the 20+ page
 * components that import from this module were built against that shape) —
 * network calls happen underneath via optimistic local updates that reconcile
 * with the server's response, or roll back on failure. `ensureLoaded()` does
 * the initial fetch; `refreshFromServer()` re-fetches (used on admin login/logout,
 * since draft visibility depends on auth).
 *
 * Known gaps, out of scope for this pass: `Software.releases` (the backend
 * models releases as a related resource, not embedded content) and
 * `screenshots[].src` (backend stores a media asset id, not a resolvable URL,
 * until the media pipeline is wired up) always round-trip empty.
 */

const listeners = new Set<() => void>()
let cache: AnyContent[] = seedContent()
let loadPromise: Promise<void> | null = null

function notify() {
  listeners.forEach((l) => l())
}

async function fetchFromServer(): Promise<AnyContent[]> {
  const includeDrafts = getAuthToken() ? '&includeDrafts=true' : ''
  const res = await apiFetch<{ total: number; items: BackendContentDto[] }>(`/content?take=200${includeDrafts}`)
  return res.items.map(fromBackend)
}

function ensureLoaded(): Promise<void> {
  if (!loadPromise) {
    loadPromise = fetchFromServer()
      .then((items) => {
        cache = items
        notify()
      })
      .catch((err) => {
        console.error('Failed to load content from the API — showing local seed data instead.', err)
      })
  }
  return loadPromise
}

/** Forces a re-fetch (call after admin login/logout, since draft visibility changes). */
export function refreshFromServer() {
  loadPromise = null
  void ensureLoaded()
}

function read(): AnyContent[] {
  void ensureLoaded()
  return cache
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return read()
}

/** React hook: re-renders whenever the store changes. */
export function useContentStore(): AnyContent[] {
  return useSyncExternalStore(subscribe, getSnapshot)
}

// ---- non-reactive reads (fine outside components / for one-off lookups) ----
export function getAllContent(): AnyContent[] {
  return read().filter((i) => i.status === 'published')
}
export function getAllContentIncludingDrafts(): AnyContent[] {
  return read()
}
export function getByKind<T extends AnyContent>(kind: ContentKind): T[] {
  return read().filter((i) => i.kind === kind && i.status === 'published') as T[]
}
export function getByKindIncludingDrafts<T extends AnyContent>(kind: ContentKind): T[] {
  return read().filter((i) => i.kind === kind) as T[]
}
export function getBySlug<T extends AnyContent>(kind: ContentKind, slug: string): T | undefined {
  return read().find((i) => i.kind === kind && i.slug === slug) as T | undefined
}
export function getFeatured(limit = 6): AnyContent[] {
  return getAllContent()
    .filter((i) => i.featured)
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, limit)
}
export function getLatest(limit = 6): AnyContent[] {
  return getAllContent()
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, limit)
}
export function searchContent(query: string): AnyContent[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return getAllContent().filter((item) => {
    const haystack = [item.title, item.description, ...item.tags, KIND_META[item.kind].label].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}

// ---- mutations (admin) — optimistic against `cache`, reconciled against the API ----
export function updateItem(id: string, patch: Partial<AnyContent>) {
  const previous = cache
  const current = previous.find((i) => i.id === id)
  if (!current) return
  cache = previous.map((i) => (i.id === id ? ({ ...i, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } as AnyContent) : i))
  notify()

  apiFetch<BackendContentDto>(`/content/${id}`, { method: 'PUT', body: JSON.stringify(toUpdateRequest(current, patch)) })
    .then((dto) => {
      cache = cache.map((i) => (i.id === id ? fromBackend(dto) : i))
      notify()
    })
    .catch((err) => {
      console.error('Failed to save changes to the server — reverted.', err)
      cache = previous
      notify()
    })
}

export function deleteItem(id: string) {
  const previous = cache
  cache = previous.filter((i) => i.id !== id)
  notify()

  apiFetch<void>(`/content/${id}`, { method: 'DELETE' }).catch((err) => {
    console.error('Failed to delete on the server — restored.', err)
    cache = previous
    notify()
  })
}

export function addItem(item: AnyContent) {
  const previous = cache
  cache = [item, ...previous]
  notify()

  apiFetch<BackendContentDto>('/content', { method: 'POST', body: JSON.stringify(toCreateRequest(item)) })
    .then((dto) => {
      cache = cache.map((i) => (i.id === item.id ? fromBackend(dto) : i))
      notify()
    })
    .catch((err) => {
      console.error('Failed to create on the server — reverted.', err)
      cache = previous
      notify()
    })
}

export function setPublished(id: string, published: boolean) {
  const previous = cache
  updateItemLocalOnly(id, { status: published ? 'published' : 'draft' })

  apiFetch<BackendContentDto>(`/content/${id}/publish?published=${published}`, { method: 'POST' })
    .then((dto) => {
      cache = cache.map((i) => (i.id === id ? fromBackend(dto) : i))
      notify()
    })
    .catch((err) => {
      console.error('Failed to publish/unpublish on the server — reverted.', err)
      cache = previous
      notify()
    })
}

function updateItemLocalOnly(id: string, patch: Partial<AnyContent>) {
  cache = cache.map((i) => (i.id === id ? ({ ...i, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } as AnyContent) : i))
  notify()
}

export function toggleFeatured(id: string) {
  const item = read().find((i) => i.id === id)
  if (item) updateItem(id, { featured: !item.featured })
}

/** Local-only preview reset — does not touch the real backend (there is no
 * safe "reset the shared database" action to wire an admin button to). */
export function resetToSeed() {
  cache = seedContent()
  notify()
}

// ---- download tracking (spec §36) — still local-only; no backend endpoint for this yet ----
export interface DownloadEvent {
  id: string
  itemId: string
  itemTitle: string
  itemKind: ContentKind
  timestamp: string
}
const DOWNLOADS_KEY = 'ofl_downloads_v1'
export function recordDownload(item: AnyContent) {
  try {
    const raw = safeLocalStorage.getItem(DOWNLOADS_KEY)
    const list: DownloadEvent[] = raw ? JSON.parse(raw) : []
    list.push({ id: crypto.randomUUID(), itemId: item.id, itemTitle: item.title, itemKind: item.kind, timestamp: new Date().toISOString() })
    safeLocalStorage.setItem(DOWNLOADS_KEY, JSON.stringify(list.slice(-500)))
  } catch {
    /* non-fatal */
  }
}
export function getDownloadEvents(): DownloadEvent[] {
  try {
    const raw = safeLocalStorage.getItem(DOWNLOADS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
export function getDownloadCount(itemId: string): number {
  return getDownloadEvents().filter((e) => e.itemId === itemId).length
}
