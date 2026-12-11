import { useState, useEffect, lazy, Suspense } from 'react'
import { useDB } from './hooks/useDB'
import { supabase } from './lib/supabase'
import PublicSite from './components/public/PublicSite'
import Navbar from './components/public/Navbar'
import { Footer } from './components/public/ContactFooter'
import BlogList from './pages/BlogList'
import BlogPost from './pages/BlogPost'

// Admin code is split out so public visitors do not download it.
const Login = lazy(() => import('./components/Login'))
const AdminPanel = lazy(() => import('./components/admin/AdminPanel'))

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

function ErrorScreen({ message, onRetry }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem' }}>⚠️</div>
      <div style={{ fontFamily: 'var(--fd)', fontSize: '1.2rem', color: 'var(--white)' }}>Connection Error</div>
      <div style={{ fontSize: '.88rem', color: 'var(--steel)', maxWidth: 400 }}>{message}</div>
      <div style={{ fontSize: '.8rem', color: 'var(--steel)', background: 'var(--card)', padding: '.75rem 1.25rem', borderRadius: 'var(--r)', border: '1px solid var(--border)', marginTop: '.5rem' }}>
        Check your <code style={{ color: 'var(--amber)' }}>VITE_SUPABASE_URL</code> and <code style={{ color: 'var(--amber)' }}>VITE_SUPABASE_ANON_KEY</code> in <code>.env</code>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '.5rem' }}>
        <button className="btn btn-primary" onClick={onRetry}>Retry</button>
        <button className="btn btn-ghost" onClick={async () => {
          await import('./lib/supabase').then(m => m.supabase.auth.signOut())
          window.localStorage.clear()
          window.location.reload()
        }}>Clear Session</button>
      </div>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('public')
  const [path, setPath] = useState(window.location.pathname)
  const [session, setSession] = useState(null)
  const dbContext = useDB()
  const { db, loading, error, reload } = dbContext

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session && !loading && !error) {
      dbContext.loadAdminData()
    }
  }, [session, loading, error, dbContext])

  useEffect(() => {
    // Admin route shortcut
    if (path.startsWith('/admin')) {
      setView('admin')
      window.history.replaceState({}, '', '/')
    }
  }, [path])

  useEffect(() => {
    if (view === 'admin' && !session) {
      setView('login')
    }
  }, [view, session])

  if (loading) return <LoadingScreen />
  if (error)   return <ErrorScreen message={error} onRetry={reload} />

  const isBlogList = path === '/blogs'
  const blogMatch = path.match(/^\/blog\/(.+)$/)
  const isBlogPost = !!blogMatch

  if (isBlogList || isBlogPost) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          {isBlogList ? <BlogList db={db} /> : <BlogPost db={db} slug={blogMatch[1]} />}
        </div>
        <Footer company={db.company} onAdmin={() => { window.location.href = '/admin' }} />
      </div>
    )
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setView('public')
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      {view === 'public' && (
        <PublicSite data={db} onAdmin={() => setView(session ? 'admin' : 'login')} saveInquiry={dbContext.saveInquiry} />
      )}
      {view === 'login' && !session && (
        <Login onLogin={() => setView('admin')} onBack={() => setView('public')} />
      )}
      {(view === 'admin' || (view === 'login' && session)) && (
        <AdminPanel dbContext={dbContext} onBack={() => setView('public')} onLogout={handleLogout} />
      )}
    </Suspense>
  )
}
