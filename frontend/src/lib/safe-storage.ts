/**
 * Storage access can throw a SecurityError rather than just misbehave — private
 * browsing in older Safari, storage-partitioned third-party contexts, and a
 * sandboxed iframe without the `allow-same-origin` flag (as when this app is
 * rendered inside a sandboxed preview) all throw on *any* access to
 * `window.localStorage`/`window.sessionStorage`, including the property getter
 * itself, not just `getItem`/`setItem`. An unguarded call anywhere in a
 * top-level provider is enough to crash the whole render tree.
 *
 * These wrappers never throw. When real storage isn't reachable they fall back
 * to an in-memory Map for the lifetime of the page, so the app stays fully
 * interactive — the only cost is that nothing persists across a reload in that
 * situation, which is inherent to not having real storage available.
 */
function createSafeStorage(pick: () => Storage): Storage {
  const memory = new Map<string, string>()
  let backing: Storage | null = null
  try {
    backing = pick()
    const probeKey = '__ofl_storage_probe__'
    backing.setItem(probeKey, '1')
    backing.removeItem(probeKey)
  } catch {
    backing = null
  }

  return {
    get length() {
      try {
        return backing ? backing.length : memory.size
      } catch {
        return memory.size
      }
    },
    getItem(key: string) {
      if (backing) {
        try {
          return backing.getItem(key)
        } catch {
          backing = null
        }
      }
      return memory.has(key) ? memory.get(key)! : null
    },
    setItem(key: string, value: string) {
      if (backing) {
        try {
          backing.setItem(key, value)
          return
        } catch {
          backing = null
        }
      }
      memory.set(key, value)
    },
    removeItem(key: string) {
      if (backing) {
        try {
          backing.removeItem(key)
          return
        } catch {
          backing = null
        }
      }
      memory.delete(key)
    },
    clear() {
      if (backing) {
        try {
          backing.clear()
          return
        } catch {
          backing = null
        }
      }
      memory.clear()
    },
    key(index: number) {
      try {
        return backing ? backing.key(index) : Array.from(memory.keys())[index] ?? null
      } catch {
        return Array.from(memory.keys())[index] ?? null
      }
    },
  }
}

export const safeLocalStorage = createSafeStorage(() => window.localStorage)
export const safeSessionStorage = createSafeStorage(() => window.sessionStorage)
