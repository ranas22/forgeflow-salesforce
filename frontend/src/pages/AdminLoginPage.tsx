import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../lib/api'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@forgeflow.dev')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      navigate('/admin/leads')
    } catch {
      setError('That email or password did not work. Check your configuration and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-auth-shell">
      <div className="auth-topbar"><a className="brand" href="/"><span className="brand-mark"><span /></span><span>forgeflow<span className="brand-dot">.</span></span></a><a href="/"><ArrowLeft size={15} /> Back to site</a></div>
      <div className="auth-layout">
        <div className="auth-story"><p className="eyebrow">Private workspace</p><h1>Keep every promising conversation <span>moving.</span></h1><p>The lead inbox gives you a quiet place to review briefs, update momentum, and reply with the right context already in view.</p><div className="auth-story-card"><div className="story-card-line"><span className="story-dot green" /><span>Inbox health</span><strong>All caught up</strong></div><div className="story-card-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="story-card-foot"><span>response rhythm</span><strong>steady + clear</strong></div></div></div>
        <div className="auth-card"><div className="auth-icon"><LockKeyhole size={21} /></div><p className="eyebrow">Admin sign in</p><h2>Welcome back.</h2><p className="auth-subtitle">Use the admin credentials from your secure environment configuration.</p><form onSubmit={handleSubmit}><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>{error && <p className="form-error">{error}</p>}<button className="primary-button full-button" type="submit" disabled={loading}>{loading ? 'Checking…' : 'Open lead inbox'} {!loading && <ArrowRight size={16} />}</button></form><p className="auth-footnote"><ShieldCheck size={14} /> Protected by JWT authentication</p></div>
      </div>
    </div>
  )
}
