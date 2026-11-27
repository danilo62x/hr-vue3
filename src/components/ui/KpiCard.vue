<template>
  <!-- KpiCard is the HR dashboard metric tile. It reuses the shared StatsCard
       implementation so the visual language stays consistent across template
       families; exposed under the SPEC-mandated name. -->
  <StatsCard
    :title="title"
    :value="value"
    :icon="icon"
    :accent="accent"
    :trend="trend"
    :trend-value="trendValue"
  />
</template>

<script setup lang="ts">
import StatsCard from './StatsCard.vue'

type Accent = 'brand' | 'success' | 'warning' | 'error' | 'info'

withDefaults(
  defineProps<{
    title: string
    value: string | number
    icon: string
    accent?: Accent
    trend?: 'up' | 'down'
    trendValue?: string
  }>(),
  { accent: 'brand' }
)
</script>
