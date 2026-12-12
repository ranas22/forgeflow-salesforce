import { ArrowDownRight, ArrowRight, ArrowUpRight, CheckCircle2, Code2, Layers3, PlugZap, Sparkles, Workflow, Zap } from 'lucide-react'
import { useState } from 'react'
import SiteHeader from '../components/SiteHeader'
import SectionHeading from '../components/SectionHeading'
import LeadForm from '../components/LeadForm'
import { caseStudies, services } from '../lib/content'

type CaseFilter = 'All' | 'Sales Cloud' | 'Service Cloud' | 'LWC' | 'Integration'

const caseFilters: CaseFilter[] = ['All', 'Sales Cloud', 'Service Cloud', 'LWC', 'Integration']

function ServiceIcon({ name }: { name: string }) {
  if (name === 'chart') return <Workflow size={22} />
  if (name === 'spark') return <Sparkles size={22} />
  if (name === 'code') return <Code2 size={22} />
  return <Layers3 size={22} />
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<CaseFilter>('All')
  const visibleCases = activeFilter === 'All' ? caseStudies : caseStudies.filter((item) => item.category === activeFilter)

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <main>
        <section className="hero-section container">
          <div className="hero-copy">
            <div className="availability-pill"><span className="pulse-dot" /> Taking on one focused build for Q1 2027</div>
            <p className="eyebrow hero-eyebrow">Salesforce architecture + delivery</p>
            <h1>Make your Salesforce org feel <span>obvious.</span></h1>
            <p className="hero-description">I help growing teams turn Salesforce from a collection of clever fixes into a calm, connected operating system for the work that matters.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#contact">Start a project <ArrowRight size={17} /></a>
              <a className="text-button" href="#work">See selected work <ArrowDownRight size={16} /></a>
            </div>
            <div className="impact-strip">
              <div><strong>Hours recovered</strong><span>from repetitive work</span></div>
              <div><strong>Uptime protected</strong><span>with durable integrations</span></div>
              <div><strong>Velocity improved</strong><span>without adding noise</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a connected Salesforce system">
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="system-card">
              <div className="system-card-top"><span>org health / now</span><span className="live-indicator"><span /> live</span></div>
              <div className="system-score"><strong>92</strong><span>/ 100</span><div className="score-ring"><span /></div></div>
              <div className="system-list">
                <div><span className="status-icon mint"><CheckCircle2 size={14} /></span><span>Opportunity flow</span><b>clear</b></div>
                <div><span className="status-icon blue"><Zap size={14} /></span><span>Automations</span><b>18 active</b></div>
                <div><span className="status-icon amber"><PlugZap size={14} /></span><span>Integrations</span><b>synced</b></div>
              </div>
              <div className="system-footer"><span>last audit</span><strong>Today, 09:42</strong></div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-mark"><Workflow size={13} /></span><span>Flow</span><b>+34%</b></div>
            <div className="floating-chip chip-bottom"><span className="chip-avatar">AM</span><span>next best action</span><ArrowRight size={13} /></div>
          </div>
        </section>

        <section className="signal-bar">
          <div className="container signal-inner">
            <p>Built for teams who are ready to make the system <em>match the ambition.</em></p>
            <div className="signal-tags"><span>Sales Cloud</span><span>Service Cloud</span><span>Apex + LWC</span><span>Integrations</span></div>
          </div>
        </section>

        <section className="section container" id="capabilities">
          <SectionHeading eyebrow="The useful middle" title="Strategy in one hand. Delivery in the other." copy="You get a senior partner who can zoom out to the operating model, then zoom in far enough to ship the Apex, Flow, or component that makes it real." />
          <div className="capability-grid">
            {services.map((service, index) => (
              <article className={`capability-card card-${index + 1}`} key={service.title}>
                <div className="card-header"><span className="service-icon"><ServiceIcon name={service.icon} /></span><span className="card-index">{service.kicker}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="card-arrow"><ArrowUpRight size={18} /></div>
              </article>
            ))}
            <article className="capability-note">
              <div className="note-orb"><span /></div>
              <p className="eyebrow">The rule</p>
              <h3>Make the next right thing the easiest thing.</h3>
              <p>Every solution starts with the human decision it needs to support.</p>
            </article>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <SectionHeading eyebrow="Selected work" title="Specific problems. Noticeable outcomes." copy="A few representative engagement patterns — because the shape of the problem matters as much as the platform feature." />
            <div className="filter-row" role="tablist" aria-label="Filter case studies">
              {caseFilters.map((filter) => <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)} role="tab" aria-selected={activeFilter === filter}>{filter}</button>)}
            </div>
            <div className="case-grid">
              {visibleCases.map((item) => (
                <article className={`case-card accent-${item.accent}`} key={item.id}>
                  <div className="case-topline"><span>{item.tag}</span><span className="case-arrow"><ArrowUpRight size={16} /></span></div>
                  <div className="case-visual"><div className="case-signal signal-a" /><div className="case-signal signal-b" /><div className="case-signal signal-c" /><span className="case-visual-label">{item.id} / system view</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="case-detail"><span>Salesforce solution</span><strong>{item.solution}</strong></div>
                  <div className="case-outcome"><span>Outcome</span><strong>{item.outcome}</strong></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section approach-section" id="approach">
          <div className="container approach-layout">
            <div className="approach-intro"><SectionHeading eyebrow="A calmer way to build" title="Clarity before complexity." copy="The work is collaborative, opinionated, and deliberately legible. You should know what is changing, why it matters, and how to own it after launch." /></div>
            <div className="approach-steps">
              <div className="approach-step"><span>01</span><div><h3>Find the friction</h3><p>Map the real process, the edge cases, and the hidden workarounds before proposing a feature.</p></div></div>
              <div className="approach-step"><span>02</span><div><h3>Design the smallest durable system</h3><p>Choose the simplest architecture that gives the team more signal and fewer places to look.</p></div></div>
              <div className="approach-step"><span>03</span><div><h3>Ship, teach, hand over</h3><p>Build in the open, document the decisions, and leave your team with momentum — not dependency.</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy"><p className="eyebrow">Ready when you are</p><h2>Bring the knot.<br /><span>Leave with a path.</span></h2><p>Tell me what is getting in the way. I’ll help you decide whether the answer is a focused fix, a proper rebuild, or a clearer no.</p><div className="contact-detail-list"><div><span className="detail-icon"><CheckCircle2 size={16} /></span><span>Senior-level thinking from day one</span></div><div><span className="detail-icon"><Workflow size={16} /></span><span>Clear milestones and visible decisions</span></div><div><span className="detail-icon"><Sparkles size={16} /></span><span>A system your team can actually own</span></div></div></div>
            <LeadForm />
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#top"><span className="brand-mark"><span /></span><span>forgeflow<span className="brand-dot">.</span></span></a><p>Salesforce systems that move work forward.</p><div><a href="mailto:hello@forgeflow.dev">hello@forgeflow.dev</a><span>© 2026</span></div></div></footer>
    </div>
  )
}
