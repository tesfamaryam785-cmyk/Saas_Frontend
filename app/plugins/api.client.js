import axios from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  // Use same-origin requests (Nuxt devProxy forwards /api → backend).
  // This avoids browser CORS "Network Error" in development.
  const baseURL = ''

  const api = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  api.interceptors.request.use(async (request) => {
    const url = String(request.url || '')
    const isAuthEndpoint =
      url.includes('/api/auth/login') || url.includes('/api/auth/register') || url.includes('/api/auth/refresh')

    // Tenant + store context (from /store/:subdomain routes)
    try {
      const tenant = useTenantStore()
      if (tenant?.current?.tenantId) {
        request.headers['X-Tenant-ID'] = tenant.current.tenantId
      }
      if (tenant?.current?.storeId) {
        request.headers['X-Store-ID'] = tenant.current.storeId
      }
      if (tenant?.current?.subdomain) {
        request.headers.subdomain = tenant.current.subdomain
      }
    } catch {
      // ignore (store might not be initialized in this context)
    }

    // Auth endpoints: OpenAPI requires `subdomain` header for register.
    // Use last visited store subdomain when available.
    try {
      if (!request.headers.subdomain) {
        const last = localStorage.getItem('cbe_last_store')
        if (last) request.headers.subdomain = last
      }
    } catch {
      /* ignore */
    }

    // If no store has ever been opened yet, fall back to configured default subdomain.
    if (!request.headers.subdomain && config.public?.defaultSubdomain) {
      request.headers.subdomain = String(config.public.defaultSubdomain)
    }

    // If we're on login/register but don't have tenant headers yet, resolve from subdomain.
    // Some environments enforce tenant context at the gateway layer.
    if (isAuthEndpoint && !request.headers['X-Tenant-ID'] && request.headers.subdomain) {
      try {
        const { data } = await api.get('/api/public/tenants/resolve', {
          params: { subdomain: String(request.headers.subdomain) }
        })
        if (data?.tenantId) request.headers['X-Tenant-ID'] = data.tenantId
        if (data?.storeId) request.headers['X-Store-ID'] = data.storeId
      } catch {
        // ignore: auth may still succeed with subdomain only
      }
    }

    // Avoid sending stale Authorization to auth endpoints (can trigger 401 on some backends)
    if (!isAuthEndpoint) {
      const token = localStorage.getItem('accessToken')
      if (token) {
        request.headers.Authorization = `Bearer ${token}`
      }
    } else {
      delete request.headers.Authorization
    }
    return request
  })

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const original = error.config
      const status = error.response?.status
      const url = original?.url || ''

      if (
        status === 401 &&
        !original?._authRetry &&
        !url.includes('/api/auth/login') &&
        !url.includes('/api/auth/register') &&
        !url.includes('/api/auth/refresh')
      ) {
        original._authRetry = true
        const refreshToken = localStorage.getItem('refreshToken')
        if (refreshToken) {
          try {
            const { data } = await api.post('/api/auth/refresh', { refreshToken })
            const access =
              data?.token?.accessToken ?? data?.accessToken ?? data?.data?.accessToken
            const nextRefresh =
              data?.token?.refreshToken ?? data?.refreshToken ?? data?.data?.refreshToken
            if (access) localStorage.setItem('accessToken', access)
            if (nextRefresh) localStorage.setItem('refreshToken', nextRefresh)
            original.headers.Authorization = `Bearer ${access || localStorage.getItem('accessToken')}`
            return api(original)
          } catch {
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
          }
        }
      }
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      api
    }
  }
})
