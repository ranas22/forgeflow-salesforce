import axios from 'axios'
import type { CreateLeadRequest, Lead, LeadReply, LeadStatus, ReplyRequest } from './types'

const baseURL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5025/api')

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('forgeflow_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) localStorage.removeItem('forgeflow_token')
    return Promise.reject(error)
  },
)

export async function submitLead(payload: CreateLeadRequest) {
  return api.post<{ message: string }>('/leads', payload)
}

export async function login(email: string, password: string) {
  const response = await api.post<{ token: string; expiresAt: string }>('/auth/login', { email, password })
  localStorage.setItem('forgeflow_token', response.data.token)
  return response.data
}

export function logout() {
  localStorage.removeItem('forgeflow_token')
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('forgeflow_token'))
}

export async function getLeads(search = '', status = 'All') {
  const response = await api.get<Lead[]>('/leads', { params: { search, status: status === 'All' ? undefined : status } })
  return response.data
}

export async function getLead(id: number) {
  const response = await api.get<Lead>(`/leads/${id}`)
  return response.data
}

export async function updateLeadStatus(id: number, status: LeadStatus) {
  const response = await api.patch<Lead>(`/leads/${id}/status`, { status })
  return response.data
}

export async function sendReply(id: number, payload: ReplyRequest) {
  const response = await api.post<{ lead: Lead; reply: LeadReply }>(`/leads/${id}/reply`, payload)
  return response.data
}
