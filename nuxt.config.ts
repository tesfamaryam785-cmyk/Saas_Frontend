import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  devtools: { enabled: false },

  modules: ['@pinia/nuxt'],

  plugins: ['~/plugins/api.client.js', '~/plugins/auth-hydrate.client.js', '~/plugins/last-store.client.js'],

  css: ['~/assets/css/main.css'],

  nitro: {
    // Avoid browser CORS issues in development by proxying /api → backend.
    // The browser talks to the Nuxt origin, Nuxt talks to the API origin.
    devProxy: {
      '/api': {
        target: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://10.14.214.171:8080',
        changeOrigin: true
      }
    }
  },

  app: {
    head: {
      titleTemplate: '%s · CBE Store',
      title: 'CBE Store',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#5a0f6b' }
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500&display=swap'
        }
      ]
    }
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '',
      // Default tenant/store subdomain used for auth flows before any store is opened.
      // Must exist in the backend environment.
      defaultSubdomain: process.env.NUXT_PUBLIC_DEFAULT_SUBDOMAIN || 'default'
    }
  }
})
