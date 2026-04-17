export default defineNuxtPlugin(async () => {
  const auth = useAuthStore()
  const api = useApi()

  if (!localStorage.getItem('accessToken')) {
    auth.hydrateFromStorage()
    return
  }

  auth.hydrateFromStorage()
  try {
    await auth.fetchMe(api)
  } catch {
    auth.clearSession()
  }
})
