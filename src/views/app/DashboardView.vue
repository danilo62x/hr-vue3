<template>
  <div>
    <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: auth.user?.name ?? '' })" />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard :title="t('dashboard.kpis.headcount')" :value="m.headcount" icon="users" accent="brand" trend="up" trend-value="4%" />
      <KpiCard :title="t('dashboard.kpis.turnover')" :value="`${m.turnover}%`" icon="trending-down" accent="success" trend="down" trend-value="1.2%" />
      <KpiCard :title="t('dashboard.kpis.absenteeism')" :value="`${m.absenteeism}%`" icon="calendar-check" accent="warning" />
      <KpiCard :title="t('dashboard.kpis.payroll')" :value="formatCurrency(m.payrollCost, locale)" icon="file-text" accent="info" trend="up" trend-value="3%" />
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.headcountTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="area" :height="300" :series="[{ name: t('dashboard.kpis.headcount'), data: head.values }]" :options="headOptions" />
        </div>
      </div>

      <div class="surface-card rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.departmentTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="donut" :height="300" :series="byDept.map((d) => d.count)" :options="deptOptions" />
        </div>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.hiresTitle') }}</h3>
        <div class="mt-4">
          <ApexChart
            type="bar"
            :height="300"
            :series="[
              { name: t('dashboard.hires'), data: hires.hires },
              { name: t('dashboard.terminations'), data: hires.terminations },
            ]"
            :options="hiresOptions"
          />
        </div>
      </div>

      <div class="surface-card rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.birthdaysTitle') }}</h3>
        <p v-if="bdays.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noBirthdays') }}</p>
        <ul v-else class="mt-4 space-y-3">
          <li v-for="e in bdays" :key="e.id" class="flex items-center gap-3">
            <Avatar :src="e.avatar" :name="e.name" size="sm" />
            <div class="flex-1">
              <p class="text-sm font-medium text-heading">{{ e.name }}</p>
              <p class="text-xs text-muted">{{ e.role }}</p>
            </div>
            <span class="flex items-center gap-1 text-xs text-muted">
              <IconBase name="gift" :size="14" class="text-brand-500" />
              {{ new Date(e.birthday).getDate() }}/06
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-5 surface-card rounded-2xl border p-5">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.pendingTitle') }}</h3>
        <RouterLink to="/app/ferias" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
      </div>
      <p v-if="pending.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noPending') }}</p>
      <ul v-else class="mt-4 divide-y divide-themed">
        <li v-for="r in pending" :key="r.id" class="flex items-center gap-3 py-3">
          <Avatar :src="emp(r.employeeId)?.avatar" :name="emp(r.employeeId)?.name" size="sm" />
          <div class="flex-1">
            <p class="text-sm font-medium text-heading">{{ emp(r.employeeId)?.name }}</p>
            <p class="text-xs text-muted">{{ t(`leave.types.${r.type}`) }} · {{ t('leave.daysCount', { count: r.days }, r.days) }}</p>
          </div>
          <StatusPill kind="leave" :status="r.status" />
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { usePeopleStore } from '@/stores/people'
import { useTimeStore } from '@/stores/time'
import { usePayrollStore } from '@/stores/payroll'
import {
  computeMetrics,
  headByDepartment,
  hiresVsTerminations,
  headcountSeries,
  birthdays,
  pendingRequests,
  employeeById,
} from '@/data/query'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/ui/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/hr/StatusPill.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('dashboard.title')))

const auth = useAuthStore()
const people = usePeopleStore()
const time = useTimeStore()
const payroll = usePayrollStore()

const m = computed(() => computeMetrics(people.employees, time.entries, payroll.payslips, payroll.period))
const byDept = computed(() => headByDepartment(people.employees, people.departments))
const hires = hiresVsTerminations()
const head = headcountSeries()
const bdays = computed(() => birthdays(people.employees, 5))
const pending = computed(() => pendingRequests(time.requests).slice(0, 5))
const emp = (id: number) => employeeById(people.employees, id)

const headOptions: ApexOptions = {
  chart: { type: 'area' },
  xaxis: { categories: head.categories },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#465fff'],
}
const deptOptions = computed<ApexOptions>(() => ({
  labels: byDept.value.map((d) => d.department.name),
  colors: byDept.value.map((d) => d.department.color),
  legend: { position: 'bottom' },
  plotOptions: { pie: { donut: { size: '68%' } } },
}))
const hiresOptions: ApexOptions = {
  chart: { type: 'bar' },
  plotOptions: { bar: { columnWidth: '45%', borderRadius: 3 } },
  xaxis: { categories: hires.categories },
  legend: { show: true, position: 'top' },
  colors: ['#12b76a', '#f04438'],
}

// reference m via computed unwrap in template; expose unwrapped for convenience
</script>
