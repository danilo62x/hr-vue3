<template>
  <div>
    <PageHeader :title="t('time.title')" :subtitle="t('time.subtitle')">
      <template #action>
        <div class="flex items-center gap-2">
          <label class="flex items-center gap-1.5 text-xs text-muted">
            {{ t('time.from') }}
            <input type="date" :value="time.period.from" :class="inputCls" @change="time.setPeriod(($event.target as HTMLInputElement).value, time.period.to)" />
          </label>
          <label class="flex items-center gap-1.5 text-xs text-muted">
            {{ t('time.to') }}
            <input type="date" :value="time.period.to" :class="inputCls" @change="time.setPeriod(time.period.from, ($event.target as HTMLInputElement).value)" />
          </label>
        </div>
      </template>
    </PageHeader>

    <div class="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
      <KpiCard :title="t('time.summary.present')" :value="summary.present" icon="check-circle" accent="success" />
      <KpiCard :title="t('time.summary.late')" :value="summary.late" icon="clock" accent="warning" />
      <KpiCard :title="t('time.summary.absent')" :value="summary.absent" icon="x-circle" accent="error" />
      <KpiCard :title="t('time.summary.balance')" :value="`${summary.balance}h`" icon="trending-up" accent="brand" />
    </div>

    <EmptyState v-if="rows.length === 0" icon="clock" :title="t('time.empty')" />
    <div v-else class="surface-card overflow-hidden rounded-xl border">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-themed text-muted">
              <th class="px-5 py-3 font-medium">{{ t('time.columns.employee') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.date') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.clockIn') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.clockOut') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.late') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.balance') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('time.columns.status') }}</th>
            </tr>
          </thead>
          <tbody>
            <TimeEntryRow v-for="e in rows" :key="e.id" :entry="e" />
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTimeStore } from '@/stores/time'
import { timeEntriesByPeriod } from '@/data/query'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/ui/KpiCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import TimeEntryRow from '@/components/hr/TimeEntryRow.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('time.title')))

const time = useTimeStore()

const rows = computed(() => timeEntriesByPeriod(time.entries, time.period.from, time.period.to))

const summary = computed(() => {
  const present = rows.value.filter((e) => e.status === 'present' || e.status === 'remote').length
  const late = rows.value.filter((e) => e.status === 'late').length
  const absent = rows.value.filter((e) => e.status === 'absent').length
  const balance = rows.value.reduce((s, e) => s + (e.balance ?? 0), 0)
  return { present, late, absent, balance: Math.round(balance * 10) / 10 }
})

const inputCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'
</script>
