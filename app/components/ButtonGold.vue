<script setup>
defineProps({
  disabled: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false },
  outline: { type: Boolean, default: false }
})
</script>

<template>
  <button
    :type="type"
    class="cbe-btn-gold"
    :class="{ 'cbe-btn-gold--block': block, 'cbe-btn-gold--outline': outline }"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.cbe-btn-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: var(--letter-spacing);
  cursor: pointer;
  color: #3d2e08;
  background: var(--cbe-gold-shine, var(--gradient-gold));
  border: 1px solid rgba(184, 134, 11, 0.45);
  box-shadow:
    0 4px 18px rgba(212, 175, 55, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.cbe-btn-gold:hover:not(:disabled) {
  filter: brightness(1.03);
  box-shadow: 0 6px 22px rgba(212, 175, 55, 0.45);
  transform: translateY(-1px);
}

.cbe-btn-gold:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.cbe-btn-gold--block {
  width: 100%;
}

.cbe-btn-gold--outline {
  background: transparent;
  color: var(--cbe-gold);
  border: 2px solid var(--cbe-gold);
  box-shadow: none;
}

.cbe-btn-gold--outline:hover:not(:disabled) {
  background: rgba(212, 175, 55, 0.08);
}
</style>
