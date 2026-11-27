import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LEAVE_REQUESTS, TIME_ENTRIES } from '@/data/mock'
import type { LeaveRequest, TimeEntry } from '@/data/types'

let seq = 3000
const nextId = () => ++seq

export const useTimeStore = defineStore(
  'hr-time',
  () => {
    const entries = ref<TimeEntry[]>([...TIME_ENTRIES])
    const requests = ref<LeaveRequest[]>([...LEAVE_REQUESTS])
    /** persisted period filter for the time sheet */
    const period = ref<{ from: string; to: string }>({ from: '2026-05-25', to: '2026-05-29' })

    function approve(id: number) {
      requests.value = requests.value.map((r) => (r.id === id ? { ...r, status: 'approved' } : r))
    }
    function reject(id: number) {
      requests.value = requests.value.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r))
    }
    function addRequest(r: Omit<LeaveRequest, 'id' | 'status' | 'requestedAt'>): LeaveRequest {
      const id = nextId()
      const request: LeaveRequest = { ...r, id, status: 'pending', requestedAt: new Date().toISOString().slice(0, 10) }
      requests.value = [request, ...requests.value]
      return request
    }
    function setPeriod(from: string, to: string) {
      period.value = { from, to }
    }

    return { entries, requests, period, approve, reject, addRequest, setPeriod }
  },
  {
    persist: {
      key: 'hr-time',
      pick: ['entries', 'requests', 'period'],
    },
  }
)
