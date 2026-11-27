<template>
  <Badge :color="color" dot>{{ label }}</Badge>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Badge from '@/components/ui/Badge.vue'
import type { EmployeeStatus, JobStatus, LeaveStatus } from '@/data/types'

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray'

const props = defineProps<{
  /** which status domain to render */
  kind: 'employee' | 'leave' | 'job'
  status: EmployeeStatus | LeaveStatus | JobStatus
}>()

const { t } = useI18n()

const EMPLOYEE_COLOR: Record<EmployeeStatus, Color> = {
  active: 'success',
  vacation: 'brand',
  leave: 'warning',
  terminated: 'gray',
}
const LEAVE_COLOR: Record<LeaveStatus, Color> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'error',
}
const JOB_COLOR: Record<JobStatus, Color> = {
  open: 'success',
  paused: 'warning',
  closed: 'gray',
}

const color = computed<Color>(() => {
  if (props.kind === 'employee') return EMPLOYEE_COLOR[props.status as EmployeeStatus]
  if (props.kind === 'leave') return LEAVE_COLOR[props.status as LeaveStatus]
  return JOB_COLOR[props.status as JobStatus]
})

const label = computed(() => {
  if (props.kind === 'employee') return t(`employees.statuses.${props.status}`)
  if (props.kind === 'leave') return t(`leave.statuses.${props.status}`)
  return t(`jobs.statuses.${props.status}`)
})
</script>
