import { ArrowRight, Check, LoaderCircle, Mail, Sparkles } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { submitLead } from '../lib/api'

const initialForm = {
  fullName: '',
  email: '',
  company: '',
  roleTitle: '',
  serviceNeeded: 'Salesforce architecture & audit',
  budgetRange: '',
  timeline: '',
  message: '',
  website: '',
}

export default function LeadForm() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const updateField = (key: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!form.fullName || !form.email || !form.company || !form.message) {
      setError('Please fill in your name, work email, company, and a short project brief.')
      return
    }
    setLoading(true)
    try {
      await submitLead(form)
      setSubmitted(true)
      setForm(initialForm)
    } catch {
      setError('Something went wrong while sending this. Please try again or email hello@forgeflow.dev.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="confirmation-card">
        <div className="confirmation-icon"><Check size={24} /></div>
        <p className="eyebrow">Brief received</p>
        <h3>Good systems start with a good conversation.</h3>
        <p>I’ll review the details and get back to you within one business day with a useful next step.</p>
        <button className="text-button" onClick={() => setSubmitted(false)}>Send another brief <ArrowRight size={15} /></button>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <span className="form-spark"><Sparkles size={17} /></span>
        <div>
          <p className="eyebrow">Start with the messy bit</p>
          <p className="form-note">No pitch deck required. A few honest details are enough to begin.</p>
        </div>
      </div>

      <div className="field-grid two-columns">
        <label>Full name<input value={form.fullName} onChange={(event) => updateField('fullName', event.target.value)} placeholder="Alex Morgan" /></label>
        <label>Work email<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="alex@company.com" /></label>
        <label>Company name<input value={form.company} onChange={(event) => updateField('company', event.target.value)} placeholder="Northstar Labs" /></label>
        <label>Role / title<input value={form.roleTitle} onChange={(event) => updateField('roleTitle', event.target.value)} placeholder="VP of Revenue" /></label>
        <label>Service needed<select value={form.serviceNeeded} onChange={(event) => updateField('serviceNeeded', event.target.value)}>
          <option>Salesforce architecture & audit</option>
          <option>Sales Cloud build</option>
          <option>Service Cloud build</option>
          <option>Apex & LWC development</option>
          <option>Flow automation</option>
          <option>REST / SOAP integration</option>
        </select></label>
        <label>Estimated budget<select value={form.budgetRange} onChange={(event) => updateField('budgetRange', event.target.value)}>
          <option value="">Select a range</option>
          <option>Under $10k</option>
          <option>$10k–$25k</option>
          <option>$25k–$50k</option>
          <option>$50k+</option>
        </select></label>
        <label className="full-span">Target timeline<select value={form.timeline} onChange={(event) => updateField('timeline', event.target.value)}>
          <option value="">Choose a target</option>
          <option>Exploring — no fixed date</option>
          <option>Next 30 days</option>
          <option>1–3 months</option>
          <option>3–6 months</option>
        </select></label>
        <label className="full-span">Project brief<textarea rows={5} value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="What needs to change, and what would a great outcome look like?" /></label>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => updateField('website', event.target.value)} /></label>
      </div>

      {error && <p className="form-error">{error}</p>}
      <div className="form-footer">
        <p><Mail size={15} /> Usually replies within one business day.</p>
        <button className="primary-button" type="submit" disabled={loading}>{loading ? <LoaderCircle className="spin" size={17} /> : 'Send project brief'} {!loading && <ArrowRight size={16} />}</button>
      </div>
    </form>
  )
}
