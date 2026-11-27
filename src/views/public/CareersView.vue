<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 -z-10">
        <div class="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
      </div>
      <div class="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div class="mx-auto max-w-3xl text-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-themed bg-card-bg px-3 py-1 text-xs font-medium text-brand-600 surface-card">
            <span class="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {{ t('landing.hero.badge') }}
          </span>
          <h1 class="mt-6 text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
            {{ t('landing.hero.title') }}
          </h1>
          <p class="mx-auto mt-5 max-w-2xl text-lg text-muted">{{ t('landing.hero.subtitle') }}</p>
          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <RouterLink
              to="/vagas"
              class="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white shadow-theme-md transition hover:bg-brand-600"
            >
              {{ t('landing.hero.ctaPrimary') }}
              <IconBase name="arrow-right" :size="18" />
            </RouterLink>
            <RouterLink
              to="/sobre"
              class="flex h-12 items-center justify-center rounded-lg border border-themed bg-card-bg px-6 text-sm font-semibold text-body transition hover:bg-gray-50 surface-card dark:hover:bg-gray-800"
            >
              {{ t('landing.hero.ctaSecondary') }}
            </RouterLink>
          </div>
        </div>

        <div class="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div v-for="s in STATS" :key="s.key" class="surface-card rounded-2xl border p-5 text-center">
            <p class="text-2xl font-bold text-heading sm:text-3xl">{{ s.value }}</p>
            <p class="mt-1 text-xs text-muted">{{ t(`landing.stats.${s.key}`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold text-heading">{{ t('landing.values.title') }}</h2>
        <p class="mt-3 text-muted">{{ t('landing.values.subtitle') }}</p>
      </div>
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="v in VALUES" :key="v.key" class="surface-card rounded-2xl border p-6 transition hover:shadow-theme-md">
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="v.icon" :size="24" />
          </span>
          <h3 class="mt-5 text-lg font-semibold text-heading">{{ t(`landing.values.items.${v.key}.title`) }}</h3>
          <p class="mt-2 text-sm text-muted">{{ t(`landing.values.items.${v.key}.desc`) }}</p>
        </div>
      </div>
    </section>

    <!-- Benefits -->
    <section class="border-y border-themed bg-card-bg surface-card">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold text-heading">{{ t('landing.benefits.title') }}</h2>
          <p class="mt-3 text-muted">{{ t('landing.benefits.subtitle') }}</p>
        </div>
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="b in BENEFITS" :key="b.key" class="flex items-center gap-3 rounded-xl border border-themed p-4">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase :name="b.icon" :size="20" />
            </span>
            <p class="text-sm font-medium text-heading">{{ t(`landing.benefits.items.${b.key}`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured jobs -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex items-end justify-between">
        <div>
          <h2 class="text-3xl font-bold text-heading">{{ t('landing.featured.title') }}</h2>
          <p class="mt-2 text-muted">{{ t('landing.featured.subtitle') }}</p>
        </div>
        <RouterLink to="/vagas" class="hidden text-sm font-medium text-brand-600 hover:text-brand-700 sm:block">
          {{ t('landing.featured.viewAll') }}
        </RouterLink>
      </div>
      <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <JobCard v-for="job in featured" :key="job.id" :job="job" />
      </div>
    </section>

    <!-- Testimonials -->
    <section class="border-t border-themed bg-card-bg surface-card">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 class="text-center text-3xl font-bold text-heading">{{ t('landing.testimonials.title') }}</h2>
        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <figure v-for="tm in TESTIMONIALS" :key="tm.id" class="rounded-2xl border border-themed p-6">
            <blockquote class="text-sm text-body">“{{ t(`landing.testimonials.${tm.quoteKey}`) }}”</blockquote>
            <figcaption class="mt-5 flex items-center gap-3">
              <Avatar :src="emp(tm.employeeId)?.avatar" :name="emp(tm.employeeId)?.name" size="sm" />
              <div>
                <p class="text-sm font-semibold text-heading">{{ emp(tm.employeeId)?.name }}</p>
                <p class="text-xs text-muted">{{ emp(tm.employeeId)?.role }}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center">
        <h2 class="text-3xl font-bold text-white">{{ t('landing.cta.title') }}</h2>
        <p class="mx-auto mt-3 max-w-xl text-brand-50">{{ t('landing.cta.subtitle') }}</p>
        <RouterLink
          to="/vagas"
          class="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
        >
          {{ t('landing.cta.button') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { usePeopleStore } from '@/stores/people'
import { TESTIMONIALS } from '@/data/mock'
import { employeeById } from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import JobCard from '@/components/hr/JobCard.vue'

const { t } = useI18n()
usePageTitle()

const recruit = useRecruitStore()
const people = usePeopleStore()
const featured = computed(() => recruit.jobs.filter((j) => j.status === 'open').slice(0, 3))
const emp = (id: number) => employeeById(people.employees, id)

const VALUES = [
  { icon: 'heart', key: 'people' },
  { icon: 'award', key: 'ownership' },
  { icon: 'trending-up', key: 'growth' },
  { icon: 'users', key: 'diversity' },
  { icon: 'eye', key: 'transparency' },
  { icon: 'clock', key: 'balance' },
]
const BENEFITS = [
  { icon: 'heart', key: 'health' },
  { icon: 'home', key: 'remote' },
  { icon: 'award', key: 'learning' },
  { icon: 'calendar-check', key: 'vacation' },
  { icon: 'trending-up', key: 'equity' },
  { icon: 'shield-check', key: 'wellness' },
]
const STATS = [
  { value: '120+', key: 'people' },
  { value: '78', key: 'nps' },
  { value: '85%', key: 'remote' },
  { value: '3.4', key: 'tenure' },
]
</script>
