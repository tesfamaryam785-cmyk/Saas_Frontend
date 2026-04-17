import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    /** @type {object | null} */
    cart: null,
    loading: false
  }),

  getters: {
    itemCount: (state) => state.cart?.totalQuantity ?? 0,
    subtotal: (state) => state.cart?.subtotal ?? 0
  },

  actions: {
    async fetchCart(api) {
      this.loading = true
      try {
        const { data } = await api.get('/api/cart')
        this.cart = data
        return data
      } finally {
        this.loading = false
      }
    },

    setCart(data) {
      this.cart = data
    }
  }
})
