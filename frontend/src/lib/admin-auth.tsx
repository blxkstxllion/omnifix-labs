import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { apiFetch, getAuthToken, setAuthToken, ApiError } from './api-client'
import { refreshFromServer } from './content-store'

/**
 * Real admin session against the ASP.NET Core API in /backend (JWT +
 * bcrypt-hashed passwords). The single seeded admin account's email is
 * fixed — this CMS has exactly one owner-operator, so the login form only
 * asks for a password, matching the site's existing single-field UX.
 */
const ADMIN_EMAIL = 'kwesi@omnifixlabs.com'

interface AdminAuthContextValue {
  isAuthenticated: boolean
  login: (password: string) => Promise<boolean>
  logout: () => void
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    setIsAuthenticated(getAuthToken() !== null)
  }, [])

  async function login(password: string): Promise<boolean> {
    try {
      const { token } = await apiFetch<{ token: string; expiresAtUtc: string; email: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: ADMIN_EMAIL, password }),
      })
      setAuthToken(token)
      setIsAuthenticated(true)
      refreshFromServer()
      return true
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return false
      console.error('Admin login failed', err)
      return false
    }
  }

  function logout() {
    setAuthToken(null)
    setIsAuthenticated(false)
    refreshFromServer()
  }

  return <AdminAuthContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return ctx
}
