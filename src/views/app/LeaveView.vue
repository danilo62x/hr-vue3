<template>
  <div>
    <PageHeader :title="t('leave.title')" :subtitle="t('leave.subtitle')" />
    <div class="surface-card rounded-2xl border p-6">
      <Tabs v-model="tab" :tabs="tabs">
        <template #tab-0>
          <div class="surface-card overflow-hidden rounded-xl border">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead>
                  <tr class="border-b border-themed text-muted">
                    <th class="px-5 py-3 font-medium">{{ t('leave.columns.employee') }}</th>
                    <th class="px-5 py-3 font-medium">{{ t('leave.columns.type') }}</th>
                    <th class="px-5 py-3 font-medium">{{ t('leave.columns.period') }}</th>
                    <th class="px-5 py-3 font-medium">{{ t('leave.columns.days') }}</th>
                    <th class="px-5 py-3 font-medium">{{ t('leave.columns.status') }}</th>
                    <th class="px-5 py-3 text-right font-medium">{{ t('leave.columns.actions') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <LeaveRequestRow v-for="r in sorted" :key="r.id" :request="r" />
                </tbody>
              </table>
            </div>
          </div>
        </template>

        <template #tab-1>
          <EmptyState v-if="upcoming.length === 0" icon="calendar" :title="t('leave.empty')" />
          <div v-else class="surface-card rounded-xl border p-5">
            <ul class="space-y-3">
              <li v-for="r in upcoming" :key="r.id" class="flex items-center gap-4 rounded-xl border border-themed p-4">
                <Avatar :src="emp(r.employeeId)?.avatar" :name="emp(r.employeeId)?.name" size="sm" />
                <div class="flex-1">
                  <p class="text-sm font-medium text-heading">{{ emp(r.employeeId)?.name }}</p>
                  <p class="text-xs text-muted">
                    {{ formatDate(r.from, locale) }} → {{ formatDate(r.to, locale) }} · {{ t('leave.daysCount', { count: r.days }, r.days) }}
                  </p>
                </div>
                <Badge :color="TYPE_COLOR[r.type]">{{ t(`leave.types.${r.type}`) }}</Badge>
              </li>
            </ul>
          </div>
        </template>
      </Tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTimeStore } from '@/stores/time'
import { usePeopleStore } from '@/stores/people'
import { employeeById } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { LeaveType } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs from '@/components/ui/Tabs.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import LeaveRequestRow from '@/components/hr/LeaveRequestRow.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('leave.title')))

const time = useTimeStore()
const people = usePeopleStore()
const tab = ref(0)

const TYPE_COLOR: Record<LeaveType, 'brand' | 'warning' | 'error' | 'success' | 'gray'> = {
  vacation: 'brand',
  sick: 'error',
  personal: 'warning',
  maternity: 'success',
  remote: 'gray',
}

const sorted = computed(() =>
  [...time.requests].sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1))
)
const upcoming = computed(() =>
  time.requests.filter((r) => r.status === 'approved').sort((a, b) => a.from.localeCompare(b.from))
)
const emp = (id: number) => employeeById(people.employees, id)

const tabs = computed(() => [
  { label: t('leave.pendingTab'), icon: 'calendar-check' },
  { label: t('leave.calendarTab'), icon: 'calendar' },
])
</script>
