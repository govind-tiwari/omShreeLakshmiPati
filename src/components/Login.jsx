import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login({ onLogin, onBack }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const attempt = async () => {
    if (!email || !pw) {
      setErr('Please enter both email and password.')
      setTimeout(() => setErr(''), 2500)
      return
    }
    setLoading(true)
    setErr('')
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: pw
    })
    
    setLoading(false)
    
    if (error) {
      setErr(error.message)
      setTimeout(() => setErr(''), 2500)
    } else if (data.session) {
      onLogin()
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-logo">
          <img src="/oslLogo.jpeg" alt="OSL Logo" style={{ height: '60px', margin: '0 auto 1rem', display: 'block' }} />
        </div>
        <div className="login-sub">Admin Panel · Enter credentials to continue</div>
        {err && <div className="login-error">{err}</div>}
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && attempt()}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && attempt()}
          />
        </div>
        <button className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1.35rem', padding: '1rem', justifyContent: 'center' }} onClick={attempt}>
          {loading ? 'Authenticating...' : 'Login →'}
        </button>
        <button className="btn btn-ghost" style={{ width: '100%', marginTop: '.6rem', justifyContent: 'center' }} onClick={onBack}>
          ← Back to Website
        </button>
      </div>
    </div>
  )
}
