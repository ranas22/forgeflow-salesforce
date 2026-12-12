import { ArrowRight, Calculator, Check, Clock, Layers, Sparkles, Users } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

export interface LeadPrefill {
  serviceNeeded: string
  budgetRange: string
  timeline: string
  message: string
  sourceLabel: string
}

interface ProjectEstimatorProps {
  externalCloudId?: string | null
  onApplyEstimate: (prefill: LeadPrefill) => void
}

interface CloudOption {
  id: string
  label: string
  sub: string
  baseCost: number
  baseWeeks: number
  serviceOption: string
}

const CLOUD_OPTIONS: CloudOption[] = [
  { id: 'sales-cloud', label: 'Sales Cloud', sub: 'Pipeline, forecasting & automation', baseCost: 7500, baseWeeks: 3, serviceOption: 'Sales Cloud build' },
  { id: 'service-cloud', label: 'Service Cloud', sub: 'Omni-Channel, SLAs & Knowledge', baseCost: 8500, baseWeeks: 4, serviceOption: 'Service Cloud build' },
  { id: 'agentforce-ai', label: 'Agentforce & Data Cloud', sub: 'Autonomous AI agents & 360 data', baseCost: 11000, baseWeeks: 4, serviceOption: 'Salesforce architecture & audit' },
  { id: 'cpq', label: 'CPQ / Revenue Cloud', sub: 'Guided quoting, approvals & billing', baseCost: 12000, baseWeeks: 5, serviceOption: 'Sales Cloud build' },
  { id: 'integrations', label: 'MuleSoft / ERP Sync', sub: 'SAP, NetSuite, Stripe & REST APIs', baseCost: 9000, baseWeeks: 3, serviceOption: 'REST / SOAP integration' },
  { id: 'custom-lwc', label: 'Custom Apex & LWC', sub: 'Portals & tailored UI workspaces', baseCost: 8000, baseWeeks: 3, serviceOption: 'Apex & LWC development' },
  { id: 'org-audit', label: 'Org Health Audit', sub: 'Tech debt, Flows & security rescue', baseCost: 3500, baseWeeks: 2, serviceOption: 'Salesforce architecture & audit' },
]

const ORG_SIZES = [
  { id: 'startup', label: '1–25 users', tag: 'Startup', multiplier: 1.0 },
  { id: 'growth', label: '26–100 users', tag: 'Growth', multiplier: 1.25 },
  { id: 'midmarket', label: '101–500 users', tag: 'Mid-Market', multiplier: 1.55 },
  { id: 'enterprise', label: '500+ users', tag: 'Enterprise', multiplier: 1.9 },
]

const ENGAGEMENTS = [
  { id: 'new', label: 'New Implementation', mult: 1.0 },
  { id: 'rescue', label: 'Org Rescue / Upgrade', mult: 0.9 },
  { id: 'retainer', label: 'Dedicated Monthly Pod', mult: 0.85 },
]

const COMPLEXITY = [
  { id: 'standard', label: 'Standard data & native apps', addCost: 0, addWeeks: 0 },
  { id: 'complex', label: 'Legacy migration + ERP / custom APIs', addCost: 4500, addWeeks: 2 },
]

function mapBudgetRange(minCost: number): string {
  if (minCost < 10000) return 'Under $10k'
  if (minCost < 25000) return '$10k–$25k'
  if (minCost < 50000) return '$25k–$50k'
  return '$50k+'
}

function mapTimeline(maxWeeks: number): string {
  if (maxWeeks <= 4) return 'Next 30 days'
  if (maxWeeks <= 12) return '1–3 months'
  return '3–6 months'
}

