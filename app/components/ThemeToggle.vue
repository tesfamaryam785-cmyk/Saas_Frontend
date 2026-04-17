<script setup>
const props = defineProps({
  /** Light icon on dark/transparent header (e.g. home hero) */
  onDarkBackground: {
    type: Boolean,
    default: false
  }
})

const { isDark, toggle } = useTheme()
</script>

<template>
  <button
    type="button"
    class="cbe-theme-toggle"
    :class="{ 'cbe-theme-toggle--on-dark': onDarkBackground }"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-pressed="isDark"
    :title="isDark ? 'Light mode' : 'Dark mode'"
    @click="toggle"
  >
    <!-- Sun: show in dark mode → click switches to light -->
    <svg
      v-if="isDark"
      class="cbe-theme-toggle__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
    <!-- Moon: show in light mode → click switches to dark -->
    <svg
      v-else
      class="cbe-theme-toggle__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  </button>
</template>

<style scoped>
.cbe-theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--cbe-muted);
  cursor: pointer;
  transition:
    background 0.22s ease,
    color 0.22s ease,
    transform 0.2s ease;
}

@media (min-width: 900px) {
  .cbe-theme-toggle {
    width: 2.65rem;
    height: 2.65rem;
  }
}

.cbe-theme-toggle:hover {
  background: rgba(123, 31, 162, 0.1);
  color: var(--cbe-purple-mid);
}

.cbe-theme-toggle:active {
  transform: scale(0.96);
}

.cbe-theme-toggle--on-dark {
  color: rgba(255, 255, 255, 0.88);
}

.cbe-theme-toggle--on-dark:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

.cbe-theme-toggle__icon {
  width: 1.35rem;
  height: 1.35rem;
  flex-shrink: 0;
}
</style>
