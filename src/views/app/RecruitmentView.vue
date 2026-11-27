<template>
  <div>
    <PageHeader :title="t('ats.title')" :subtitle="t('ats.subtitle')">
      <template #action>
        <select
          :value="recruit.jobFilter"
          class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
          @change="onFilter"
        >
          <option value="">{{ t('ats.allJobs') }}</option>
          <option v-for="j in recruit.jobs" :key="j.id" :value="j.id">{{ j.title }}</option>
        </select>
      </template>
    </PageHeader>

    <PipelineBoard ref="board" :job-filter="recruit.jobFilter" @open="(c) => (active = c)" />

    <ModalBase v-model="modalOpen" :title="t('ats.candidate.title')" size="md" @close="active = null">
      <div v-if="active" class="space-y-5">
        <div class="flex items-center gap-3">
          <Avatar :src="active.avatar" :name="active.name" size="lg" />
          <div>
            <p class="text-base font-semibold text-heading">{{ active.name }}</p>
            <p class="text-sm text-muted">{{ active.email }}</p>
          </div>
        </div>

        <dl class="grid grid-cols-2 gap-4 text-sm">
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.appliedFor') }}</dt><dd class="font-medium text-heading">{{ jobTitle(recruit.jobs, active.jobId) }}</dd></div>
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.source') }}</dt><dd class="font-medium text-heading">{{ active.source }}</dd></div>
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.appliedAt') }}</dt><dd class="font-medium text-heading">{{ formatDate(active.appliedAt, locale) }}</dd></div>
          <div>
            <dt class="text-xs text-muted">{{ t('ats.candidate.rating') }}</dt>
            <dd class="mt-0.5 flex items-center gap-0.5">
              <IconBase
                v-for="i in 5"
                :key="i"
                name="star"
                :size="14"
                :class="i <= active.rating ? 'text-warning-500' : 'text-gray-300 dark:text-gray-600'"
              />
            </dd>
          </div>
        </dl>

        <div>
          <p class="text-xs text-muted">{{ t('ats.candidate.resume') }}</p>
          <p class="mt-1 rounded-lg border border-themed p-3 text-sm text-body">{{ active.resume }}</p>
        </div>

        <div>
          <p class="mb-2 text-xs text-muted">{{ t('ats.moveTo') }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in PIPELINE_STAGES"
              :key="s.id"
              type="button"
              :disabled="s.id === active.stage"
              class="disabled:opacity-40"
              @click="moveActive(s.id)"
            >
              <Badge :color="s.id === active.stage ? 'brand' : 'gray'" dot>{{ t(`stages.${s.nameKey}`) }}</Badge>
            </button>
          </div>
        </div>
      </div>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { PIPELINE_STAGES } from '@/data/stages'
import { jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { Candidate, StageId } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import PipelineBoard from '@/components/hr/PipelineBoard.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('ats.title')))

const recruit = useRecruitStore()
const board = ref<InstanceType<typeof PipelineBoard> | null>(null)
const active = ref<Candidate | null>(null)

const modalOpen = computed({
  get: () => active.value !== null,
  set: (v: boolean) => {
    if (!v) active.value = null
  },
})

function onFilter(e: Event) {
  const v = (e.target as HTMLSelectElement).value
  recruit.setJobFilter(v ? Number(v) : '')
}

function moveActive(stage: StageId) {
  if (!active.value) return
  board.value?.move(active.value.id, stage)
  active.value = { ...active.value, stage }
}
</script>
