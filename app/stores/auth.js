import { defineStore } from 'pinia'

const LS_ACCESS = 'accessToken'
const LS_REFRESH = 'refreshToken'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    hydrated: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    displayName: (state) =>
      state.user?.fullName ||
      [state.user?.firstName, state.user?.lastName].filter(Boolean).join(' ') ||
      state.user?.email ||
      ''
  },

  actions: {
    hydrateFromStorage() {
      if (import.meta.server) return
      const access = localStorage.getItem(LS_ACCESS)
      this.hydrated = true
      if (!access) {
        this.user = null
        return
      }
    },

    setSessionFromLoginResponse(payload) {
      const data = payload?.data
      const token = payload?.token
      if (token?.accessToken) localStorage.setItem(LS_ACCESS, token.accessToken)
      if (token?.refreshToken) localStorage.setItem(LS_REFRESH, token.refreshToken)
      if (data) {
        this.user = {
          id: data.id,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: data.role,
          fullName: [data.firstName, data.lastName].filter(Boolean).join(' ')
        }
      }
    },

    clearSession() {
      localStorage.removeItem(LS_ACCESS)
      localStorage.removeItem(LS_REFRESH)
      this.user = null
    },

    async login(api, body) {
      const { data } = await api.post('/api/auth/login', {
        email: body.email,
        password: body.password
      })
      this.setSessionFromLoginResponse(data)
      await this.fetchMe(api)
      return data
    },

    async register(api, body) {
      await api.post('/api/auth/register', {
        email: body.email,
        password: body.password,
        role: 'CUSTOMER',
        firstName: body.firstName,
        lastName: body.lastName,
        phoneNumber: body.phoneNumber
      })
    },

    async fetchMe(api) {
      const { data } = await api.get('/api/customers/me')
      this.user = {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        fullName: data.fullName,
        email: data.email,
        address: data.address,
        phoneNumber: data.phoneNumber,
        role: this.user?.role
      }
      return data
    },

    logout() {
      this.clearSession()
    }
  }
})
