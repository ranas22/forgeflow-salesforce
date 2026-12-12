import {
  ArrowRight,
  Award,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Cpu,
  Globe,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import LeadForm from '../components/LeadForm'
import ProjectEstimator, { type LeadPrefill } from '../components/ProjectEstimator'
import SiteHeader from '../components/SiteHeader'
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  CLOUD_SOLUTIONS,
  COMPANY,
  DELIVERY_STEPS,
  ENGAGEMENT_MODELS,
  FAQS,
  TESTIMONIALS,
} from '../lib/companyData'

const HERO_TABS = [
  {
    id: 'sales',
    label: 'Sales & CPQ',
    icon: TrendingUp,
    score: '98.4%',
    scoreLabel: 'Forecast Accuracy',
    status: 'Revenue Engine Active',
    rows: [
      { name: 'Lead-to-Opportunity Routing', status: 'Automated • 1.2s', tone: 'emerald' },
      { name: 'CPQ Discount Approval Matrix', status: 'Zero Errors', tone: 'sky' },
      { name: 'Executive Pipeline Hygiene', status: '+34% Velocity', tone: 'indigo' },
    ],
    footerLeft: 'Sales Cloud • CPQ • Flow',
    footerRight: '180+ Active Users',
  },
  {
    id: 'agentforce',
    label: 'Agentforce AI',
    icon: Bot,
    score: '68%',
    scoreLabel: 'Autonomous Deflection',
    status: 'Einstein Trust Layer On',
    rows: [
      { name: 'Tier-1 Support AI Agent', status: 'Live • <12s SLA', tone: 'emerald' },
      { name: 'Data Cloud 360 Grounding', status: 'Real-Time Sync', tone: 'sky' },
      { name: 'Human Escalation Guardrails', status: '100% Audited', tone: 'indigo' },
    ],
    footerLeft: 'Agentforce • Data Cloud',
    footerRight: '24/7 Guardrailed AI',
  },
  {
    id: 'mulesoft',
    label: 'MuleSoft Sync',
    icon: Workflow,
    score: '99.98%',
    scoreLabel: 'API Uptime & Delivery',
    status: 'Event Bus Healthy',
    rows: [
      { name: 'SAP / NetSuite Bi-Directional', status: 'Idempotent', tone: 'emerald' },
      { name: 'Stripe Billing Webhooks', status: 'Retry Queue Ready', tone: 'sky' },
      { name: 'Platform Events Monitor', status: '0 Dead Letters', tone: 'indigo' },
    ],
    footerLeft: 'MuleSoft • REST • CDC',
    footerRight: '1.4M Events / Month',
  },
]

const CASE_FILTERS = ['All', 'Sales & CPQ', 'Service Cloud', 'Agentforce AI', 'Integrations'] as const

