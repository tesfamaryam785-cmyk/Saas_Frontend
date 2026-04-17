export default defineNuxtRouteMiddleware(async (to) => {
  const tenant = useTenantStore()

  if (!to.path.startsWith('/store/')) {
    tenant.clear()
    return
  }

  const subdomain = to.params.subdomain
  if (!subdomain) return

  if (tenant.current?.subdomain === subdomain) return

  try {
    const data = await $fetch('/api/public/tenants/resolve', {
      params: { subdomain: String(subdomain) }
    })
    tenant.current = {
      tenantId: data.tenantId,
      storeId: data.storeId,
      subdomain: data.subdomain,
      storeName: data.storeName
    }
  } catch {
    throw createError({
      statusCode: 404,
      statusMessage: 'Store not found'
    })
  }
})
