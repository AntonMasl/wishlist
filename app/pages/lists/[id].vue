<template>
  <UContainer
    v-if="wishlist"
    class="py-10"
  >
    <UButton
      to="/lists"
      icon="i-lucide-arrow-left"
      label="Мои вишлисты"
      color="neutral"
      variant="link"
      class="mb-4 px-0"
    />
    <h1 class="text-2xl font-semibold wrap-break-word">
      {{ wishlist.title }}
    </h1>
    <UButton
      icon="i-lucide-trash-2"
      label="Удалить"
      color="error"
      @click="deleteOpen = true"
    />
    <UModal
      v-model:open="deleteOpen"
      title="Удалить вишлист?"
      description="Вишлист удалиться насовсем, отменить это будет нельзя"
      :ui="{ footer: 'justify-end' }"
    >
      <template #footer>
        <UButton
          label="Отмена"
          color="neutral"
          variant="outline"
          @click="deleteOpen = false"
        />
        <UButton
          label="Удалить"
          color="error"
          :loading="deleting"
          @click="deleteWishlist"
        />
      </template>
    </UModal>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  // проверяем что id только из цифр, чтобы с клиента не отправлялся лишний раз запрос при заходе
  validate: route => /^\d+$/.test(String(route.params.id)),
})

const route = useRoute()
const toast = useToast()

const { data: wishlist, error } = await useFetch(`/api/wishlists/${route.params.id}`)

if (error.value) {
  throw createError({ statusCode: error.value.statusCode, message: 'Вишлист не найден', fatal: true })
}

useSeoMeta({ title: () => wishlist.value?.title })

const deleteOpen = ref(false)
const deleting = ref(false)

async function deleteWishlist() {
  deleting.value = true
  try {
    await $fetch(`/api/wishlists/${route.params.id}`, { method: 'DELETE' })
    await navigateTo('/lists')
  }
  catch (error) {
    const message = (error as { data?: { message?: string } }).data?.message
    toast.add({
      title: message ?? 'Не удалось удалить вишлист', color: 'error',
    })
  }
}
</script>
