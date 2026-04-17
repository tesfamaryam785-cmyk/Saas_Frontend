const STORAGE_KEY = 'cbe-theme'

type ThemeMode = 'light' | 'dark'

export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  let theme: ThemeMode = 'light'
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') {
      theme = stored
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      theme = 'dark'
    }
  } catch {
    /* ignore */
  }

  const themeState = useState<ThemeMode>('cbe-theme-mode')
  themeState.value = theme
  document.documentElement.setAttribute('data-theme', theme)
})
