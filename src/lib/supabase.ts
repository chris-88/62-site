import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

// Anon (publishable) key only. RLS on the pages table is what protects content;
// the publishable key is safe to ship in the public bundle.
// PKCE flow keeps the magic-link redirect in the query string (?code=...), which
// coexists cleanly with the app's hash router.
// Fallbacks keep the client from throwing when env is absent (CI test, or local
// dev without .env). Real values are baked in at build time from Actions secrets.
export const supabase = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL ?? 'https://placeholder.supabase.co',
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'placeholder-anon-key',
  {
    auth: {
      flowType: 'pkce',
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
)

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']