export default function HomePage() {
  const [heroTabId, setHeroTabId] = useState(HERO_TABS[0].id)
  const [activeCloudId, setActiveCloudId] = useState(CLOUD_SOLUTIONS[0].id)
  const [caseFilter, setCaseFilter] = useState<(typeof CASE_FILTERS)[number]>('All')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [estimatorCloudId, setEstimatorCloudId] = useState<string | null>(null)
  const [leadPrefill, setLeadPrefill] = useState<LeadPrefill | null>(null)

  const activeHero = HERO_TABS.find((t) => t.id === heroTabId) ?? HERO_TABS[0]
  const activeCloud = CLOUD_SOLUTIONS.find((c) => c.id === activeCloudId) ?? CLOUD_SOLUTIONS[0]
  const filteredCases =
    caseFilter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((item) => item.category === caseFilter)

  const jumpToEstimatorWithCloud = (estimatorId: string) => {
    setEstimatorCloudId(estimatorId)
    const el = document.getElementById('estimator')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const applyEngagementModel = (model: (typeof ENGAGEMENT_MODELS)[number]) => {
    setLeadPrefill({
      serviceNeeded: model.serviceOption,
      budgetRange: model.budgetRange,
      timeline: model.timeline,
      sourceLabel: `Selected Engagement: ${model.name} (${model.priceHint})`,
      message: `Interested in the ${model.name} (${model.priceHint} — ${model.cadence}).\n\nOur current Salesforce goals:`,
    })
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900 antialiased">
      <SiteHeader />

      <main>
        {/* ==================== 1. DARK ENTERPRISE HERO ==================== */}
        <section className="relative overflow-hidden bg-[#070d1f] text-white">
          {/* Ambient radial glows & subtle grid */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,161,224,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(77,95,255,0.2),transparent_55%)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#00a1e0]/10 px-3.5 py-1.5 text-xs font-medium text-sky-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  Salesforce Consulting, Agentforce AI &amp; Cloud Engineering
                </div>

                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                  We Architect{' '}
                  <span className="bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                    Salesforce Orgs
                  </span>{' '}
                  Built to Scale Revenue.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {COMPANY.name} partners with ambitious startups and enterprises to design, rescue, and scale{' '}
                  <strong className="font-semibold text-white">Sales Cloud, Service Cloud, CPQ, Agentforce AI</strong>,
                  and <strong className="font-semibold text-white">MuleSoft</strong>—led exclusively by certified
                  architects and senior engineers.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href="#estimator"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Estimate Your Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                  >
                    Book Free Org Audit
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    NDA-Protected Engagements
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-[#38bdf8]" />
                    Kickoff in 5 Business Days
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-indigo-400" />
                    US / EU / India Delivery
                  </span>
                </div>
              </div>

              {/* Right Interactive Salesforce Architecture Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#0e1730]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
                  {/* Card Tabs */}
                  <div className="flex gap-1.5 rounded-xl bg-[#070d1f] p-1">
                    {HERO_TABS.map((tab) => {
                      const Icon = tab.icon
                      const active = tab.id === activeHero.id
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHeroTabId(tab.id)}
                          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition ${
                            active
                              ? 'bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] text-white shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Metric Header */}
                  <div className="mt-6 flex items-end justify-between border-b border-white/10 pb-5">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {activeHero.scoreLabel}
                      </div>
                      <div className="mt-1 font-display text-5xl font-bold tracking-tight text-white">
                        {activeHero.score}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {activeHero.status}
                    </span>
                  </div>

                  {/* Rows */}
                  <div className="mt-5 space-y-3">
                    {activeHero.rows.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              row.tone === 'emerald'
                                ? 'text-emerald-400'
                                : row.tone === 'sky'
                                  ? 'text-[#38bdf8]'
                                  : 'text-indigo-400'
                            }`}
                          />
                          <span className="text-xs font-medium text-slate-200">{row.name}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-400">{row.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-slate-400">
                    <span>{activeHero.footerLeft}</span>
                    <strong className="font-semibold text-white">{activeHero.footerRight}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Trust Metrics Strip */}
            <div className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 sm:grid-cols-4">
              {[
                { val: '40+', label: 'Salesforce Certifications Held' },
                { val: '99.4%', label: 'On-Time Release Success Rate' },
                { val: '4.9 / 5', label: 'Verified Enterprise Client CSAT' },
                { val: '< 24 hrs', label: 'Senior Architect Response SLA' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4">
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">{stat.val}</div>
                  <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 2. INTERACTIVE CLOUD SOLUTIONS EXPLORER ==================== */}
        <section id="solutions" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Full-Lifecycle Salesforce Practice
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Every Salesforce Cloud, engineered to work as one connected system.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Explore our specialized consulting practices—from rapid Sales Cloud launches to guardrailed Agentforce AI and complex ERP integrations.
              </p>
            </div>

            {/* Interactive Pill Tabs */}
            <div className="mt-10 flex flex-wrap gap-2">
              {CLOUD_SOLUTIONS.map((cloud) => {
                const active = cloud.id === activeCloud.id
                return (
                  <button
                    key={cloud.id}
                    type="button"
                    onClick={() => setActiveCloudId(cloud.id)}
                    className={`rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {cloud.tabLabel}
                  </button>
                )
              })}
            </div>

            {/* Active Solution Card */}
            <div className="mt-8 grid gap-8 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-slate-50 p-6 shadow-sm sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  <Sparkles className="h-3 w-3" />
                  {activeCloud.badge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  {activeCloud.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{activeCloud.summary}</p>

                <ul className="mt-6 space-y-3">
                  {activeCloud.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {activeCloud.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white lg:col-span-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#38bdf8]">
                    Typical Client Impact
                  </span>
                  <div className="mt-3 font-display text-5xl font-bold tracking-tight text-white">
                    {activeCloud.outcomeMetric}
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{activeCloud.outcomeLabel}</p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="text-xs text-slate-400">Typical Delivery Window</div>
                    <div className="mt-1 text-lg font-semibold text-white">{activeCloud.typicalTimeline}</div>
                  </div>
                </div>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => jumpToEstimatorWithCloud(activeCloud.estimatorId)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                  >
                    Estimate {activeCloud.tabLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Speak with an Architect
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. INTERACTIVE PROJECT ESTIMATOR ==================== */}
        <ProjectEstimator
          externalCloudId={estimatorCloudId}
          onApplyEstimate={(prefill) => setLeadPrefill(prefill)}
        />

        {/* ==================== 4. CASE STUDIES (DARK SECTION) ==================== */}
        <section id="work" className="bg-[#070d1f] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
                  Proven Client Outcomes
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Real Salesforce transformations, measured in business KPIs.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CASE_FILTERS.map((filter) => {
                  const active = caseFilter === filter
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setCaseFilter(filter)}
                      className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#00a1e0] text-white'
                          : 'border border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredCases.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e1730] p-6 transition hover:border-[#38bdf8]/40 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#38bdf8]">
                        {item.industry}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">{item.client}</p>

                    <div className="mt-5 space-y-3 border-y border-white/10 py-4 text-sm">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Challenge
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.challenge}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Architecture Delivered
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">{item.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="font-display text-3xl font-bold text-emerald-400">
                        {item.metricValue}
                      </div>
                      <div className="text-xs text-slate-300">{item.metricLabel}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{item.secondaryMetric}</div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 5. ENGAGEMENT MODELS / PRICING ==================== */}
        <section id="engagement" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Flexible Engagement Models
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Transparent models built for startups and enterprise teams.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                No bloated agency retainers or surprise change orders. Start with a fixed-scope launch, an org rescue, or a dedicated Salesforce pod.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {ENGAGEMENT_MODELS.map((model) => {
                const featured = Boolean(model.badge)
                return (
                  <div
                    key={model.id}
                    className={`relative flex flex-col justify-between rounded-2xl p-7 ${
                      featured
                        ? 'border-2 border-blue-600 bg-slate-900 text-white shadow-2xl shadow-blue-900/15'
                        : 'border border-slate-200 bg-white text-slate-900 shadow-sm'
                    }`}
                  >
                    {model.badge && (
                      <span className="absolute -top-3.5 left-7 rounded-full bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                        {model.badge}
                      </span>
                    )}

                    <div>
                      <h3 className="font-display text-xl font-bold">{model.name}</h3>
                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-display text-3xl font-bold">{model.priceHint}</span>
                        <span className={`text-xs ${featured ? 'text-slate-400' : 'text-slate-500'}`}>
                          {model.cadence}
                        </span>
                      </div>
                      <p className={`mt-3 text-sm leading-relaxed ${featured ? 'text-slate-300' : 'text-slate-600'}`}>
                        {model.description}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                        {model.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                featured ? 'text-[#38bdf8]' : 'text-blue-600'
                              }`}
                            />
                            <span className={featured ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <p className={`mb-4 text-xs ${featured ? 'text-slate-400' : 'text-slate-500'}`}>
                        <strong className={featured ? 'text-slate-200' : 'text-slate-700'}>Best for:</strong>{' '}
                        {model.bestFor}
                      </p>
                      <button
                        type="button"
                        onClick={() => applyEngagementModel(model)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          featured
                            ? 'bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] text-white hover:brightness-110'
                            : 'border border-slate-300 bg-slate-50 text-slate-900 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
                        }`}
                      >
                        Choose {model.name.split(' ')[0]}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ==================== 6. DELIVERY PROCESS + CERTIFICATIONS ==================== */}
        <section id="process" className="border-y border-slate-200/80 bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                How We Deliver
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                A predictable 4-step framework—zero black boxes.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-display text-sm font-bold text-blue-700">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{item.duration}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Certifications Strip */}
            <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Certified Salesforce Engineering Team
                    </h3>
                    <p className="text-xs text-slate-500">
                      Every project is led by credentialed Architects &amp; Platform Developers.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                  <Cpu className="h-4 w-4" />
                  100% Senior-Led Delivery
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Layers className="h-3.5 w-3.5 text-blue-600" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 7. TESTIMONIALS + FAQ ==================== */}
        <section id="faq" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Trusted by Revenue &amp; IT Leaders
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                What our clients say after go-live.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      {t.initials}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{t.author}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="mt-20 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">FAQ</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
                  Common questions before kickoff.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Have a specific security, compliance, or multi-org architecture question? Reach out directly below.
                </p>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={item.q}
                      className="rounded-xl border border-slate-200 bg-white transition hover:border-slate-300"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-sm font-bold text-slate-900">{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180 text-blue-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 8. CONSULTATION / LEAD FORM SECTION ==================== */}
        <section id="contact" className="relative overflow-hidden bg-[#070d1f] py-20 text-white sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,161,224,0.18),transparent_55%)]" />
          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
                  Start Your Salesforce Roadmap
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                  Ready to build a Salesforce org your team loves?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Share your goals or lock in your Estimator scope. A Certified Salesforce Architect will review your brief and respond within one business day.
                </p>

                <div className="mt-8 space-y-4 border-t border-white/10 pt-8 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-[#38bdf8]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-400">Direct Consulting Desk</div>
                      <a href={`mailto:${COMPANY.email}`} className="font-semibold text-white hover:text-[#38bdf8]">
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-400">Free 30-Min Org Architecture Review</div>
                      <div className="font-semibold text-white">Mutual NDA included on request</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-indigo-400">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-400">Delivery Coverage</div>
                      <div className="font-semibold text-white">{COMPANY.locations}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <LeadForm prefill={leadPrefill} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 9. ENTERPRISE FOOTER ==================== */}
      <footer className="border-t border-white/10 bg-[#050916] text-slate-400">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="inline-flex items-center gap-2.5 text-white">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a1e0] to-[#4d5fff]">
                  <Cloud className="h-4 w-4 text-white" />
                </span>
                <span className="font-display text-base font-bold">
                  {COMPANY.shortName}
                  <span className="text-[#38bdf8]">Cloud</span>
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
                Independent Salesforce consulting, Agentforce AI, and cloud engineering firm helping modern businesses turn CRM into measurable revenue.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Practice Areas</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#solutions" className="hover:text-white">Sales Cloud &amp; CPQ</a></li>
                <li><a href="#solutions" className="hover:text-white">Service Cloud</a></li>
                <li><a href="#solutions" className="hover:text-white">Agentforce AI &amp; Data Cloud</a></li>
                <li><a href="#solutions" className="hover:text-white">MuleSoft &amp; Custom LWC</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Company</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#estimator" className="hover:text-white">Project Estimator</a></li>
                <li><a href="#work" className="hover:text-white">Case Studies</a></li>
                <li><a href="#engagement" className="hover:text-white">Engagement Models</a></li>
                <li>
                  <Link to="/admin/login" className="inline-flex items-center gap-1 hover:text-white">
                    <Lock className="h-3 w-3" />
                    Admin CRM Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
            <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
            <p>Salesforce®, Sales Cloud®, Service Cloud®, and Agentforce® are trademarks of Salesforce, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
