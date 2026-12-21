'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Session } from '@supabase/supabase-js'
import { getBrowserSupabase } from '../../lib/supabase/client'
import { useDB } from '../../hooks/useDB'
import Login from '../Login'
import AdminPanel from './AdminPanel'

function LoadingScreen() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', gap: '1.5rem' }}>
      <div style={{ fontFamily: 'var(--fd)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--white)' }}>
        OSL <span style={{ color: 'var(--amber)' }}>Waterproofing</span>
      </div>
      <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--amber)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function ErrorScreen({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem' }}>⚠️</div>
      <div style={{ fontFamily: 'var(--fd)', fontSize: '1.2rem', color: 'var(--white)' }}>Connection Error</div>
      <div style={{ fontSize: '.88rem', color: 'var(--steel)', maxWidth: 400 }}>{message}</div>
      <div style={{ fontSize: '.8rem', color: 'var(--steel)', background: 'var(--card)', padding: '.75rem 1.25rem', borderRadius: 'var(--r)', border: '1px solid var(--border)', marginTop: '.5rem' }}>
        Check <code style={{ color: 'var(--amber)' }}>NEXT_PUBLIC_SUPABASE_URL</code> and <code style={{ color: 'var(--amber)' }}>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '.5rem' }}>
        <button className="btn btn-primary" onClick={onRetry}>Retry</button>
        <button className="btn btn-ghost" onClick={async () => {
          await getBrowserSupabase().auth.signOut()
          window.localStorage.clear()
          window.location.reload()
        }}>Clear Session</button>
      </div>
    </div>
  )
}

export default function AdminApp() {
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const dbContext = useDB()
  const { db, loading, error, reload, loadAdminData } = dbContext

  useEffect(() => {
    const supabase = getBrowserSupabase()
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session && !loading && !error) loadAdminData()
  }, [session, loading, error, loadAdminData])

  if (loading) return <LoadingScreen />
  if (error) return <ErrorScreen message={error} onRetry={reload} />

  const handleLogout = async () => {
    await getBrowserSupabase().auth.signOut()
  }

  if (!session) {
    return <Login onLogin={setSession} onBack={() => router.push('/')} />
  }

  return (
    <AdminPanel
      dbContext={dbContext}
      onBack={() => router.push('/')}
      onLogout={handleLogout}
    />
  )
}
