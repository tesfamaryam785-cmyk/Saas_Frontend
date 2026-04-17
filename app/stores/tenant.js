import { defineStore } from 'pinia'

export const useTenantStore = defineStore('tenant', {
  state: () => ({
    /** @type {{ tenantId: string, storeId: string, subdomain: string, storeName: string } | null} */
    current: null,
    loading: false,
    error: null
  }),

  actions: {
    async resolve(api, subdomain) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/api/public/tenants/resolve', {
          params: { subdomain }
        })
        this.current = {
          tenantId: data.tenantId,
          storeId: data.storeId,
          subdomain: data.subdomain,
          storeName: data.storeName
        }
        return this.current
      } catch (e) {
        this.current = null
        this.error = e.response?.data?.message || e.message || 'Store not found'
        throw e
      } finally {
        this.loading = false
      }
    },

    clear() {
      this.current = null
      this.error = null
    }
  }
})
