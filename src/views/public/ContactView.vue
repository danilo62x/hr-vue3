<template>
  <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('contact.title') }}</h1>
      <p class="mx-auto mt-4 max-w-xl text-muted">{{ t('contact.subtitle') }}</p>
    </div>

    <div class="mt-12 grid gap-8 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div class="surface-card rounded-2xl border p-6 md:p-8">
          <Form :validation-schema="schema" class="space-y-4" @submit="onSubmit">
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="name" :label="t('contact.name')" />
              <FormField name="email" :label="t('contact.email')" type="email" />
            </div>
            <FormField name="subject" :label="t('contact.subject')" />
            <FormField name="message" as="textarea" :rows="5" :label="t('contact.message')" />
            <button type="submit" class="rounded-lg bg-brand-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('contact.send') }}
            </button>
          </Form>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-sm font-semibold text-heading">{{ t('contact.infoTitle') }}</h2>
        <div v-for="i in info" :key="i.label" class="surface-card flex items-center gap-3 rounded-xl border p-4">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="i.icon" :size="18" />
          </span>
          <div>
            <p class="text-xs text-muted">{{ i.label }}</p>
            <p class="text-sm font-medium text-heading">{{ i.value }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Form } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useUiStore } from '@/stores/ui'
import { COMPANY } from '@/data/mock'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('contact.title')))
const ui = useUiStore()

const schema = computed(() =>
  toTypedSchema(
    yup.object({
      name: yup.string().required(),
      email: yup.string().email().required(),
      subject: yup.string(),
      message: yup.string().required(),
    })
  )
)

const info = computed(() => [
  { icon: 'mail', label: t('contact.email_'), value: 'rh@nimbus.com' },
  { icon: 'phone', label: t('contact.phone'), value: '+55 11 4000-1234' },
  { icon: 'map-pin', label: t('contact.address'), value: COMPANY.city },
])

function onSubmit(_values: Record<string, unknown>, { resetForm }: { resetForm: () => void }) {
  ui.notifySuccess(t('contact.success'))
  resetForm()
}
</script>
