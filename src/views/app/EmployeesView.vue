<template>
  <div>
    <PageHeader :title="t('employees.title')" :subtitle="t('employees.subtitle')">
      <template #action>
        <div class="flex items-center gap-1 rounded-lg border border-themed p-1">
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-md"
            :class="view === 'table' ? 'bg-brand-500 text-white' : 'text-muted'"
            :aria-label="t('employees.viewTable')"
            @click="view = 'table'"
          >
            <IconBase name="bar-chart" :size="16" />
          </button>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-md"
            :class="view === 'grid' ? 'bg-brand-500 text-white' : 'text-muted'"
            :aria-label="t('employees.viewGrid')"
            @click="view = 'grid'"
          >
            <IconBase name="grid" :size="16" />
          </button>
        </div>
      </template>
    </PageHeader>

    <div class="mb-4 flex flex-wrap gap-3">
      <select :value="people.filters.departmentId ?? ''" :class="selectCls" @change="onDept">
        <option value="">{{ t('employees.filters.allDepartments') }}</option>
        <option v-for="d in people.departments" :key="d.id" :value="d.id">{{ d.name }}</option>
      </select>
      <select :value="people.filters.status ?? ''" :class="selectCls" @change="people.setFilters({ status: ($event.target as HTMLSelectElement).value })">
        <option value="">{{ t('employees.filters.allStatuses') }}</option>
        <option v-for="s in (['active', 'vacation', 'leave', 'terminated'] as EmployeeStatus[])" :key="s" :value="s">{{ t(`employees.statuses.${s}`) }}</option>
      </select>
      <select :value="people.filters.contract ?? ''" :class="selectCls" @change="people.setFilters({ contract: ($event.target as HTMLSelectElement).value })">
        <option value="">{{ t('employees.filters.allContracts') }}</option>
        <option v-for="c in (['clt', 'pj', 'intern'] as ContractType[])" :key="c" :value="c">{{ t(`employees.contracts.${c}`) }}</option>
      </select>
    </div>

    <DataTable v-if="view === 'table'" :columns="columns" :data="rows" :page-size="8" />
    <div v-else class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <EmployeeCard v-for="e in rows" :key="e.id" :employee="e" @click="selected = e" />
    </div>

    <Drawer v-model="drawerOpen" :title="t('employees.profile.title')" @close="selected = null">
      <div v-if="selected" class="space-y-6">
        <div class="flex flex-col items-center text-center">
          <Avatar :src="selected.avatar" :name="selected.name" size="xl" />
          <p class="mt-3 text-lg font-semibold text-heading">{{ selected.name }}</p>
          <p class="text-sm text-muted">{{ selected.role }}</p>
          <div class="mt-3">
            <StatusPill kind="employee" :status="selected.status" />
          </div>
        </div>

        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('employees.profile.contact') }}</h4>
          <dl class="mt-3 space-y-2 text-sm">
            <div class="flex items-center gap-2 text-body"><IconBase name="mail" :size="15" class="text-muted" /> {{ selected.email }}</div>
            <div class="flex items-center gap-2 text-body"><IconBase name="phone" :size="15" class="text-muted" /> {{ selected.phone }}</div>
            <div class="flex items-center gap-2 text-body"><IconBase name="map-pin" :size="15" class="text-muted" /> {{ selected.location }}</div>
          </dl>
        </div>

        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('employees.profile.job') }}</h4>
          <dl class="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div><dt class="text-xs text-muted">{{ t('employees.columns.department') }}</dt><dd class="font-medium text-heading">{{ departmentName(people.departments, selected.departmentId) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ t('employees.columns.manager') }}</dt><dd class="font-medium text-heading">{{ managerName(people.employees, selected.managerId) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ t('employees.columns.admission') }}</dt><dd class="font-medium text-heading">{{ formatDate(selected.admission, locale) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ t('employees.profile.tenure') }}</dt><dd class="font-medium text-heading">{{ tenure(selected.admission, locale) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ t('employees.columns.contract') }}</dt><dd class="font-medium text-heading">{{ t(`employees.contracts.${selected.contract}`) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ t('employees.columns.salary') }}</dt><dd class="font-medium text-heading">{{ formatCurrency(selected.salary, locale) }}</dd></div>
          </dl>
        </div>

        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('employees.profile.documents') }}</h4>
          <ul class="mt-3 space-y-2">
            <li v-for="d in ['doc1', 'doc2', 'doc3']" :key="d" class="flex items-center gap-2 rounded-lg border border-themed p-2.5 text-sm text-body">
              <IconBase name="file-text" :size="16" class="text-brand-500" />
              <span class="flex-1">{{ t(`employees.profile.${d}`) }}</span>
              <IconBase name="download" :size="15" class="text-muted" />
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('employees.profile.history') }}</h4>
          <ol class="mt-3 space-y-3 border-l border-themed pl-4">
            <li v-for="e in ['event1', 'event2', 'event3']" :key="e" class="relative text-sm text-body">
              <span class="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-brand-500" />
              {{ t(`employees.profile.${e}`) }}
            </li>
          </ol>
        </div>
      </div>
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { filterEmployees, departmentName, managerName } from '@/data/query'
import { formatCurrency, formatDate, tenure } from '@/lib/format'
import type { Employee, EmployeeStatus, ContractType } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Drawer from '@/components/ui/Drawer.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/hr/StatusPill.vue'
import EmployeeCard from '@/components/hr/EmployeeCard.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('employees.title')))

