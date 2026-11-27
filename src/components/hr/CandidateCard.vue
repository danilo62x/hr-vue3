<template>
  <div
    draggable="true"
    class="surface-card cursor-grab rounded-xl border p-3 shadow-theme-xs transition active:cursor-grabbing hover:shadow-theme-md"
    :class="dragging ? 'opacity-40' : ''"
    @dragstart="$emit('dragstart', $event, candidate.id)"
    @dragend="$emit('dragend')"
    @click="$emit('click')"
  >
    <div class="flex items-center gap-2.5">
      <Avatar :src="candidate.avatar" :name="candidate.name" size="sm" />
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold text-heading">{{ candidate.name }}</p>
        <p class="truncate text-xs text-muted">{{ jobTitle(recruit.jobs, candidate.jobId) }}</p>
      </div>
    </div>

    <div class="mt-3 flex items-center justify-between border-t border-themed pt-3">
      <span class="flex items-center gap-0.5" :aria-label="`${candidate.rating}/5`">
        <IconBase
          v-for="i in 5"
          :key="i"
          name="star"
          :size="12"
          :class="i <= candidate.rating ? 'text-warning-500' : 'text-gray-300 dark:text-gray-600'"
        />
      </span>
      <span class="flex items-center gap-1 text-xs text-muted">
        <IconBase name="clock" :size="12" />
        {{ formatDate(candidate.appliedAt, locale) }}
      </span>
    </div>
    <span class="sr-only">{{ t('ats.dragHint') }}</span>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRecruitStore } from '@/stores/recruit'
import { jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { Candidate } from '@/data/types'

defineProps<{ candidate: Candidate; dragging?: boolean }>()
defineEmits<{
  dragstart: [e: DragEvent, id: number]
  dragend: []
  click: []
}>()

const { t, locale } = useI18n()
const recruit = useRecruitStore()
</script>
