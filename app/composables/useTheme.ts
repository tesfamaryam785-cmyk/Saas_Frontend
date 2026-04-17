const STORAGE_KEY = 'cbe-theme'

export type ThemeMode = 'light' | 'dark'

export function useTheme() {
  const theme = useState<ThemeMode>('cbe-theme-mode', () => 'light')

  const isDark = computed(() => theme.value === 'dark')

  function apply(next: ThemeMode) {
    theme.value = next
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* ignore */
      }
    }
  }

  function toggle() {
    apply(isDark.value ? 'light' : 'dark')
  }

  return {
    theme,
    isDark,
    toggle,
    setTheme: apply
  }
}