export default function ProjectEstimator({ externalCloudId, onApplyEstimate }: ProjectEstimatorProps) {
  const [selectedClouds, setSelectedClouds] = useState<string[]>(['sales-cloud', 'agentforce-ai'])
  const [orgSizeId, setOrgSizeId] = useState<string>('growth')
  const [engagementId, setEngagementId] = useState<string>('new')
  const [complexityId, setComplexityId] = useState<string>('standard')

  useEffect(() => {
    if (externalCloudId && CLOUD_OPTIONS.some((c) => c.id === externalCloudId)) {
      setSelectedClouds((prev) => (prev.includes(externalCloudId) ? prev : [externalCloudId, ...prev.slice(0, 2)]))
    }
  }, [externalCloudId])

  const toggleCloud = (id: string) => {
    setSelectedClouds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev
      }
      return [...prev, id]
    })
  }

  const calculation = useMemo(() => {
    const activeClouds = CLOUD_OPTIONS.filter((c) => selectedClouds.includes(c.id))
    const orgSize = ORG_SIZES.find((s) => s.id === orgSizeId) ?? ORG_SIZES[1]
    const engagement = ENGAGEMENTS.find((e) => e.id === engagementId) ?? ENGAGEMENTS[0]
    const complexity = COMPLEXITY.find((c) => c.id === complexityId) ?? COMPLEXITY[0]

    const rawCost = activeClouds.reduce((sum, item) => sum + item.baseCost, 0) + complexity.addCost
    // Multi-cloud bundling efficiency discount
    const bundleFactor = activeClouds.length >= 3 ? 0.88 : activeClouds.length === 2 ? 0.94 : 1
    const baseTotal = Math.round((rawCost * orgSize.multiplier * engagement.mult * bundleFactor) / 500) * 500

    const minCost = Math.max(3500, Math.round((baseTotal * 0.9) / 500) * 500)
    const maxCost = Math.round((baseTotal * 1.2) / 500) * 500

    const rawWeeks = activeClouds.reduce((sum, item) => sum + item.baseWeeks, 0) + complexity.addWeeks
    const parallelWeeks = Math.max(2, Math.round(rawWeeks * (activeClouds.length > 1 ? 0.72 : 1) * (orgSize.multiplier > 1.4 ? 1.2 : 1)))
    const minWeeks = parallelWeeks
    const maxWeeks = parallelWeeks + (activeClouds.length > 2 ? 3 : 2)

    const monthlyPodCost = orgSize.multiplier >= 1.55 ? 7500 : activeClouds.length >= 2 ? 5500 : 4500

    const squad =
      orgSize.multiplier >= 1.55 || activeClouds.length >= 3
        ? '1 Solution Architect + 2 Senior Devs + 1 Admin + QA'
        : activeClouds.length === 2
          ? '1 Solution Architect + 1 Certified Dev + 1 Admin'
          : '1 Lead Architect / Developer + 1 Certified Admin'

    return {
      activeClouds,
      orgSize,
      engagement,
      complexity,
      minCost,
      maxCost,
      minWeeks,
      maxWeeks,
      monthlyPodCost,
      squad,
    }
  }, [selectedClouds, orgSizeId, engagementId, complexityId])

  const handleLockEstimate = () => {
    const cloudNames = calculation.activeClouds.map((c) => c.label).join(', ')
    const estimateString =
      engagementId === 'retainer'
        ? `~$${calculation.monthlyPodCost.toLocaleString()}/mo Dedicated Pod`
        : `$${calculation.minCost.toLocaleString()} – $${calculation.maxCost.toLocaleString()} (${calculation.minWeeks}–${calculation.maxWeeks} weeks)`

    const primaryService = calculation.activeClouds[0]?.serviceOption ?? 'Salesforce architecture & audit'

    onApplyEstimate({
      serviceNeeded: primaryService,
      budgetRange: mapBudgetRange(engagementId === 'retainer' ? calculation.monthlyPodCost * 3 : calculation.minCost),
      timeline: mapTimeline(calculation.maxWeeks),
      sourceLabel: `Pre-filled from Project Estimator (${estimateString})`,
      message: [
        `Interactive Estimator Summary:`,
        `• Clouds / Scope: ${cloudNames}`,
        `• Org Size: ${calculation.orgSize.tag} (${calculation.orgSize.label})`,
        `• Engagement: ${calculation.engagement.label}`,
        `• Data & Integration Complexity: ${calculation.complexity.label}`,
        `• Indicative Estimate: ${estimateString}`,
        `• Recommended Squad: ${calculation.squad}`,
        ``,
        `Additional context / goals:`,
      ].join('\n'),
    })

    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="estimator" className="border-y border-slate-200/80 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            <Calculator className="h-3.5 w-3.5" />
            Interactive Project Estimator
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get an instant Salesforce scope, timeline &amp; budget range.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Configure your Salesforce clouds and org size below to see a realistic delivery range—then send it straight to our architects for a fixed proposal.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Configuration Panel */}
          <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {/* Step 1: Clouds */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  1. Select Salesforce Clouds / Scope
                </span>
                <span className="text-xs font-medium text-blue-600">
                  {selectedClouds.length} selected
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {CLOUD_OPTIONS.map((cloud) => {
                  const active = selectedClouds.includes(cloud.id)
                  return (
                    <button
                      key={cloud.id}
                      type="button"
                      onClick={() => toggleCloud(cloud.id)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className={`text-sm font-semibold ${active ? 'text-blue-950' : 'text-slate-900'}`}>
                          {cloud.label}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">{cloud.sub}</div>
                      </div>
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Org Size */}
            <div>
              <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Organization Size
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ORG_SIZES.map((size) => {
                  const active = orgSizeId === size.id
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setOrgSizeId(size.id)}
                      className={`rounded-xl border px-3 py-3 text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold">{size.tag}</div>
                      <div className={`mt-0.5 text-[11px] ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                        {size.label}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 3 & 4 */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  3. Engagement Model
                </span>
                <div className="flex flex-col gap-2">
                  {ENGAGEMENTS.map((eng) => {
                    const active = engagementId === eng.id
                    return (
                      <button
                        key={eng.id}
                        type="button"
                        onClick={() => setEngagementId(eng.id)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {eng.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  4. Data &amp; Integrations
                </span>
                <div className="flex flex-col gap-2">
                  {COMPLEXITY.map((item) => {
                    const active = complexityId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setComplexityId(item.id)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Estimate Summary Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#070d1f] p-6 text-white shadow-2xl shadow-slate-900/15 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#00a1e0]/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#38bdf8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live Scope Estimate
                </span>
                <span>{calculation.orgSize.tag} Org</span>
              </div>

              <div className="mt-6 border-b border-white/10 pb-6">
                <div className="text-xs font-medium text-slate-400">
                  {engagementId === 'retainer' ? 'Estimated Monthly Retainer' : 'Estimated Project Investment'}
                </div>
                <div className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                  {engagementId === 'retainer'
                    ? `$${calculation.monthlyPodCost.toLocaleString()}/mo`
                    : `$${calculation.minCost.toLocaleString()} – $${calculation.maxCost.toLocaleString()}`}
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Indicative range including architecture, build, QA &amp; 30-day hypercare.
                </p>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <div>
                    <div className="text-xs text-slate-400">Estimated Delivery Timeline</div>
                    <div className="font-semibold text-white">
                      {engagementId === 'retainer'
                        ? 'Bi-weekly sprints • Kickoff in 5 days'
                        : `${calculation.minWeeks} – ${calculation.maxWeeks} weeks`}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <div>
                    <div className="text-xs text-slate-400">Recommended Delivery Squad</div>
                    <div className="font-semibold text-white">{calculation.squad}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <div>
                    <div className="text-xs text-slate-400">Included Scope</div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {calculation.activeClouds.map((cloud) => (
                        <span
                          key={cloud.id}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-200"
                        >
                          {cloud.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLockEstimate}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Lock Estimate &amp; Request Proposal
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                Pre-fills the consultation form below with your exact scope.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
