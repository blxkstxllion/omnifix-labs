import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { AdminAuthProvider } from './lib/admin-auth'
import { RequireAdmin } from './components/admin/RequireAdmin'
import { AdminLayout } from './components/admin/AdminLayout'

const Home = lazy(() => import('./pages/Home'))
const Explore = lazy(() => import('./pages/Explore'))
const SoftwareIndex = lazy(() => import('./pages/SoftwareIndex'))
const SoftwareDetail = lazy(() => import('./pages/SoftwareDetail'))
const Downloads = lazy(() => import('./pages/Downloads'))
const Studio = lazy(() => import('./pages/Studio'))
const DesignDetail = lazy(() => import('./pages/DesignDetail'))
const Cad = lazy(() => import('./pages/Cad'))
const AudioIndex = lazy(() => import('./pages/AudioIndex'))
const AudioDetail = lazy(() => import('./pages/AudioDetail'))
const Library = lazy(() => import('./pages/Library'))
const PublicationDetail = lazy(() => import('./pages/PublicationDetail'))
const Resources = lazy(() => import('./pages/Resources'))
const TechnicalWork = lazy(() => import('./pages/TechnicalWork'))
const EngineeringWork = lazy(() => import('./pages/EngineeringWork'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const SearchResults = lazy(() => import('./pages/SearchResults'))
const NotFound = lazy(() => import('./pages/NotFound'))

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const ContentManagement = lazy(() => import('./pages/admin/ContentManagement'))
const SoftwareManagement = lazy(() => import('./pages/admin/SoftwareManagement'))
const ReleaseManagement = lazy(() => import('./pages/admin/ReleaseManagement'))
const MediaManagement = lazy(() => import('./pages/admin/MediaManagement'))
const DownloadAnalytics = lazy(() => import('./pages/admin/DownloadAnalytics'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border-strong border-t-accent" role="status" aria-label="Loading" />
    </div>
  )
}

export default function App() {
  return (
    <AdminAuthProvider>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/software" element={<SoftwareIndex />} />
            <Route path="/software/:slug" element={<SoftwareDetail />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/studio/:slug" element={<DesignDetail />} />
            <Route path="/cad" element={<Cad />} />
            <Route path="/audio" element={<AudioIndex />} />
            <Route path="/audio/:slug" element={<AudioDetail />} />
            <Route path="/library" element={<Library />} />
            <Route path="/library/:slug" element={<PublicationDetail />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/technical" element={<TechnicalWork />} />
            <Route path="/engineering" element={<EngineeringWork />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="content" element={<ContentManagement />} />
            <Route path="software" element={<SoftwareManagement />} />
            <Route path="releases" element={<ReleaseManagement />} />
            <Route path="media" element={<MediaManagement />} />
            <Route path="analytics" element={<DownloadAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </AdminAuthProvider>
  )
}