const people = usePeopleStore()
const ui = useUiStore()

const view = ref<'table' | 'grid'>('table')
const selected = ref<Employee | null>(null)
const drawerOpen = computed({
  get: () => selected.value !== null,
  set: (v: boolean) => {
    if (!v) selected.value = null
  },
})

const rows = computed(() => filterEmployees(people.employees, people.filters))

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

function onDept(e: Event) {
  const v = (e.target as HTMLSelectElement).value
  people.setFilters({ departmentId: v ? Number(v) : '' })
}

const columns = computed<ColumnDef<Employee, any>[]>(() => [
  {
    accessorKey: 'name',
    header: t('employees.columns.name'),
    cell: ({ row }) => {
      const e = row.original
      return h(
        'button',
        { type: 'button', class: 'flex items-center gap-3 text-left', onClick: () => (selected.value = e) },
        [
          h(Avatar, { src: e.avatar, name: e.name, size: 'sm' }),
          h('div', {}, [
            h('p', { class: 'font-medium text-heading hover:text-brand-600' }, e.name),
            h('p', { class: 'text-xs text-muted' }, e.role),
          ]),
        ]
      )
    },
  },
  {
    accessorKey: 'departmentId',
    header: t('employees.columns.department'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, departmentName(people.departments, row.original.departmentId)),
  },
  {
    accessorKey: 'admission',
    header: t('employees.columns.admission'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, formatDate(row.original.admission, locale.value)),
  },
  {
    accessorKey: 'salary',
    header: t('employees.columns.salary'),
    cell: ({ row }) => h('span', { class: 'font-medium text-heading' }, formatCurrency(row.original.salary, locale.value)),
  },
  {
    accessorKey: 'status',
    header: t('employees.columns.status'),
    cell: ({ row }) => h(StatusPill, { kind: 'employee', status: row.original.status }),
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end gap-1' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
            'aria-label': t('employees.viewProfile'),
            onClick: () => (selected.value = row.original),
          },
          h(IconBase, { name: 'eye', size: 16 })
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10',
            'aria-label': t('common.delete'),
            onClick: () => {
              people.removeEmployee(row.original.id)
              ui.notifySuccess(t('employees.removed'))
            },
          },
          h(IconBase, { name: 'trash', size: 16 })
        ),
      ]),
  },
])
</script>
