import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PAYSLIPS } from '@/data/mock'
import type { Payslip } from '@/data/types'

export const usePayrollStore = defineStore(
  'hr-payroll',
  () => {
    const payslips = ref<Payslip[]>([...PAYSLIPS])
    /** persisted competence selection (e.g. "2026-05") */
    const period = ref('2026-05')

    function setPeriod(p: string) {
      period.value = p
    }

    return { payslips, period, setPeriod }
  },
  {
    persist: {
      key: 'hr-payroll',
      pick: ['period'],
    },
  }
)
