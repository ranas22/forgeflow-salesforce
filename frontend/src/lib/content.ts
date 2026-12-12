import type { LeadStatus } from './types'

export const services = [
  { title: 'Revenue operations', kicker: '01', description: 'Turn a maze of objects, stages, and handoffs into a sales system your team can actually trust.', icon: 'chart' },
  { title: 'Service experiences', kicker: '02', description: 'Design case flows, automations, and agent tooling that make every customer conversation feel considered.', icon: 'spark' },
  { title: 'Custom platform work', kicker: '03', description: 'Ship reliable Apex, LWC, and integrations that fit the grain of your business — without creating a new black box.', icon: 'code' },
  { title: 'Org clarity', kicker: '04', description: 'Audit the architecture, simplify the backlog, and leave your team with a system they can keep improving.', icon: 'layers' },
]

export const caseStudies = [
  {
    id: 'northstar',
    title: 'Northstar Health',
    category: 'Service Cloud',
    tag: 'Service Cloud',
    description: 'A growing care network needed a cleaner path from intake to resolution.',
    solution: 'Rebuilt case routing with Omni-Channel, Flow orchestration, and a focused agent workspace.',
    outcome: '42% less manual triage',
    accent: 'violet',
  },
  {
    id: 'atlas',
    title: 'Atlas Commerce',
    category: 'Sales Cloud',
    tag: 'Sales Cloud',
    description: 'The sales team had data everywhere and confidence nowhere.',
    solution: 'Unified opportunity hygiene with guided stages, validation rules, and forecast-ready reporting.',
    outcome: '2.4× faster deal reviews',
    accent: 'cyan',
  },
  {
    id: 'relay',
    title: 'Relay Logistics',
    category: 'Integration',
    tag: 'Integration',
    description: 'Critical shipment updates lived in a separate system with no shared rhythm.',
    solution: 'Delivered a resilient REST integration with Apex queues, retries, and a visible exception console.',
    outcome: '99.98% sync reliability',
    accent: 'lime',
  },
  {
    id: 'meridian',
    title: 'Meridian Labs',
    category: 'LWC',
    tag: 'LWC',
    description: 'Specialists were burning time hunting for context across three record pages.',
    solution: 'Built a compact LWC command center that surfaces signals, next steps, and ownership in one view.',
    outcome: '8 hours saved per rep / week',
    accent: 'amber',
  },
]

export const leadStatuses: Array<'All' | LeadStatus> = ['All', 'New', 'Contacted', 'ProposalSent', 'ClosedWon', 'Archived']

export const quickReplies = [
  {
    label: 'Discovery call invite',
    subject: 'A quick discovery call about your Salesforce project',
    body: 'Thanks for reaching out — I would love to understand the goals behind this project and where the current system is getting in the way.\n\nWould a 30-minute discovery call next week be useful? Share a couple of times that work for you and I will make it easy from there.',
  },
  {
    label: 'Need more details',
    subject: 'A few questions about your Salesforce brief',
    body: 'Thanks for the thoughtful brief. Before I suggest a path, I would love to clarify a few details around your current org, the teams involved, and the outcome that matters most.\n\nCould you send over a little more context on those points?',
  },
  {
    label: 'Proposal & next steps',
    subject: 'Proposal and next steps for your Salesforce project',
    body: 'I have pulled together a clear path forward based on our conversation. The proposal outlines the work, milestones, and the decisions we will make together along the way.\n\nI am happy to walk you through it live and answer any questions.',
  },
]
