import { Seo } from '@/components/seo/Seo'
import { ButtonLink } from '@/components/ui/Button'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="This page doesn't exist." path="/404" />
      <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-5 text-center sm:px-8">
        <div className="h-28 w-28 overflow-hidden rounded-2xl border border-border-strong">
          <GeneratedArt seed="404-lab" kind="cad" accent="accent" className="h-full w-full" />
        </div>
        <p className="mt-6 font-mono text-sm text-ink-faint">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">You've wandered outside the Lab.</h1>
        <p className="mt-3 text-ink-muted">The page you're looking for doesn't exist, moved, or was never published.</p>
        <ButtonLink to="/" size="lg" className="mt-8">Return to the Lab</ButtonLink>
      </div>
    </>
  )
}
