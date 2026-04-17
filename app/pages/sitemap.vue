<script setup>
useHead({ title: 'Sitemap' })
const links = [
  { label: 'Home', to: '/' },
  { label: 'Open a store', to: '/#shop' },
  { label: 'Sign in', to: '/login' },
  { label: 'Create account', to: '/register' },
  { label: 'Account', to: '/account' },
  { label: 'Orders', to: '/orders' },
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms of use', to: '/terms' }
]
</script>

<template>
  <div class="page-container page-container--narrow cbe-sitemap">
    <h1 class="cbe-section-title">Sitemap</h1>
    <p class="muted cbe-sitemap__intro">Main pages in this application.</p>
    <ul class="cbe-sitemap__list">
      <li v-for="l in links" :key="l.to">
        <NuxtLink :to="l.to">{{ l.label }}</NuxtLink>
      </li>
    </ul>
    <p class="cbe-sitemap__back">
      <NuxtLink to="/">← Back to home</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.cbe-sitemap {
  padding-top: 2.5rem;
  padding-bottom: 4rem;
}

.cbe-sitemap__intro {
  margin: 0 0 1.5rem;
}

.cbe-sitemap__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.cbe-sitemap__list a {
  font-weight: 500;
}

.cbe-sitemap__back {
  margin-top: 2rem;
  font-size: 0.9rem;
}
</style>
