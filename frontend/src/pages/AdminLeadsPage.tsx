import { ArrowLeft, ArrowUpRight, ChevronDown, CircleHelp, Clock3, LoaderCircle, LogOut, Mail, MessageSquare, Search, SlidersHorizontal, X } from 'lucide-react'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getLead, getLeads, isAuthenticated, logout, sendReply, updateLeadStatus } from '../lib/api'
import { leadStatuses, quickReplies } from '../lib/content'
import type { Lead, LeadStatus } from '../lib/types'

function formatStatus(status: string) {
  return status === 'ProposalSent' ? 'Proposal sent' : status === 'ClosedWon' ? 'Closed won' : status
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(value))
}

export default function AdminLeadsPage() {
  const navigate = useNavigate()
  const [leads, setLeads] = useState<Lead[]>([])
  const [selected, setSelected] = useState<Lead | null>(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<(typeof leadStatuses)[number]>('All')
  const [loading, setLoading] = useState(true)
  const [detailLoading, setDetailLoading] = useState(false)
  const [error, setError] = useState('')
  const [composer, setComposer] = useState({ subject: '', body: '' })
  const [sending, setSending] = useState(false)
  const [replyError, setReplyError] = useState('')

  useEffect(() => {
    let mounted = true
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const result = await getLeads(search, status)
        if (mounted) setLeads(result)
      } catch {
        if (mounted) setError('Unable to load the lead inbox. Check that the API is running and your session is valid.')
      } finally {
        if (mounted) setLoading(false)
      }
    }, 180)
    return () => {
      mounted = false
      window.clearTimeout(timer)
    }
  }, [search, status])

  useEffect(() => {
    if (!isAuthenticated()) navigate('/admin/login')
  }, [navigate])

  const kpis = useMemo(() => ({
    total: leads.length,
    new: leads.filter((lead) => lead.status === 'New').length,
    contacted: leads.filter((lead) => lead.status === 'Contacted' || lead.status === 'ProposalSent').length,
    won: leads.filter((lead) => lead.status === 'ClosedWon').length,
  }), [leads])

  const selectLead = async (lead: Lead) => {
    setDetailLoading(true)
    setReplyError('')
    try {
      const detail = await getLead(lead.id)
      setSelected(detail)
      setComposer({ subject: `Re: your Salesforce project`, body: '' })
    } catch {
      setError('The lead detail could not be loaded.')
    } finally {
      setDetailLoading(false)
    }
  }

  const handleStatusChange = async (nextStatus: LeadStatus) => {
    if (!selected) return
    try {
      const updated = await updateLeadStatus(selected.id, nextStatus)
      setSelected((current) => current ? { ...current, ...updated } : updated)
      setLeads((current) => current.map((lead) => lead.id === updated.id ? { ...lead, ...updated } : lead))
    } catch {
      setReplyError('Status could not be updated. Please try again.')
    }
  }

  const handleReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selected || !composer.subject || !composer.body) {
      setReplyError('Add a subject and message before sending.')
      return
    }
    setSending(true)
    setReplyError('')
    try {
      const result = await sendReply(selected.id, composer)
      setSelected(result.lead)
      setLeads((current) => current.map((lead) => lead.id === result.lead.id ? { ...lead, ...result.lead } : lead))
      setComposer((current) => ({ ...current, body: '' }))
    } catch {
      setReplyError('The reply could not be sent. Check your SMTP configuration and try again.')
    } finally {
      setSending(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="brand" href="/"><span className="brand-mark"><span /></span><span>forgeflow<span className="brand-dot">.</span></span></a>
        <div className="sidebar-label">Workspace</div>
        <nav className="admin-nav"><a className="active" href="/admin/leads"><MessageSquare size={16} /> Lead inbox <span className="nav-count">{kpis.new}</span></a><a href="/"><ArrowLeft size={16} /> Public site</a></nav>
        <div className="sidebar-bottom"><div className="sidebar-profile"><span className="profile-avatar">FF</span><div><strong>ForgeFlow admin</strong><span>Workspace owner</span></div></div><button className="sidebar-logout" onClick={handleLogout}><LogOut size={16} /> Sign out</button></div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar"><div><p className="eyebrow">Private workspace / lead inbox</p><h1>Good morning, let’s move the right work forward.</h1></div><div className="admin-top-actions"><button className="icon-button" title="Help"><CircleHelp size={18} /></button><span className="admin-date">{new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date())}</span></div></div>
        <div className="kpi-grid"><div className="kpi-card"><span>Total leads</span><strong>{kpis.total}</strong><small>All time in this inbox</small></div><div className="kpi-card highlight"><span>New leads</span><strong>{kpis.new}</strong><small><span className="kpi-dot" /> Needs a first reply</small></div><div className="kpi-card"><span>In conversation</span><strong>{kpis.contacted}</strong><small>Contacted or proposal sent</small></div><div className="kpi-card"><span>Closed won</span><strong>{kpis.won}</strong><small>Projects marked won</small></div></div>

        <section className="inbox-card">
          <div className="inbox-toolbar"><div className="search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, company, or email" /></div><button className="filter-button"><SlidersHorizontal size={15} /> Filters <ChevronDown size={14} /></button></div>
          <div className="status-tabs">{leadStatuses.map((item) => <button key={item} className={status === item ? 'active' : ''} onClick={() => setStatus(item)}>{formatStatus(item)}{item !== 'All' && <span>{leads.filter((lead) => lead.status === item).length}</span>}</button>)}</div>
          {error && <div className="admin-error">{error}<button onClick={() => window.location.reload()}>Retry</button></div>}
          <div className="lead-table-head"><span>Lead</span><span>Service</span><span>Received</span><span>Status</span><span /></div>
          <div className="lead-list">
            {loading ? <div className="empty-state"><LoaderCircle className="spin" size={20} /> Loading the inbox…</div> : leads.length === 0 ? <div className="empty-state"><Mail size={20} /> No leads match those filters.</div> : leads.map((lead) => <button className={`lead-row ${selected?.id === lead.id ? 'selected' : ''}`} key={lead.id} onClick={() => selectLead(lead)}><div className="lead-person"><span className="lead-avatar">{lead.fullName.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><span><strong>{lead.fullName}</strong><small>{lead.company} · {lead.email}</small></span></div><span className="lead-service">{lead.serviceNeeded}</span><span className="lead-date">{formatDate(lead.createdAt)}</span><span className={`status-pill status-${lead.status.toLowerCase()}`}><span />{formatStatus(lead.status)}</span><ArrowUpRight className="row-arrow" size={17} /></button>)}
          </div>
        </section>
      </main>

      {selected && <div className="drawer-backdrop" onClick={() => setSelected(null)}><aside className="lead-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><p className="eyebrow">Lead detail</p><h2>{selected.fullName}</h2><a href={`mailto:${selected.email}`}><Mail size={14} /> {selected.email}</a></div><button className="icon-button" onClick={() => setSelected(null)} aria-label="Close lead detail"><X size={18} /></button></div>{detailLoading ? <div className="empty-state"><LoaderCircle className="spin" size={20} /> Loading…</div> : <><div className="drawer-meta"><div><span>Company</span><strong>{selected.company}</strong></div><div><span>Role</span><strong>{selected.roleTitle || 'Not specified'}</strong></div><div><span>Timeline</span><strong>{selected.timeline || 'Not specified'}</strong></div><div><span>Budget</span><strong>{selected.budgetRange || 'Not specified'}</strong></div></div><div className="drawer-section"><div className="drawer-section-heading"><h3>Project brief</h3><span>{formatDateTime(selected.createdAt)}</span></div><p className="brief-copy">{selected.message}</p></div><div className="drawer-section status-control"><div><p className="eyebrow">Pipeline status</p><h3>Keep the next step visible.</h3></div><select value={selected.status} onChange={(event) => handleStatusChange(event.target.value as LeadStatus)}>{leadStatuses.filter((item) => item !== 'All').map((item) => <option key={item} value={item}>{formatStatus(item)}</option>)}</select></div><div className="drawer-section conversation"><div className="drawer-section-heading"><h3>Conversation</h3><span>{selected.replies?.length ?? 0} replies</span></div>{selected.replies && selected.replies.length > 0 ? <div className="reply-history">{selected.replies.map((reply) => <div className="history-item" key={reply.id}><div className="history-meta"><span><Mail size={13} /> You</span><span>{formatDateTime(reply.sentAt)}</span></div><strong>{reply.subject}</strong><p>{reply.body}</p><small className={reply.deliveryStatus === 'Sent' ? 'sent' : 'failed'}>{reply.deliveryStatus}</small></div>)}</div> : <div className="no-replies"><Clock3 size={16} /><span>No replies yet. A clear first response is a great next step.</span></div>}</div><div className="drawer-section composer"><div className="drawer-section-heading"><h3>Reply to {selected.fullName.split(' ')[0]}</h3><span>To: {selected.email}</span></div><div className="quick-replies">{quickReplies.map((reply) => <button key={reply.label} onClick={() => setComposer({ subject: reply.subject, body: reply.body })}>{reply.label}</button>)}</div><form onSubmit={handleReply}><input value={composer.subject} onChange={(event) => setComposer((current) => ({ ...current, subject: event.target.value }))} placeholder="Subject" /><textarea rows={6} value={composer.body} onChange={(event) => setComposer((current) => ({ ...current, body: event.target.value }))} placeholder="Write a thoughtful reply…" />{replyError && <p className="form-error">{replyError}</p>}<button className="primary-button full-button" type="submit" disabled={sending}>{sending ? <LoaderCircle className="spin" size={17} /> : <><Mail size={15} /> Send reply</>}</button></form></div></>}</aside></div>}
    </div>
  )
}
