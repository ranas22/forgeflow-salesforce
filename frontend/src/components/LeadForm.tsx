import { ArrowRight, Check, LoaderCircle, Mail, Sparkles } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { submitLead } from '../lib/api'
import { COMPANY } from '../lib/companyData'
import type { LeadPrefill } from './ProjectEstimator'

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

interface LeadFormProps {
  prefill?: LeadPrefill | null
}

export default function LeadForm({ prefill }: LeadFormProps) {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!prefill) return
    setSubmitted(false)
    setForm((current) => ({
      ...current,
      serviceNeeded: prefill.serviceNeeded || current.serviceNeeded,
      budgetRange: prefill.budgetRange || current.budgetRange,
      timeline: prefill.timeline || current.timeline,
      message: prefill.message || current.message,
    }))
  }, [prefill])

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
      setError(`Something went wrong while sending your brief. Please try again or email ${COMPANY.email}.`)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-[460px] flex-col justify-center rounded-2xl border border-white/10 bg-[#111933] p-8 shadow-2xl">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-400">
          <Check className="h-6 w-6" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#38bdf8]">Brief Received</p>
        <h3 className="mt-2 font-display text-3xl font-bold text-white">
          Your Salesforce architect is on it.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          We’ve logged your inquiry in our CRM and will reply within one business day with a clear technical recommendation and proposed discovery slot.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#38bdf8] hover:text-white"
        >
          Submit another inquiry
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#111933] p-6 shadow-2xl sm:p-8"
    >
      <div className="mb-6 flex items-start gap-3 border-b border-white/10 pb-5">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00a1e0]/15 text-[#38bdf8]">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
            Free 30-Min Architecture Consultation
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Talk directly with a Certified Salesforce Architect—no pushy sales scripts.
          </p>
        </div>
      </div>

      {prefill && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#00a1e0]/30 bg-[#00a1e0]/10 px-3.5 py-2.5 text-xs font-medium text-sky-200">
          <Check className="h-4 w-4 shrink-0 text-[#38bdf8]" />
          <span>{prefill.sourceLabel}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Full name *
          <input
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Alex Morgan"
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white placeholder-slate-500 outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Work email *
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="alex@company.com"
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white placeholder-slate-500 outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Company name *
          <input
            value={form.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Northstar Labs"
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white placeholder-slate-500 outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Role / title
          <input
            value={form.roleTitle}
            onChange={(e) => updateField('roleTitle', e.target.value)}
            placeholder="VP of Revenue Operations"
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white placeholder-slate-500 outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Primary Salesforce need
          <select
            value={form.serviceNeeded}
            onChange={(e) => updateField('serviceNeeded', e.target.value)}
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition focus:border-[#38bdf8]"
          >
            <option>Salesforce architecture &amp; audit</option>
            <option>Sales Cloud build</option>
            <option>Service Cloud build</option>
            <option>Apex &amp; LWC development</option>
            <option>Flow automation</option>
            <option>REST / SOAP integration</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300">
          Estimated budget
          <select
            value={form.budgetRange}
            onChange={(e) => updateField('budgetRange', e.target.value)}
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition focus:border-[#38bdf8]"
          >
            <option value="">Select a range</option>
            <option>Under $10k</option>
            <option>$10k–$25k</option>
            <option>$25k–$50k</option>
            <option>$50k+</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300 sm:col-span-2">
          Target timeline
          <select
            value={form.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition focus:border-[#38bdf8]"
          >
            <option value="">Choose a target</option>
            <option>Exploring — no fixed date</option>
            <option>Next 30 days</option>
            <option>1–3 months</option>
            <option>3–6 months</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-300 sm:col-span-2">
          Project brief *
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Tell us about your current Salesforce org, pain points, or upcoming goals..."
            className="resize-y rounded-lg border border-white/15 bg-[#090f22] px-3.5 py-2.5 text-sm font-normal text-white placeholder-slate-500 outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20"
          />
        </label>

        <label className="honeypot" aria-hidden="true">
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField('website', e.target.value)}
          />
        </label>
      </div>

      {error && <p className="mt-4 text-xs font-medium text-rose-400">{error}</p>}

      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
        <p className="flex items-center gap-2 text-xs text-slate-400">
          <Mail className="h-4 w-4 text-[#38bdf8]" />
          Replies within {COMPANY.responseSla.toLowerCase()}.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 sm:w-auto"
        >
          {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : 'Request Free Consultation'}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </form>
  )
}
