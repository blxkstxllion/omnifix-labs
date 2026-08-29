import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import { AudioPlayerProvider } from './lib/audio-player-context.tsx'
import { ToastProvider } from './lib/toast-context.tsx'

// Preview-only entry point, used ONLY for the single-file inlined build rendered inside a
// sandboxed preview iframe (see vite.config.artifact.ts). MemoryRouter is used here instead
// of the app's real BrowserRouter (main.tsx): a sandboxed srcdoc iframe has an opaque origin
// (window.location.origin === "null", location.href === "about:srcdoc"), and react-router's
// URL-based history (used by BOTH BrowserRouter and HashRouter — see history's
// createBrowserURLImpl, which falls back to location.href when origin is "null") calls
// `new URL(relativePath, "about:srcdoc")`, which throws "Invalid URL" because "about:" is a
// non-special scheme with an opaque path that can't resolve relative references. That crash
// was the actual cause of the blank/dark screen. MemoryRouter's history never touches
// window.location at all, so it works in any embedding context. The real deployment (served
// by an actual host, where location.origin is a normal http(s) origin) keeps BrowserRouter
// via main.tsx / index.html — this file is not part of the shipped app.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <MemoryRouter initialEntries={['/']}>
        <ToastProvider>
          <AudioPlayerProvider>
            <App />
          </AudioPlayerProvider>
        </ToastProvider>
      </MemoryRouter>
    </HelmetProvider>
  </StrictMode>,
)
