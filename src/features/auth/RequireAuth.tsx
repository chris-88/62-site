import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import SetPassword from './SetPassword'

// Dev-only bypass so the gated wiki is viewable locally without a Supabase
// session. Controlled by VITE_AUTH_DISABLED in .env. Must never be true in a
// real build: the deploy workflow leaves it unset, so production always gates.
const authDisabled = import.meta.env.VITE_AUTH_DISABLED === 'true'

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (authDisabled) return <>{children}</>
  if (loading) return null
  if (!user) return <Navigate to="/sign-in" replace />
  // A freshly provisioned account must choose its own password before entering.
  if (user.user_metadata?.must_set_password) return <SetPassword />
  return <>{children}</>
}
