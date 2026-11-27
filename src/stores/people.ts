import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DEPARTMENTS, EMPLOYEES } from '@/data/mock'
import type { Employee } from '@/data/types'
import type { EmployeeFilters } from '@/data/query'

let seq = 1000
const nextId = () => ++seq
const _PEOPLE = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEOPLE[_hash(`hr-${id}`) % _PEOPLE.length]}?w=160&h=160&fit=crop&q=70&auto=format`

const EMPTY_FILTERS: EmployeeFilters = { query: '', departmentId: '', status: '', contract: '' }

export const usePeopleStore = defineStore(
  'hr-people',
  () => {
    const employees = ref<Employee[]>([...EMPLOYEES])
    const departments = ref([...DEPARTMENTS])
    /** persisted filter draft for the employees table */
    const filters = ref<EmployeeFilters>({ ...EMPTY_FILTERS })

    function addEmployee(e: Omit<Employee, 'id' | 'avatar'>): Employee {
      const id = nextId()
      const employee: Employee = { ...e, id, avatar: av(id) }
      employees.value = [employee, ...employees.value]
      return employee
    }
    function updateEmployee(id: number, patch: Partial<Employee>) {
      employees.value = employees.value.map((e) => (e.id === id ? { ...e, ...patch } : e))
    }
    function removeEmployee(id: number) {
      employees.value = employees.value.filter((e) => e.id !== id)
    }
    function setFilters(patch: Partial<EmployeeFilters>) {
      filters.value = { ...filters.value, ...patch }
    }
    function resetFilters() {
      filters.value = { ...EMPTY_FILTERS }
    }

    return { employees, departments, filters, addEmployee, updateEmployee, removeEmployee, setFilters, resetFilters }
  },
  {
    persist: {
      key: 'hr-people',
      pick: ['employees', 'departments', 'filters'],
    },
  }
)
