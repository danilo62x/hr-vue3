<template>
  <div
    class="flex w-72 shrink-0 flex-col rounded-2xl border p-3 transition"
    :class="isOver ? 'border-brand-400 bg-brand-50/60 dark:bg-brand-500/10' : 'border-themed bg-card-bg surface-card'"
    @dragover="onDragOver($event, stage.id)"
    @dragleave="onDragLeave"
    @drop="emit('drop', stage.id)"
  >
    <div class="mb-3 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: stage.color }" />
        <span class="text-sm font-semibold text-heading">{{ t(`stages.${stage.nameKey}`) }}</span>
        <span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">
          {{ candidates.length }}
        </span>
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-2.5 overflow-y-auto no-scrollbar" style="min-height: 80px">
      <CandidateCard
        v-for="cand in candidates"
        :key="cand.id"
        :candidate="cand"
        :dragging="dragId === cand.id"
        @dragstart="(e, id) => emit('dragstart', e, id)"
        @dragend="emit('dragend')"
        @click="emit('open', cand)"
      />
      <div
        v-if="candidates.length === 0"
        class="flex flex-1 items-center justify-center rounded-xl border border-dashed border-themed py-6 text-xs text-muted"
      >
        {{ t('ats.dropHere') }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import CandidateCard from './CandidateCard.vue'
import type { Candidate, Stage, StageId } from '@/data/types'

defineProps<{
  stage: Stage
  candidates: Candidate[]
  dragId: number | null
  isOver: boolean
}>()

const emit = defineEmits<{
  dragstart: [e: DragEvent, id: number]
  dragend: []
  dragover: [stage: StageId]
  dragleave: []
  drop: [stage: StageId]
  open: [candidate: Candidate]
}>()

const { t } = useI18n()

function onDragOver(e: DragEvent, stageId: StageId) {
  e.preventDefault()
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'
  emit('dragover', stageId)
}
function onDragLeave(e: DragEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) emit('dragleave')
}
</script>
