<template>
  <tr class="border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
    <td class="px-5 py-3">
      <div class="flex items-center gap-3">
        <Avatar :src="emp?.avatar" :name="emp?.name" size="sm" />
        <span class="text-sm font-medium text-heading">{{ emp?.name ?? '—' }}</span>
      </div>
    </td>
    <td class="px-5 py-3">
      <Badge :color="TYPE_COLOR[request.type]">{{ t(`leave.types.${request.type}`) }}</Badge>
    </td>
    <td class="px-5 py-3 text-sm text-muted">
      {{ formatDate(request.from, locale) }} → {{ formatDate(request.to, locale) }}
    </td>
    <td class="px-5 py-3 text-sm text-body">{{ t('leave.daysCount', { count: request.days }, request.days) }}</td>
    <td class="px-5 py-3">
      <StatusPill kind="leave" :status="request.status" />
    </td>
    <td class="px-5 py-3">
      <div v-if="request.status === 'pending'" class="flex justify-end gap-1">
        <button
          type="button"
          class="rounded-md p-1.5 text-success-600 hover:bg-success-50 dark:hover:bg-success-500/10"
          :aria-label="t('leave.approve')"
          :title="t('leave.approve')"
          @click="onApprove"
        >
          <IconBase name="check" :size="16" />
        </button>
        <button
          type="button"
          class="rounded-md p-1.5 text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10"
          :aria-label="t('leave.reject')"
          :title="t('leave.reject')"
          @click="onReject"
        >
          <IconBase name="x" :size="16" />
        </button>
      </div>
      <span v-else class="block text-right text-xs text-muted">{{ t('leave.resolved') }}</span>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePeopleStore } from '@/stores/people'
import { useTimeStore } from '@/stores/time'
import { useUiStore } from '@/stores/ui'
import { employeeById } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from './StatusPill.vue'
import type { LeaveRequest, LeaveType } from '@/data/types'

const props = defineProps<{ request: LeaveRequest }>()

const { t, locale } = useI18n()
const people = usePeopleStore()
const time = useTimeStore()
const ui = useUiStore()
const emp = computed(() => employeeById(people.employees, props.request.employeeId))

const TYPE_COLOR: Record<LeaveType, 'brand' | 'warning' | 'error' | 'success' | 'gray'> = {
  vacation: 'brand',
  sick: 'error',
  personal: 'warning',
  maternity: 'success',
  remote: 'gray',
}

function onApprove() {
  time.approve(props.request.id)
  ui.notify(t('leave.approved'), 'success')
}
function onReject() {
  time.reject(props.request.id)
  ui.notify(t('leave.rejected'), 'warning')
}
</script>
