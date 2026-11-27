<template>
  <div>
    <PageHeader :title="t('payroll.title')" :subtitle="t('payroll.subtitle')">
      <template #action>
        <select
          :value="payroll.period"
          class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
          @change="payroll.setPeriod(($event.target as HTMLSelectElement).value)"
        >
          <option v-for="p in periods" :key="p" :value="p">{{ periodLabel(p) }}</option>
        </select>
      </template>
    </PageHeader>

    <div class="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <KpiCard :title="t('payroll.total')" :value="formatCurrency(total, locale)" icon="file-text" accent="brand" />
      <KpiCard :title="t('payroll.headcount')" :value="rows.length" icon="users" accent="info" />
      <KpiCard :title="t('payroll.average')" :value="formatCurrency(average, locale)" icon="dollar" accent="success" />
    </div>

    <EmptyState v-if="rows.length === 0" icon="file-text" :title="t('common.noResults')" />
    <div v-else class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <PayslipCard v-for="p in rows" :key="p.id" :payslip="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePayrollStore } from '@/stores/payroll'
import { payslipsByPeriod, payrollTotal } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/ui/KpiCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PayslipCard from '@/components/hr/PayslipCard.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('payroll.title')))

const payroll = usePayrollStore()

const periods = computed(() => Array.from(new Set(payroll.payslips.map((p) => p.period))).sort().reverse())
const rows = computed(() => payslipsByPeriod(payroll.payslips, payroll.period))
const total = computed(() => payrollTotal(payroll.payslips, payroll.period))
const average = computed(() => (rows.value.length ? Math.round(total.value / rows.value.length) : 0))

function periodLabel(p: string) {
  const [y, m] = p.split('-')
  return new Intl.DateTimeFormat(locale.value, { month: 'long', year: 'numeric' }).format(new Date(Number(y), Number(m) - 1, 1))
}
</script>
