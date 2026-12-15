<template>
  <UApp :locale="ru">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { ru } from '@nuxt/ui/locale' // для экранных ридеров

useHead({
  titleTemplate: title => title ? `${title} - Вишлист` : 'Вишлист',
})
</script>
