export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const auth = useAuthStore()
  if (auth.user || localStorage.getItem('accessToken')) {
    return navigateTo('/account')
  }
})
