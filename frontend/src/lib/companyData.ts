export const COMPANY = {
  name: 'ForgeFlow Cloud',
  shortName: 'ForgeFlow',
  tagline: 'Enterprise Salesforce Consulting & Engineering',
  email: 'hello@forgeflow.dev',
  responseSla: 'Under 24 business hours',
  locations: 'India • US • Global Remote Delivery',
}

export interface CloudSolution {
  id: string
  tabLabel: string
  title: string
  badge: string
  summary: string
  deliverables: string[]
  outcomeMetric: string
  outcomeLabel: string
  typicalTimeline: string
  stack: string[]
  estimatorId: string
  serviceOption: string
}

export const CLOUD_SOLUTIONS: CloudSolution[] = [
  {
    id: 'sales',
    tabLabel: 'Sales Cloud & CPQ',
    title: 'Revenue-Ready Sales Cloud & CPQ Architecture',
    badge: 'Core Revenue',
    summary:
      'Transform messy spreadsheets and leaky funnels into a disciplined revenue engine. We design guided selling stages, automated lead routing, territory models, and CPQ quote-to-cash workflows.',
    deliverables: [
      'End-to-end Lead-to-Cash & Opportunity stage governance',
      'Salesforce CPQ product rules, pricing tiers & DocuSign/Conga',
      'Executive pipeline & forecast dashboards reps actually trust',
      'Automated activity capture, email sync & enrichment',
    ],
    outcomeMetric: '+34%',
    outcomeLabel: 'Average pipeline velocity gain within 90 days',
    typicalTimeline: '4–8 weeks',
    stack: ['Sales Cloud', 'CPQ / Revenue Cloud', 'Flow Builder', 'Einstein Forecasting'],
    estimatorId: 'sales-cloud',
    serviceOption: 'Sales Cloud build',
  },
  {
    id: 'service',
    tabLabel: 'Service Cloud',
    title: 'Omnichannel Service Cloud & Support Operations',
    badge: 'Customer Experience',
    summary:
      'Give support teams one unified console across email, chat, phone, and self-service portals—with intelligent skill-based routing, SLA milestones, and zero tab-switching.',
    deliverables: [
      'Omni-Channel skill & priority-based case routing',
      'Entitlements, SLA escalation rules & CSAT automation',
      'Lightning Service Console & Knowledge Base setup',
      'Experience Cloud customer self-service portal',
    ],
    outcomeMetric: '-42%',
    outcomeLabel: 'Reduction in average case handle time',
    typicalTimeline: '5–9 weeks',
    stack: ['Service Cloud', 'Omni-Channel', 'Experience Cloud', 'Knowledge'],
    estimatorId: 'service-cloud',
    serviceOption: 'Service Cloud build',
  },
  {
    id: 'agentforce',
    tabLabel: 'Agentforce & AI',
    title: 'Agentforce AI Agents & Data Cloud Foundations',
    badge: 'Next-Gen AI',
    summary:
      'Deploy autonomous Salesforce AI agents safely grounded in your CRM data. From 24/7 tier-1 case resolution to AI-assisted SDR outreach, we build guardrailed AI that delivers measurable ROI.',
    deliverables: [
      'Agentforce autonomous service & sales agent configuration',
      'Data Cloud unification & real-time customer 360 profiles',
      'Prompt Builder templates with Einstein Trust Layer guardrails',
      'AI readiness audit, data hygiene & human handoff design',
    ],
    outcomeMetric: '65%',
    outcomeLabel: 'Tier-1 inquiries resolved autonomously',
    typicalTimeline: '4–6 weeks',
    stack: ['Agentforce', 'Data Cloud', 'Prompt Builder', 'Einstein Trust Layer'],
    estimatorId: 'agentforce-ai',
    serviceOption: 'Salesforce architecture & audit',
  },
  {
    id: 'integrations',
    tabLabel: 'MuleSoft & APIs',
    title: 'Resilient ERP, Billing & API Integrations',
    badge: 'Connected Enterprise',
    summary:
      'Eliminate manual copy-pasting between Salesforce and your ERP, billing, or product backend. We engineer idempotent, observable integrations with automatic retries and dead-letter alerting.',
    deliverables: [
      'Bi-directional NetSuite, SAP, Stripe & HubSpot integrations',
      'MuleSoft Anypoint APIs, Platform Events & Change Data Capture',
      'Webhook orchestration with retry queues & monitoring logs',
      'Zero-downtime legacy CRM data migration & deduplication',
    ],
    outcomeMetric: '99.98%',
    outcomeLabel: 'Automated sync reliability in production',
    typicalTimeline: '3–7 weeks',
    stack: ['MuleSoft', 'REST / SOAP', 'Platform Events', 'Apex Callouts'],
    estimatorId: 'integrations',
    serviceOption: 'REST / SOAP integration',
  },
  {
    id: 'custom',
    tabLabel: 'Apex & LWC',
    title: 'Custom Lightning Web Components & Engineering',
    badge: 'Custom Engineering',
    summary:
      'When out-of-the-box configuration hits a wall, our certified engineers build fast, governor-limit-safe Apex services and modern Lightning Web Components tailored to your exact business logic.',
    deliverables: [
      'High-speed custom LWC workspaces & partner portals',
      'Bulkified Apex triggers, Queueables & Batch architecture',
      'CI/CD pipelines with GitHub Actions & Salesforce DevOps Center',
      'Automated Jest + Apex test suites (>90% coverage)',
    ],
    outcomeMetric: '3.2×',
    outcomeLabel: 'Faster rep workflow completion on custom LWC',
    typicalTimeline: '4–10 weeks',
    stack: ['Apex', 'LWC', 'Experience Cloud', 'DevOps Center'],
    estimatorId: 'custom-lwc',
    serviceOption: 'Apex & LWC development',
  },
  {
    id: 'managed',
    tabLabel: 'Managed Services',
    title: 'Dedicated Salesforce Pod & Org Rescue',
    badge: 'Ongoing Scale',
    summary:
      'Stop paying full-time overhead for fragmented talent. Get a vetted pod of Solution Architect, Certified Developer, and Admin who maintain, optimize, and evolve your org every sprint.',
    deliverables: [
      'Comprehensive Org Health Audit & technical debt cleanup',
      'Migration from legacy Workflow Rules & Process Builder to Flows',
      'Bi-weekly sprint releases, user training & admin support',
      'License optimization, security reviews & release readiness',
    ],
    outcomeMetric: '40%',
    outcomeLabel: 'Lower TCO vs. hiring an in-house Salesforce team',
    typicalTimeline: 'Ongoing monthly',
    stack: ['Managed Admin', 'Release Governance', 'Flow Migration', '24/7 SLA'],
    estimatorId: 'org-audit',
    serviceOption: 'Salesforce architecture & audit',
  },
]

