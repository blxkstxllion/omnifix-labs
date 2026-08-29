import { useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

const LIMITS = { name: 80, subject: 120, message: 2000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'submitting' | 'success' | 'failure'

interface FormState { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  function validate(f: FormState): Errors {
    const e: Errors = {}
    if (!f.name.trim()) e.name = 'Name is required.'
    else if (f.name.length > LIMITS.name) e.name = `Keep it under ${LIMITS.name} characters.`
    if (!f.email.trim()) e.email = 'Email is required.'
    else if (!EMAIL_RE.test(f.email)) e.email = 'Enter a valid email address.'
    if (!f.subject.trim()) e.subject = 'Subject is required.'
    else if (f.subject.length > LIMITS.subject) e.subject = `Keep it under ${LIMITS.subject} characters.`
    if (!f.message.trim()) e.message = 'Message is required.'
    else if (f.message.length > LIMITS.message) e.message = `Keep it under ${LIMITS.message} characters.`
    return e
  }

  function mailtoHref() {
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    return `mailto:josephadjeiagyapong@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length > 0) return

    setStatus('submitting')
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 6000)
      const res = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      })
      clearTimeout(timeout)
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus('success')
    } catch {
      // No contact API is deployed in this preview build — see /backend for the real endpoint.
      setStatus('failure')
    }
  }

  if (status === 'success') {
    return (
      <>
        <Seo title="Contact" description="Get in touch with Kwesi Agyapong / Omni Fix Labs." path="/contact" />
        <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-28 text-center sm:px-8">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <h1 className="mt-5 font-display text-2xl font-semibold text-ink">Message sent</h1>
          <p className="mt-2 text-ink-muted">Thanks, {form.name.split(' ')[0]} — I'll get back to you at {form.email} soon.</p>
          <Button variant="secondary" className="mt-6" onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }) }}>
            Send another message
          </Button>
        </div>
      </>
    )
  }

  return (
    <>
      <Seo title="Contact" description="Get in touch with Kwesi Agyapong / Omni Fix Labs." path="/contact" />
      <PageHeader eyebrow="Get in touch" title="Contact" subtitle="Questions about a project, software licensing or collaboration — send a message directly." />

      <div className="mx-auto grid max-w-4xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          {status === 'failure' && (
            <div role="alert" className="flex flex-col gap-2 rounded-xl border border-error/30 bg-error/10 p-4 text-sm">
              <p className="font-medium text-error">Couldn't send that — the contact service isn't reachable from this preview.</p>
              <p className="text-ink-muted">
                You can retry, or{' '}
                <a href={mailtoHref()} className="font-medium text-accent hover:underline">email me directly</a> instead.
              </p>
            </div>
          )}
          <Input label="Name" required name="name" value={form.name} maxLength={LIMITS.name + 20}
            onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} placeholder="Your full name" />
          <Input label="Email" required type="email" name="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} placeholder="you@example.com" />
          <Input label="Subject" required name="subject" value={form.subject} maxLength={LIMITS.subject + 20}
            onChange={(e) => setForm({ ...form, subject: e.target.value })} error={errors.subject} placeholder="What's this about?" />
          <Textarea label="Message" required name="message" value={form.message} maxLength={LIMITS.message + 200}
            onChange={(e) => setForm({ ...form, message: e.target.value })} error={errors.message}
            hint={`${form.message.length}/${LIMITS.message} characters`} placeholder="Tell me a bit about what you need." />
          <Button type="submit" size="lg" disabled={status === 'submitting'} className="mt-1 self-start">
            {status === 'submitting' ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" strokeWidth="2.5" className="opacity-25" stroke="currentColor" /><path d="M21 12a9 9 0 0 0-9-9" strokeWidth="2.5" strokeLinecap="round" stroke="currentColor" /></svg>
                Sending…
              </>
            ) : 'Send Message'}
          </Button>
        </form>

        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Direct</h2>
            <a href="mailto:josephadjeiagyapong@gmail.com" className="mt-3 block text-sm text-ink hover:text-accent">josephadjeiagyapong@gmail.com</a>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Elsewhere</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a href="https://github.com/blxkstxllion" target="_blank" rel="noreferrer" className="text-ink hover:text-accent">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/joseph-adjei-agyapong-2a2a18421" target="_blank" rel="noreferrer" className="text-ink hover:text-accent">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
