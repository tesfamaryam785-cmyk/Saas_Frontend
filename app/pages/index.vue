<script setup>
import heroMark from '~/assets/cbe-mark.png'

useHead({ title: 'Home' })

const subdomain = ref('')

function goStore() {
  const s = subdomain.value.trim()
  if (!s) return
  navigateTo(`/store/${encodeURIComponent(s)}`)
}

function scrollToShop() {
  if (import.meta.client) {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="cbe-home">
    <section class="cbe-home-hero">
      <div class="cbe-home-hero__vignette" aria-hidden="true" />

      <svg
        class="cbe-home-hero__arcs"
        viewBox="0 0 1400 880"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cbeHomeGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5e6b8" />
            <stop offset="45%" stop-color="#d4af37" />
            <stop offset="100%" stop-color="#8a6910" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#cbeHomeGoldStroke)" stroke-width="1.15" opacity="0.42">
          <path d="M-120 380 C180 40 520 780 980 340 S1480 120 1560 520" />
          <path d="M-100 520 C220 160 480 820 1020 460 S1500 280 1580 640" />
          <path d="M-80 640 C260 280 540 860 1040 520 S1520 400 1600 720" />
          <ellipse cx="1020" cy="160" rx="340" ry="150" transform="rotate(-28 1020 160)" />
          <ellipse cx="1080" cy="200" rx="280" ry="118" transform="rotate(-32 1080 200)" />
          <ellipse cx="200" cy="720" rx="260" ry="100" transform="rotate(18 200 720)" />
        </g>
      </svg>

      <div class="cbe-home-hero__inner container">
        <div class="cbe-home-hero__grid">
          <div class="cbe-home-hero__copy">
            <p class="cbe-home-hero__eyebrow">CBE Store</p>
            <h1 class="cbe-home-hero__title">
              Shop, pay, and track everything in
              <span class="cbe-home-hero__title-accent">one place.</span>
            </h1>
            <p class="cbe-home-hero__subtitle">
              Browse products from multiple sellers, add your favorites to the cart, and check out safely. Manage your orders and follow deliveries
              easily from a single account.
            </p>
            <div class="cbe-home-hero__actions">
              <ButtonGold @click="scrollToShop">Explore stores</ButtonGold>
              <NuxtLink to="/register" class="cbe-home-hero__ghost">Create account</NuxtLink>
            </div>
          </div>

          <div class="cbe-home-hero__visual" aria-hidden="true">
            <div class="cbe-home-hero__ring">
              <img :src="heroMark" alt="" width="200" height="200" class="cbe-home-hero__mark" />
            </div>
            <p class="cbe-home-hero__visual-caption">Trusted · Secure · Distinctive</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cbe-home-pillars" aria-labelledby="pillars-heading">
      <div class="cbe-home-pillars__bg" aria-hidden="true" />
      <div class="container cbe-home-pillars__inner">
        <header class="cbe-home-pillars__header">
          <p class="cbe-home-pillars__eyebrow">The experience</p>
          <h2 id="pillars-heading" class="cbe-home-pillars__heading">Why shoppers choose us</h2>
          <p class="cbe-home-pillars__intro">
            Built for clarity and confidence—every interaction reflects the same premium standard.
          </p>
        </header>
        <ul class="cbe-home-pillars__grid">
          <li class="cbe-home-pillar">
            <div class="cbe-home-pillar__icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <path d="M6 16h20M16 6v20" />
                <rect x="8" y="8" width="16" height="16" rx="2" opacity="0.6" />
              </svg>
            </div>
            <h3 class="cbe-home-pillar__title">Secure checkout</h3>
            <p class="cbe-home-pillar__text">Your orders and cart are handled safely from start to finish.</p>
          </li>
          <li class="cbe-home-pillar">
            <div class="cbe-home-pillar__icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <circle cx="11" cy="13" r="4" />
                <circle cx="21" cy="11" r="3" />
                <path d="M4 26c2-5 6-8 12-8s10 3 12 8" />
              </svg>
            </div>
            <h3 class="cbe-home-pillar__title">Multi-store.</h3>
            <p class="cbe-home-pillar__text">Access all storefronts from a single gateway - search and browse by each merchant.</p>
          </li>
          <li class="cbe-home-pillar">
            <div class="cbe-home-pillar__icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <path d="M8 6h16v22H8z" />
                <path d="M11 12h10M11 17h10M11 22h6" />
              </svg>
            </div>
            <h3 class="cbe-home-pillar__title">Your orders</h3>
            <p class="cbe-home-pillar__text">
              Sign in to view your profile, order history, and delivery updates—everything in one refined place.
            </p>
          </li>
        </ul>
      </div>
    </section>

    <section id="shop" class="cbe-home-shop">
      <div class="cbe-home-shop__wash" aria-hidden="true" />
      <div class="container cbe-home-shop__layout">
        <header class="cbe-home-shop__header">
          <p class="cbe-home-shop__eyebrow">Get started</p>
          <h2 class="cbe-home-shop__title">Open a store</h2>
          <p class="cbe-home-shop__lead">
            Enter a store subdomain to browse the catalog, manage your cart, and complete checkout. Sign in for your profile and orders.
          </p>
        </header>
        <div class="cbe-home-shop__card-shell">
          <Card class="cbe-home-shop__card" :padded="true">
            <form class="cbe-home-shop__form" @submit.prevent="goStore">
              <div class="cbe-home-shop__field">
                <label class="cbe-home-shop__label" for="sub">Store subdomain</label>
                <input
                  id="sub"
                  v-model="subdomain"
                  class="input cbe-home-shop__input"
                  placeholder="e.g. mystore"
                  autocomplete="off"
                />
              </div>
              <ButtonPrimary type="submit" block>Open store</ButtonPrimary>
            </form>
          </Card>
        </div>
        <p class="cbe-home-shop__links">
          <NuxtLink to="/login">Sign in</NuxtLink>
          <span aria-hidden="true">·</span>
          <NuxtLink to="/register">Register</NuxtLink>
          <span aria-hidden="true">·</span>
          <NuxtLink to="/account">Account</NuxtLink>
          <span aria-hidden="true">·</span>
          <NuxtLink to="/orders">Orders</NuxtLink>
        </p>
      </div>
    </section>
  </div>
</template>