export interface CaseStudyItem {
  id: string
  category: 'Sales & CPQ' | 'Service Cloud' | 'Agentforce AI' | 'Integrations'
  industry: string
  client: string
  title: string
  challenge: string
  solution: string
  metricValue: string
  metricLabel: string
  secondaryMetric: string
  tags: string[]
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    category: 'Sales & CPQ',
    industry: 'B2B FinTech SaaS',
    client: 'Northstar Payments',
    title: 'Multi-Region Sales Cloud & CPQ Modernization',
    challenge:
      'Sales reps spent 45+ minutes building custom pricing spreadsheets, causing 22% quote errors and stalled end-of-quarter approvals.',
    solution:
      'Architected Salesforce CPQ with automated discount guardrails, DocuSign e-signature, and executive cohort dashboards across 180 users.',
    metricValue: '3.1×',
    metricLabel: 'Faster quote-to-close cycle',
    secondaryMetric: '0% pricing approval errors',
    tags: ['Sales Cloud', 'CPQ', 'Flow Automation'],
  },
  {
    id: 'cs-2',
    category: 'Service Cloud',
    industry: 'Healthcare Technology',
    client: 'Veridian Health Systems',
    title: 'Unified Omnichannel Support & Patient Operations',
    challenge:
      'Support agents juggled 5 disconnected tools with no SLA tracking, leading to missed escalations and falling CSAT.',
    solution:
      'Deployed Service Cloud with skill-based Omni-Channel routing, custom LWC patient context sidebar, and automated SLA milestones.',
    metricValue: '−46%',
    metricLabel: 'Average case handle time',
    secondaryMetric: '96.4% SLA compliance',
    tags: ['Service Cloud', 'LWC', 'Omni-Channel'],
  },
  {
    id: 'cs-3',
    category: 'Agentforce AI',
    industry: 'E-Commerce & Retail',
    client: 'Atlas Commerce Group',
    title: 'Agentforce Autonomous Support & Data Cloud 360',
    challenge:
      'Seasonal order volume spiked 4× every quarter, overwhelming human support teams with repetitive order-status and return tickets.',
    solution:
      'Unified ERP + storefront data in Data Cloud and launched guardrailed Agentforce AI agents with seamless live-agent handoff.',
    metricValue: '68%',
    metricLabel: 'Autonomous ticket deflection',
    secondaryMetric: '< 12s first response time',
    tags: ['Agentforce', 'Data Cloud', 'Service Cloud'],
  },
  {
    id: 'cs-4',
    category: 'Integrations',
    industry: 'Global Logistics',
    client: 'Relay Freight Network',
    title: 'Real-Time ERP & Shipment Event Architecture',
    challenge:
      'Nightly CSV syncs between SAP and Salesforce broke silently, leaving account managers blind to delayed shipments and billing holds.',
    solution:
      'Engineered an event-driven MuleSoft + Platform Events pipeline with idempotent retries, dead-letter queues, and live Ops alerting.',
    metricValue: '99.98%',
    metricLabel: 'Real-time sync reliability',
    secondaryMetric: '14 hrs/wk saved per ops team',
    tags: ['MuleSoft', 'Platform Events', 'Apex REST'],
  },
]

