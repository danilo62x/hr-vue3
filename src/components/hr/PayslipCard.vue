<template>
  <div class="surface-card rounded-2xl border p-5 shadow-theme-xs">
    <div class="flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <Avatar :src="emp?.avatar" :name="emp?.name" size="md" />
        <div>
          <p class="text-sm font-semibold text-heading">{{ emp?.name ?? '—' }}</p>
          <p class="text-xs text-muted">{{ emp?.role ?? '' }}</p>
        </div>
      </div>
      <button
        type="button"
        class="flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-muted transition hover:text-brand-600"
        :aria-label="t('payroll.export')"
        :title="t('payroll.export')"
        @click="ui.notify(t('payroll.exported'), 'success')"
      >
        <IconBase name="download" :size="16" />
      </button>
    </div>

    <dl class="mt-4 space-y-1.5 text-sm">
      <div v-for="e in payslip.earnings" :key="e.labelKey" class="flex justify-between">
        <dt class="text-muted">{{ t(`payroll.items.${e.labelKey}`) }}</dt>
        <dd class="font-medium text-success-600">+{{ formatCurrency(e.amount, locale) }}</dd>
      </div>
      <div v-for="d in payslip.deductions" :key="d.labelKey" class="flex justify-between">
        <dt class="text-muted">{{ t(`payroll.items.${d.labelKey}`) }}</dt>
        <dd class="font-medium text-error-600">−{{ formatCurrency(d.amount, locale) }}</dd>
      </div>
    </dl>

    <div class="mt-4 flex items-center justify-between border-t border-themed pt-3">
      <span class="text-xs text-muted">
        {{ t('payroll.gross') }}: {{ formatCurrency(totalEarn, locale) }} · {{ t('payroll.deductionsTotal') }}: {{ formatCurrency(totalDed, locale) }}
      </span>
    </div>
    <div class="mt-2 flex items-center justify-between">
      <span class="text-sm font-medium text-heading">{{ t('payroll.net') }}</span>
      <span class="text-lg font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(payslip.net, locale) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { employeeById } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { Payslip } from '@/data/types'

const props = defineProps<{ payslip: Payslip }>()

const { t, locale } = useI18n()
const people = usePeopleStore()
const ui = useUiStore()
const emp = computed(() => employeeById(people.employees, props.payslip.employeeId))

const totalEarn = computed(() => props.payslip.earnings.reduce((s, e) => s + e.amount, 0))
const totalDed = computed(() => props.payslip.deductions.reduce((s, e) => s + e.amount, 0))
</script>
