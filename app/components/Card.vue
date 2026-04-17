<script setup>
defineProps({
  padded: { type: Boolean, default: true }
})
</script>

<template>
  <div class="cbe-card" :class="{ 'cbe-card--flush': !padded }">
    <slot />
  </div>
</template>

<style scoped>
.cbe-card {
  background: var(--cbe-card);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  border: 1px solid var(--cbe-border);
}

.cbe-card:not(.cbe-card--flush) {
  padding: 1.25rem 1.5rem;
}
</style>
