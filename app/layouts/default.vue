<script setup>
const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>

<template>
  <div class="layout-default">
    <Navbar mode="marketing" />
    <main :class="['layout-default__main', { 'layout-default__main--padded': !isHome }]">
      <slot />
    </main>
    <Footer />
  </div>
</template>
