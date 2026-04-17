import { defineStore } from 'pinia'

const LS_KEY = 'saas_order_history'

function readLs() {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLs(orders) {
  if (import.meta.server) return
  localStorage.setItem(LS_KEY, JSON.stringify(orders))
}

/**
 * Persists orders returned from POST /api/orders and POST /api/orders/from-cart
 * because the provided API spec does not include a customer order list endpoint.
 */
export const useOrdersStore = defineStore('orders', {
  state: () => ({
    /** @type {object[]} */
    history: []
  }),

  getters: {
    sortedHistory: (state) =>
      [...state.history].sort((a, b) => {
        const ta = new Date(a.createdAt || 0).getTime()
        const tb = new Date(b.createdAt || 0).getTime()
        return tb - ta
      })
  },

  actions: {
    hydrate() {
      this.history = readLs()
    },

    rememberOrder(order) {
      if (!order?.id) return
      this.hydrate()
      const next = this.history.filter((o) => o.id !== order.id)
      next.unshift(order)
      this.history = next.slice(0, 50)
      writeLs(this.history)
    }
  }
})
