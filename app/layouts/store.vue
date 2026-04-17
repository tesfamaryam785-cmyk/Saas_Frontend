<script setup>
const route = useRoute()
const subdomain = computed(() => String(route.params.subdomain || ''))
</script>

<template>
  <div class="layout-default">
    <Navbar mode="store" :subdomain="subdomain" />
    <main class="layout-store__main container">
      <slot />
    </main>
    <Footer />
  </div>
</template>
