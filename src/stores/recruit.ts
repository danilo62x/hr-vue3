import { defineStore } from 'pinia'
import { ref } from 'vue'
import { CANDIDATES, JOBS } from '@/data/mock'
import type { Candidate, Job, StageId } from '@/data/types'

let seq = 2000
const nextId = () => ++seq
const _PEOPLE = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEOPLE[_hash(`cand-${id}`) % _PEOPLE.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const today = () => new Date().toISOString().slice(0, 10)

export const useRecruitStore = defineStore(
  'hr-recruit',
  () => {
    const jobs = ref<Job[]>([...JOBS])
    const candidates = ref<Candidate[]>([...CANDIDATES])
    /** persisted ATS board filter (selected job, '' = all) */
    const jobFilter = ref<number | ''>('')

    function addCandidate(c: Omit<Candidate, 'id' | 'avatar' | 'appliedAt'>): Candidate {
      const id = nextId()
      const candidate: Candidate = { ...c, id, avatar: av(id), appliedAt: today() }
      candidates.value = [candidate, ...candidates.value]
      return candidate
    }
    function updateCandidate(id: number, patch: Partial<Candidate>) {
      candidates.value = candidates.value.map((c) => (c.id === id ? { ...c, ...patch } : c))
    }
    function removeCandidate(id: number) {
      candidates.value = candidates.value.filter((c) => c.id !== id)
    }
    /** Kanban: move a candidate to a new pipeline stage. */
    function moveStage(id: number, stage: StageId) {
      candidates.value = candidates.value.map((c) => (c.id === id ? { ...c, stage } : c))
    }

    function addJob(j: Omit<Job, 'id' | 'postedAt'>): Job {
      const id = nextId()
      const job: Job = { ...j, id, postedAt: today() }
      jobs.value = [job, ...jobs.value]
      return job
    }
    function updateJob(id: number, patch: Partial<Job>) {
      jobs.value = jobs.value.map((j) => (j.id === id ? { ...j, ...patch } : j))
    }
    function setJobFilter(jobId: number | '') {
      jobFilter.value = jobId
    }

    return {
      jobs,
      candidates,
      jobFilter,
      addCandidate,
      updateCandidate,
      removeCandidate,
      moveStage,
      addJob,
      updateJob,
      setJobFilter,
    }
  },
  {
    persist: {
      key: 'hr-recruit',
      pick: ['jobs', 'candidates', 'jobFilter'],
    },
  }
)
