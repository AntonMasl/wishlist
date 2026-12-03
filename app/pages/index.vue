<template>
  <UPageHero
    title="Вишлист без испорченных сюрпизов"
    description="Соберите подарки в список и поделитесь ссылкой. Друзья бронируют подарки, а вы не узнаете, кто что выбрал "
    :links="links"
  />
</template>

<script setup lang="ts">
const links = [{
  label: 'Мои вишлисты',
  to: '/lists',
  icon: 'i-lucide-list', // icones.js.org
}]
</script>
