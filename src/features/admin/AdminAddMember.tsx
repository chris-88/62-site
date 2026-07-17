import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/features/auth/AuthContext'
import { supabase } from '@/lib/supabase'

// Only the admin account sees this. The create-user Edge Function enforces the
// same admin check server-side; the service key that creates the account lives
// only in the function, never in this bundle.
export default function AdminAddMember() {
  const { user } = useAuth()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [created, setCreated] = useState<{ email: string; tempPassword: string } | null>(null)

  if (user?.app_metadata?.role !== 'admin') return null

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setMessage('')
    setCreated(null)
    const { data, error } = await supabase.functions.invoke('create-user', {
      body: { email: email.trim() },
    })
    if (error) {
      setStatus('error')
      setMessage('Could not reach the service.')
    } else if (!data?.ok) {
      setStatus('error')
      setMessage(data?.error ?? 'Something went wrong.')
    } else {
      setStatus('done')
      setCreated({ email: data.email, tempPassword: data.tempPassword })
      setEmail('')
    }
  }

  return (
    <div className="border-t pt-4">
      <p className="text-muted-foreground mb-2 px-3 text-xs font-medium tracking-wider uppercase">
        Add family member
      </p>
      <form onSubmit={handleAdd} className="space-y-2 px-1">
        <Input
          type="email"
          required
          placeholder="name@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          className="h-8 text-sm"
        />
        <Button type="submit" size="sm" className="w-full" disabled={status === 'sending'}>
          {status === 'sending' ? 'Adding…' : 'Add member'}
        </Button>
        {status === 'error' && <p className="text-destructive px-1 text-xs">{message}</p>}
      </form>
      {created && (
        <div className="mt-2 space-y-1 rounded-md border p-2 text-xs">
          <p className="text-muted-foreground">
            Give {created.email} this one-time password. They set their own on first sign-in.
          </p>
          <code className="text-foreground bg-muted block rounded px-2 py-1 font-mono select-all">
            {created.tempPassword}
          </code>
        </div>
      )}
    </div>
  )
}
