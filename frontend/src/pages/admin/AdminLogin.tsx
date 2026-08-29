import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { useAdminAuth } from '@/lib/admin-auth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/layout/Logo'

export default function AdminLogin() {
  const { isAuthenticated, login } = useAdminAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to="/admin" replace />

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    const ok = await login(password)
    setIsSubmitting(false)
    if (ok) navigate('/admin')
    else setError('Incorrect password.')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-5">
      <Seo title="Admin Login" description="Omni Fix Labs content management." path="/admin/login" />
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-7">
          <div>
            <h1 className="font-display text-lg font-semibold text-ink">Admin Login</h1>
            <p className="mt-1 text-sm text-ink-muted">Content management for Omni Fix Labs.</p>
          </div>
          <Input
            label="Password" type="password" required value={password}
            onChange={(e) => { setPassword(e.target.value); setError('') }}
            error={error} autoFocus
          />
          <Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? 'Logging in…' : 'Log In'}</Button>
        </form>
      </div>
    </div>
  )
}
