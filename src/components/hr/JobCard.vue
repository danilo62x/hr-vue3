<template>
  <div class="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-base font-semibold text-heading">{{ job.title }}</h3>
        <p class="mt-1 text-xs text-muted">{{ departmentName(people.departments, job.departmentId) }}</p>
      </div>
      <StatusPill kind="job" :status="job.status" />
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <Badge color="gray" icon="map-pin">{{ job.location }}</Badge>
      <Badge color="gray" icon="briefcase">{{ t(`jobs.modes.${job.mode}`) }}</Badge>
      <Badge color="gray">{{ t(`jobs.levels.${job.level}`) }}</Badge>
    </div>

    <p class="mt-4 line-clamp-2 text-sm text-muted">{{ job.summary }}</p>

    <p class="mt-4 text-sm font-semibold text-brand-600 dark:text-brand-400">
      {{ formatCurrency(job.salaryFrom, locale) }} – {{ formatCurrency(job.salaryTo, locale) }}
    </p>

    <div class="mt-4 flex items-center justify-between border-t border-themed pt-4">
      <template v-if="variant === 'public'">
        <span class="text-xs text-muted">{{ t('jobs.openings', { count: job.openings }, job.openings) }}</span>
        <RouterLink
          :to="`/vagas/${job.slug}`"
          class="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-brand-600"
        >
          {{ t('jobs.viewJob') }} <IconBase name="arrow-right" :size="14" />
        </RouterLink>
      </template>
      <span v-else class="flex items-center gap-1.5 text-xs text-muted">
        <IconBase name="users" :size="14" />
        {{ t('jobs.candidates', { count: count }, count) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePeopleStore } from '@/stores/people'
import { useRecruitStore } from '@/stores/recruit'
import { candidateCount, departmentName } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'
import StatusPill from './StatusPill.vue'
import type { Job } from '@/data/types'

const props = withDefaults(defineProps<{ job: Job; variant?: 'public' | 'admin' }>(), { variant: 'public' })

const { t, locale } = useI18n()
const people = usePeopleStore()
const recruit = useRecruitStore()

const count = computed(() => candidateCount(recruit.candidates, props.job.id))
</script>