export interface EngagementModel {
  id: string
  name: string
  badge?: string
  priceHint: string
  cadence: string
  description: string
  features: string[]
  bestFor: string
  serviceOption: string
  budgetRange: string
  timeline: string
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'quickstart',
    name: 'QuickStart Implementation',
    priceHint: 'From $8k',
    cadence: 'Fixed scope • 4–6 weeks',
    description: 'Launch a clean, scalable Sales or Service Cloud org with best-practice security, automation, and team training.',
    features: [
      'Discovery workshop & data model blueprint',
      'Core cloud configuration & Flow automation',
      'Clean data migration & executive dashboards',
      'Admin handoff + 30-day hypercare support',
    ],
    bestFor: 'Startups & growing teams launching Salesforce right the first time',
    serviceOption: 'Sales Cloud build',
    budgetRange: 'Under $10k',
    timeline: 'Next 30 days',
  },
  {
    id: 'dedicated-pod',
    name: 'Dedicated Salesforce Pod',
    badge: 'Most Popular',
    priceHint: 'From $4.5k',
    cadence: 'Per month • Flexible retainer',
    description: 'Your fractional Salesforce engineering department—Architect, Senior Dev, and Admin shipping improvements every sprint.',
    features: [
      'Dedicated Solution Architect + Certified Dev + Admin',
      'Weekly sprint demos & transparent backlog tracking',
      'Custom LWC, Apex, Integrations & Flow enhancements',
      'Priority SLA support, release management & QA',
    ],
    bestFor: 'Scaling companies that want continuous velocity without hiring overhead',
    serviceOption: 'Apex & LWC development',
    budgetRange: '$10k–$25k',
    timeline: '1–3 months',
  },
  {
    id: 'audit-rescue',
    name: 'Org Health Audit & Rescue',
    priceHint: 'From $3.5k',
    cadence: '2-week deep dive',
    description: 'Inherited a slow, tangled Salesforce org? We audit every Flow, Apex class, permission set, and license—then fix what matters.',
    features: [
      '100-point technical debt, security & governor-limit audit',
      'License spend optimization & unused feature cleanup',
      'Prioritized 90-day remediation & AI-readiness roadmap',
      'Executive readout + hands-on rescue execution option',
    ],
    bestFor: 'Teams struggling with slow orgs, broken automations, or low user adoption',
    serviceOption: 'Salesforce architecture & audit',
    budgetRange: 'Under $10k',
    timeline: 'Next 30 days',
  },
]

