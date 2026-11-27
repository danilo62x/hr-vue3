<template>
  <div>
    <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
    <div class="surface-card rounded-2xl border p-6">
      <Tabs v-model="tab" :tabs="tabs">
        <!-- Profile -->
        <template #tab-0>
          <Form :initial-values="profileInit" class="max-w-xl space-y-4" @submit="onSaveProfile">
            <div class="flex items-center gap-4">
              <Avatar :name="auth.user?.name" size="lg" />
              <button type="button" class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {{ t('settings.profile.changePhoto') }}
              </button>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="name" :label="t('settings.profile.name')" />
              <FormField name="email" :label="t('settings.profile.email')" type="email" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="role" :label="t('settings.profile.role')" />
              <FormField name="company" :label="t('settings.profile.company')" />
            </div>
            <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('settings.profile.save') }}
            </button>
          </Form>
        </template>

        <!-- Company -->
        <template #tab-1>
          <Form :initial-values="companyInit" class="max-w-xl space-y-4" @submit="onSaveCompany">
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="name" :label="t('settings.company.name')" />
              <FormField name="legalName" :label="t('settings.company.legalName')" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="cnpj" :label="t('settings.company.cnpj')" />
              <FormField name="city" :label="t('settings.company.city')" />
            </div>
            <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('settings.company.save') }}
            </button>
          </Form>
        </template>

        <!-- Departments -->
        <template #tab-2>
          <p class="mb-4 text-sm text-muted">{{ t('settings.departments.desc') }}</p>
          <ul class="space-y-2">
            <li v-for="d in deptRows" :key="d.department.id" class="flex items-center gap-3 rounded-xl border border-themed p-3">
              <span class="flex h-9 w-9 items-center justify-center rounded-lg text-white" :style="{ backgroundColor: d.department.color }">
                <IconBase :name="d.department.icon" :size="16" />
              </span>
              <span class="flex-1 text-sm font-medium text-heading">{{ d.department.name }}</span>
              <span class="text-xs text-muted">{{ t('settings.departments.people', { count: d.count }, d.count) }}</span>
            </li>
          </ul>
        </template>

        <!-- Notifications -->
        <template #tab-3>
          <div class="max-w-xl">
            <div v-for="k in (['email', 'push', 'candidates', 'leave'] as const)" :key="k" class="flex items-center justify-between border-b border-themed py-4 last:border-0">
              <div>
                <p class="text-sm font-medium text-heading">{{ t(`settings.notifications.${k}`) }}</p>
                <p class="text-xs text-muted">{{ t(`settings.notifications.${k}Desc`) }}</p>
              </div>
              <SwitchToggle v-model="notif[k]" />
            </div>
            <button
              type="button"
              class="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
              @click="ui.notifySuccess(t('settings.notifications.saved'))"
            >
              {{ t('common.save') }}
            </button>
          </div>
        </template>
      </Tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Form } from 'vee-validate'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { COMPANY } from '@/data/mock'
import { headByDepartment } from '@/data/query'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs from '@/components/ui/Tabs.vue'
import Avatar from '@/components/ui/Avatar.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import IconBase from '@/components/ui/IconBase.vue'
import FormField from '@/components/ui/FormField.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('settings.title')))

const auth = useAuthStore()
const people = usePeopleStore()
const ui = useUiStore()
const tab = ref(0)

const notif = reactive({ email: true, push: false, candidates: true, leave: true })

const profileInit = computed(() => ({
  name: auth.user?.name ?? '',
  email: auth.user?.email ?? '',
  role: auth.user?.role ?? '',
  company: auth.user?.company ?? '',
}))
const companyInit = { name: COMPANY.name, legalName: COMPANY.legalName, cnpj: COMPANY.cnpj, city: COMPANY.city }

const deptRows = computed(() => headByDepartment(people.employees, people.departments))

const tabs = computed(() => [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.company'), icon: 'building' },
  { label: t('settings.tabs.departments'), icon: 'briefcase' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

function onSaveProfile(values: Record<string, any>) {
  auth.updateProfile(values)
  ui.notifySuccess(t('settings.profile.saved'))
}
function onSaveCompany() {
  ui.notifySuccess(t('settings.company.saved'))
}
</script>
