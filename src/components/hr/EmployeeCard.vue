<template>
  <button
    type="button"
    class="surface-card flex w-full flex-col items-center rounded-2xl border p-5 text-center shadow-theme-xs transition hover:shadow-theme-md"
    @click="$emit('click')"
  >
    <Avatar :src="employee.avatar" :name="employee.name" size="xl" :status="employee.status === 'active' ? 'online' : undefined" />
    <p class="mt-3 text-sm font-semibold text-heading">{{ employee.name }}</p>
    <p class="text-xs text-muted">{{ employee.role }}</p>
    <div class="mt-3">
      <StatusPill kind="employee" :status="employee.status" />
    </div>
    <div class="mt-4 flex w-full items-center justify-center gap-2 border-t border-themed pt-3 text-xs text-muted">
      <IconBase name="briefcase" :size="13" />
      {{ departmentName(people.departments, employee.departmentId) }}
    </div>
    <span class="sr-only">{{ t('employees.viewProfile') }}</span>
  </button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePeopleStore } from '@/stores/people'
import { departmentName } from '@/data/query'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from './StatusPill.vue'
import type { Employee } from '@/data/types'

defineProps<{ employee: Employee }>()
defineEmits<{ click: [] }>()

const { t } = useI18n()
const people = usePeopleStore()
</script>
