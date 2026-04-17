export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return

  const auth = useAuthStore()
  const api = useApi()

  if (!localStorage.getItem('accessToken')) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  if (!auth.user) {
    try {
      await auth.fetchMe(api)
    } catch {
      auth.clearSession()
      return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
})
