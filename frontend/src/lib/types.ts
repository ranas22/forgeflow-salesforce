export type LeadStatus = 'New' | 'Contacted' | 'ProposalSent' | 'ClosedWon' | 'Archived'

export interface LeadReply {
  id: number
  leadId: number
  subject: string
  body: string
  sentAt: string
  deliveryStatus: 'Sent' | 'Failed'
}

export interface Lead {
  id: number
  fullName: string
  email: string
  company: string
  roleTitle: string
  serviceNeeded: string
  budgetRange: string
  timeline: string
  message: string
  status: LeadStatus
  createdAt: string
  updatedAt: string
  replies?: LeadReply[]
}

export interface CreateLeadRequest {
  fullName: string
  email: string
  company: string
  roleTitle: string
  serviceNeeded: string
  budgetRange: string
  timeline: string
  message: string
  website?: string
}

export interface ReplyRequest {
  subject: string
  body: string
}

export interface LeadKpis {
  total: number
  new: number
  contacted: number
  won: number
}