export const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discover & Audit',
    duration: 'Week 1',
    description:
      'We map your revenue or support workflows, interview key stakeholders, and audit existing systems so we solve root bottlenecks—not symptoms.',
  },
  {
    step: '02',
    title: 'Architect & Blueprint',
    duration: 'Week 2',
    description:
      'You receive a clear data model, integration diagram, security matrix, and sprint plan with fixed milestones before a single line of code is written.',
  },
  {
    step: '03',
    title: 'Agile Build & QA',
    duration: 'Weeks 3–6',
    description:
      'Iterative sandbox builds with weekly live demos, automated Apex/Jest tests, and UAT sign-off so there are zero surprises at go-live.',
  },
  {
    step: '04',
    title: 'Enable & Scale',
    duration: 'Go-Live+',
    description:
      'Zero-downtime deployment, role-based team training, playbooks, and ongoing managed support as your business and AI roadmap evolve.',
  },
]

export const CERTIFICATIONS = [
  'Salesforce Application Architect',
  'Salesforce System Architect',
  'Platform Developer II',
  'Sales Cloud Consultant',
  'Service Cloud Consultant',
  'Data Cloud & Agentforce Specialist',
  'MuleSoft Certified Developer',
  'Salesforce CPQ Specialist',
]

export const TESTIMONIALS = [
  {
    quote:
      'ForgeFlow replaced six months of stalled consulting work in five weeks. Our sales team finally lives inside Salesforce, and leadership trusts the Monday forecast.',
    author: 'Rachel Lin',
    role: 'VP of Revenue Operations, Northstar Payments',
    initials: 'RL',
  },
  {
    quote:
      'What sets them apart is senior architecture from day one. They didn’t just build what we asked—they showed us a cleaner Flow + LWC design that cut license costs by 25%.',
    author: 'Marcus Vance',
    role: 'Director of Business Systems, Relay Freight',
    initials: 'MV',
  },
  {
    quote:
      'Our Agentforce pilot went from concept to resolving 68% of tier-1 support requests in under six weeks. Best Salesforce partner we have worked with.',
    author: 'Priya Deshmukh',
    role: 'Head of Customer Experience, Atlas Commerce',
    initials: 'PD',
  },
]

export const FAQS = [
  {
    q: 'How quickly can ForgeFlow Cloud kick off a new project?',
    a: 'We typically start discovery within 5 business days of scope sign-off. For urgent Org Rescue or production outages, our senior architects can engage within 48 hours.',
  },
  {
    q: 'Do you work with both global (US/UK/EU) and Indian companies?',
    a: 'Yes. We operate a global delivery model with overlapping US/EU and IST working hours, clear Slack/Teams communication, and weekly executive demos.',
  },
  {
    q: 'Can you fix or take over an existing messy Salesforce org?',
    a: 'Absolutely—over half our engagements start with an Org Health Audit & Rescue. We clean up legacy Workflow Rules, Process Builders, governor-limit issues, and duplicate data without disrupting daily operations.',
  },
  {
    q: 'How do you handle security, data privacy, and NDAs?',
    a: 'We sign mutual NDAs before accessing any sandbox or production metadata, follow least-privilege access principles, and deploy exclusively through version-controlled CI/CD pipelines.',
  },
  {
    q: 'What happens after go-live? Do you offer ongoing support?',
    a: 'Every fixed-scope project includes 30 days of hypercare. After that, most clients transition to a flexible Dedicated Salesforce Pod or lightweight monthly retainer for continuous enhancements.',
  },
]
