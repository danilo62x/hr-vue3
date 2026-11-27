<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('jobs.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('jobs.subtitle') }}</p>
    </div>

    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <div class="relative flex-1">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <IconBase name="search" :size="18" />
        </span>
        <input
          v-model="query"
          :placeholder="t('jobs.search')"
          class="h-11 w-full rounded-lg border border-themed bg-card-bg pl-10 pr-3 text-sm text-body focus-ring surface-card"
        />
      </div>
      <select v-model="dept" :class="selectCls">
        <option :value="''">{{ t('jobs.filters.allDepartments') }}</option>
        <option v-for="d in people.departments" :key="d.id" :value="d.id">{{ d.name }}</option>
      </select>
      <select v-model="mode" :class="selectCls">
        <option value="">{{ t('jobs.filters.allModes') }}</option>
        <option v-for="m in (['remote', 'hybrid', 'onsite'] as WorkMode[])" :key="m" :value="m">{{ t(`jobs.modes.${m}`) }}</option>
      </select>
    </div>

    <EmptyState v-if="rows.length === 0" icon="briefcase" :title="t('jobs.empty')" />
    <div v-else class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <JobCard v-for="job in rows" :key="job.id" :job="job" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { usePeopleStore } from '@/stores/people'
import { filterJobs } from '@/data/query'
import type { WorkMode } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import JobCard from '@/components/hr/JobCard.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('jobs.title')))

const recruit = useRecruitStore()
const people = usePeopleStore()

const query = ref('')
const dept = ref<number | ''>('')
const mode = ref('')

const rows = computed(() =>
  filterJobs(recruit.jobs, { query: query.value, departmentId: dept.value, mode: mode.value }).filter(
    (j) => j.status !== 'closed'
  )
)

const selectCls = 'h-11 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'
</script>
