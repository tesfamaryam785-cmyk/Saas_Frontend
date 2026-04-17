export default defineNuxtPlugin(() => {
  const route = useRoute()
  watch(
    () => route.params.subdomain,
    (s) => {
      if (s) {
        try {
          localStorage.setItem('cbe_last_store', String(s))
        } catch {
          /* ignore */
        }
      }
    },
    { immediate: true }
  )
})
