<template>
  <div class="flex gap-4 overflow-x-auto pb-4">
    <StageColumn
      v-for="stage in PIPELINE_STAGES"
      :key="stage.id"
      :stage="stage"
      :candidates="grouped[stage.id] ?? []"
      :drag-id="dragId"
      :is-over="overStage === stage.id"
      @dragstart="handleDragStart"
      @dragend="handleDragEnd"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
      @open="(c) => emit('open', c)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRecruitStore } from '@/stores/recruit'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { candidatesByStage } from '@/data/query'
import type { Candidate, StageId } from '@/data/types'
import StageColumn from './StageColumn.vue'

const props = defineProps<{ jobFilter: number | '' }>()
const emit = defineEmits<{ open: [candidate: Candidate] }>()

const { t } = useI18n()
const recruit = useRecruitStore()
const ui = useUiStore()

const dragId = ref<number | null>(null)
const overStage = ref<StageId | null>(null)

const grouped = computed(() => candidatesByStage(recruit.candidates, props.jobFilter))

function handleDragStart(e: DragEvent, id: number) {
  dragId.value = id
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(id))
  }
}
function handleDragEnd() {
  dragId.value = null
  overStage.value = null
}
function handleDragOver(stage: StageId) {
  if (overStage.value !== stage) overStage.value = stage
}
function handleDragLeave() {
  overStage.value = null
}
function move(id: number, stage: StageId) {
  const cand = recruit.candidates.find((c) => c.id === id)
  if (cand && cand.stage !== stage) {
    recruit.moveStage(id, stage)
    ui.notifySuccess(t('ats.moved', { stage: t(`stages.${getStage(stage).nameKey}`) }))
  }
}
function handleDrop(stage: StageId) {
  if (dragId.value != null) move(dragId.value, stage)
  dragId.value = null
  overStage.value = null
}

defineExpose({ move })
</script>
