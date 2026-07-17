import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import RequireAuth from '@/features/auth/RequireAuth'
import LandingPage from '@/pages/LandingPage'
import SignInPage from '@/pages/SignInPage'
import WikiLayout from '@/pages/wiki/WikiLayout'
import WikiPageView from '@/pages/wiki/WikiPageView'

// HashRouter keeps deep links working on GitHub Pages without server rewrites.
export default function Router() {
  return (
    <HashRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />

        {/* Gated wiki */}
        <Route
          element={
            <RequireAuth>
              <WikiLayout />
            </RequireAuth>
          }
        >
          <Route path="/wiki" element={<Navigate to="/wiki/home" replace />} />
          <Route path="/wiki/:slug" element={<WikiPageView />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </HashRouter>
  )
}
