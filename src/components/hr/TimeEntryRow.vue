<template>
  <tr class="border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
    <td class="px-5 py-3">
      <div class="flex items-center gap-3">
        <Avatar :src="emp?.avatar" :name="emp?.name" size="sm" />
        <span class="text-sm font-medium text-heading">{{ emp?.name ?? '—' }}</span>
      </div>
    </td>
    <td class="px-5 py-3 text-sm text-muted">{{ formatDayMonth(entry.date, locale) }}</td>
    <td class="px-5 py-3 text-sm text-body">{{ entry.clockIn ?? '—' }}</td>
    <td class="px-5 py-3 text-sm text-body">{{ entry.clockOut ?? '—' }}</td>
    <td class="px-5 py-3 text-sm text-body">
      <span v-if="entry.lateMinutes > 0" class="text-warning-600">{{ t('time.lateBy', { min: entry.lateMinutes }) }}</span>
      <template v-else>—</template>
    </td>
    <td class="px-5 py-3 text-sm font-medium" :class="entry.balance < 0 ? 'text-error-600' : 'text-success-600'">
      {{ entry.balance > 0 ? '+' : '' }}{{ entry.balance }}h
    </td>
    <td class="px-5 py-3">
      <Badge :color="STATUS_COLOR[entry.status]" dot>{{ t(`time.statuses.${entry.status}`) }}</Badge>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePeopleStore } from '@/stores/people'
import { employeeById } from '@/data/query'
import { formatDayMonth } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import type { TimeEntry, TimeStatus } from '@/data/types'

const props = defineProps<{ entry: TimeEntry }>()

const { t, locale } = useI18n()
const people = usePeopleStore()
const emp = computed(() => employeeById(people.employees, props.entry.employeeId))

const STATUS_COLOR: Record<TimeStatus, 'success' | 'warning' | 'error' | 'brand'> = {
  present: 'success',
  late: 'warning',
  absent: 'error',
  remote: 'brand',
}
</script>
