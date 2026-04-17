<script setup>
defineProps({
  disabled: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false }
})
</script>

<template>
  <button :type="type" class="cbe-btn-primary" :class="{ 'cbe-btn-primary--block': block }" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.cbe-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border: none;
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: var(--letter-spacing);
  cursor: pointer;
  color: #fff;
  background: var(--gradient-primary);
  box-shadow: 0 4px 14px rgba(90, 15, 107, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.cbe-btn-primary:hover:not(:disabled) {
  filter: brightness(1.05);
  box-shadow: 0 6px 20px rgba(90, 15, 107, 0.45);
  transform: translateY(-1px);
}

.cbe-btn-primary:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.cbe-btn-primary--block {
  width: 100%;
}
</style>
