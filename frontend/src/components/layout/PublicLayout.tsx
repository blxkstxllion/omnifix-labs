import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { AudioPlayerBar } from '../audio/AudioPlayerBar'
import { useAudioPlayer } from '@/lib/audio-player-context'

export function PublicLayout() {
  const { pathname } = useLocation()
  const { current } = useAudioPlayer()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="grain flex min-h-screen flex-col bg-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
        Skip to content
      </a>
      <Nav />
      <main id="main" className={`flex-1 ${current ? 'pb-20 sm:pb-16' : ''}`}>
        <Outlet />
      </main>
      <Footer />
      <AudioPlayerBar />
    </div>
  )
}
