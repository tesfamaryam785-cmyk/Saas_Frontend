<script setup>
const props = defineProps({
  mode: {
    type: String,
    default: 'marketing'
  },
  subdomain: {
    type: String,
    default: ''
  }
})

const route = useRoute()
const auth = useAuthStore()
const cart = useCartStore()
const router = useRouter()

const loggedIn = computed(() => !!auth.user)

const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 32
}

const lastStoreSlug = ref('')
const headerSearch = ref('')

onMounted(() => {
  try {
    lastStoreSlug.value = localStorage.getItem('cbe_last_store') || ''
  } catch {
    lastStoreSlug.value = ''
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  if (loggedIn.value) {
    const api = useApi()
    cart.fetchCart(api).catch(() => {})
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('scroll', onScroll)
  }
})

const _navSkipQ = Symbol('nav-q')

/** Sync header search on store catalog when URL uses ?q= (product search API) */
watch(
  () => {
    if (props.mode !== 'store' || !props.subdomain) return _navSkipQ
    const parts = route.path.split('/').filter(Boolean)
    if (parts.length !== 2 || parts[0] !== 'store' || parts[1] !== props.subdomain) return _navSkipQ
    const q = route.query.q
    return typeof q === 'string' ? q : ''
  },
  (q) => {
    if (q === _navSkipQ) return
    headerSearch.value = q
  },
  { immediate: true }
)

const isHome = computed(() => route.path === '/')
const transparent = computed(() => props.mode === 'marketing' && isHome.value && !scrolled.value)

const navClass = computed(() => ({
  'cbe-nav': true,
  'cbe-nav--transparent': transparent.value,
  'cbe-nav--solid': !transparent.value
}))

const cartHref = computed(() => {
  if (props.mode === 'store' && props.subdomain) {
    return `/store/${props.subdomain}/cart`
  }
  if (lastStoreSlug.value) {
    return `/store/${encodeURIComponent(lastStoreSlug.value)}/cart`
  }
  return '/#shop'
})

const homeHref = computed(() =>
  props.mode === 'store' && props.subdomain ? `/store/${props.subdomain}` : '/'
)

const searchTargetSlug = computed(() => {
  if (props.mode === 'store' && props.subdomain) return props.subdomain
  if (lastStoreSlug.value) return lastStoreSlug.value
  return ''
})

const searchPlaceholder = computed(() => 'Search products…')

async function submitHeaderSearch() {
  const q = headerSearch.value.trim()
  const slug = searchTargetSlug.value
  if (slug) {
    await router.push({
      path: `/store/${encodeURIComponent(slug)}`,
      query: q ? { q } : {}
    })
    return
  }
  await navigateTo('/#shop')
}

async function logout() {
  auth.logout()
  cart.setCart(null)
  await router.push('/')
}
</script>

<template>
  <header :class="navClass">
    <div class="cbe-nav__shell container">
      <div class="cbe-nav__row">
        <div class="cbe-nav__start">
          <NuxtLink :to="homeHref" class="cbe-nav__brand">
            <img
              src="/cbe-logo.png"
              alt="CBE Store"
              class="cbe-nav__logo"
              width="200"
              height="42"
              loading="eager"
            />
          </NuxtLink>

          <nav v-if="(mode === 'store' && subdomain) || loggedIn" class="cbe-nav__desk" aria-label="Main">
            <template v-if="mode === 'store' && subdomain">
              <NuxtLink :to="`/store/${subdomain}`" class="cbe-nav__desk-link">Catalog</NuxtLink>
              <NuxtLink :to="`/store/${subdomain}/checkout`" class="cbe-nav__desk-link">Checkout</NuxtLink>
              <NuxtLink to="/" class="cbe-nav__desk-link">Home</NuxtLink>
            </template>
            <NuxtLink v-if="loggedIn" to="/account" class="cbe-nav__desk-link">Account</NuxtLink>
            <NuxtLink v-if="loggedIn" to="/orders" class="cbe-nav__desk-link">Orders</NuxtLink>
          </nav>
        </div>

        <form class="cbe-nav__search" role="search" @submit.prevent="submitHeaderSearch">
          <label class="cbe-nav__search-label" for="cbe-nav-search-input">Search</label>
          <input
            id="cbe-nav-search-input"
            v-model="headerSearch"
            type="search"
            class="cbe-nav__search-input"
            :placeholder="searchPlaceholder"
            autocomplete="off"
            enterkeyhint="search"
          />
          <button type="submit" class="cbe-nav__search-submit" aria-label="Search">
            <svg class="cbe-nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4.5-4.5" />
            </svg>
          </button>
        </form>

        <div class="cbe-nav__actions">
          <ClientOnly>
            <ThemeToggle :on-dark-background="transparent" />
            <template #fallback>
              <span class="cbe-nav__theme-fallback" aria-hidden="true" />
            </template>
          </ClientOnly>
          <NuxtLink :to="cartHref" class="cbe-nav__icon-link cbe-nav__cart-link" aria-label="Cart">
            <svg class="cbe-nav__icon cbe-nav__icon--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M6 7h15l-1.5 9h-12L6 7Z" />
              <path d="M6 7 5 3H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span v-if="cart.itemCount" class="cbe-nav__cart-dot">{{ cart.itemCount > 99 ? '99+' : cart.itemCount }}</span>
          </NuxtLink>

          <div class="cbe-nav__auth">
            <template v-if="!loggedIn">
              <NuxtLink to="/login" class="cbe-nav__text-link">Log in</NuxtLink>
              <NuxtLink to="/register" class="cbe-nav__signup">Sign up</NuxtLink>
            </template>
            <button v-else type="button" class="cbe-nav__logout" @click="logout">Log out</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.cbe-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition:
    background 0.35s ease,
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.cbe-nav--transparent {
  background: transparent;
  border-bottom: 1px solid transparent;
}

.cbe-nav--solid {
  background: rgba(255, 255, 255, 0.98);
  border-bottom: 1px solid rgba(226, 232, 240, 0.95);
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06);
  backdrop-filter: blur(14px);
}

.cbe-nav__shell {
  padding: 0.6rem 0 0.75rem;
}

@media (min-width: 900px) {
  .cbe-nav__shell {
    padding: 0.65rem 0 0.85rem;
  }
}

/*
 * Mobile: row 1 = logo + links (start) | cart + auth (actions)
 *         row 2 = full-width search
 * Desktop: start (flex) | search (fixed max) | actions (flex) — visually balanced
 */
.cbe-nav__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 0.65rem;
  row-gap: 0.6rem;
}

.cbe-nav__start {
  order: 1;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 0.35rem 0.65rem;
  flex: 1 1 auto;
  min-width: 0;
}

.cbe-nav__brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex: 0 0 auto;
  min-width: 0;
}

.cbe-nav__logo {
  display: block;
  height: 32px;
  width: auto;
  max-width: min(168px, 46vw);
  object-fit: contain;
  object-position: left center;
}

@media (min-width: 480px) {
  .cbe-nav__logo {
    height: 36px;
    max-width: min(200px, 42vw);
  }
}

@media (min-width: 900px) {
  .cbe-nav__logo {
    height: 40px;
    max-width: min(220px, 24vw);
  }
}

.cbe-nav--transparent .cbe-nav__logo {
  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.4));
}

.cbe-nav__desk {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 0.25rem 0.65rem;
  flex: 0 1 auto;
  min-width: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.cbe-nav__desk::-webkit-scrollbar {
  display: none;
}

@media (min-width: 900px) {
  .cbe-nav__desk {
    gap: 0.25rem 1.15rem;
    overflow-x: visible;
  }
}

.cbe-nav__desk-link {
  flex: 0 0 auto;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: var(--letter-spacing);
  text-decoration: none;
  color: var(--cbe-text);
  padding: 0.35rem 0;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
  white-space: nowrap;
}

@media (min-width: 900px) {
  .cbe-nav__desk-link {
    font-size: 0.875rem;
  }
}

.cbe-nav--solid .cbe-nav__desk-link:hover {
  color: var(--cbe-purple-mid);
  border-bottom-color: rgba(123, 31, 162, 0.35);
}

.cbe-nav--transparent .cbe-nav__desk-link {
  color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.35);
}

.cbe-nav--transparent .cbe-nav__desk-link:hover {
  opacity: 0.92;
}

.cbe-nav__search {
  order: 3;
  flex: 1 1 100%;
  display: flex;
  align-items: center;
  gap: 0;
  min-width: 0;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.95);
  background: #f4f4f5;
  transition: border-color 0.2s, box-shadow 0.2s;
}

@media (min-width: 900px) {
  .cbe-nav__row {
    flex-wrap: nowrap;
    column-gap: 1rem;
    row-gap: 0;
  }

  .cbe-nav__start {
    flex: 1 1 0;
    min-width: 0;
  }

  .cbe-nav__search {
    order: 2;
    flex: 0 1 clamp(200px, 26vw, 300px);
    max-width: 300px;
    min-width: 160px;
  }
}

.cbe-nav--transparent .cbe-nav__search {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow: 0 1px 12px rgba(0, 0, 0, 0.12);
}

.cbe-nav--solid .cbe-nav__search:focus-within {
  border-color: rgba(123, 31, 162, 0.45);
  box-shadow: 0 0 0 3px rgba(123, 31, 162, 0.12);
  background: #fff;
}

.cbe-nav--transparent .cbe-nav__search:focus-within {
  background: rgba(255, 255, 255, 0.24);
  border-color: rgba(255, 255, 255, 0.55);
}

.cbe-nav__search-label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.cbe-nav__search-input {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0.55rem 0.2rem 0.55rem 0.95rem;
  font: inherit;
  font-size: 0.875rem;
  letter-spacing: var(--letter-spacing);
  color: var(--cbe-text);
  outline: none;
}

@media (min-width: 900px) {
  .cbe-nav__search-input {
    padding: 0.62rem 0.25rem 0.62rem 1.05rem;
    font-size: 0.9rem;
  }
}

.cbe-nav--transparent .cbe-nav__search-input {
  color: #fff;
}

.cbe-nav--transparent .cbe-nav__search-input::placeholder {
  color: rgba(255, 255, 255, 0.72);
}

.cbe-nav__search-input::placeholder {
  color: var(--cbe-muted);
}

.cbe-nav__search-submit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
  border: none;
  background: transparent;
  color: var(--cbe-muted);
  cursor: pointer;
  border-radius: 0;
  transition: color 0.2s, background 0.2s;
}

@media (min-width: 900px) {
  .cbe-nav__search-submit {
    width: 2.65rem;
    height: 2.65rem;
  }
}

.cbe-nav--transparent .cbe-nav__search-submit {
  color: rgba(255, 255, 255, 0.9);
}

.cbe-nav__search-submit:hover {
  color: var(--cbe-purple-mid);
  background: rgba(123, 31, 162, 0.06);
}

.cbe-nav--transparent .cbe-nav__search-submit:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
}

.cbe-nav__theme-fallback {
  display: inline-block;
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
}

@media (min-width: 900px) {
  .cbe-nav__theme-fallback {
    width: 2.65rem;
    height: 2.65rem;
  }
}

.cbe-nav__actions {
  order: 2;
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.12rem 0.4rem;
  flex: 0 0 auto;
}

@media (min-width: 900px) {
  .cbe-nav__actions {
    order: 3;
    flex: 1 1 0;
    min-width: 0;
    margin-left: 0;
    gap: 0.25rem 0.65rem;
  }
}

.cbe-nav__icon {
  width: 1.25rem;
  height: 1.25rem;
}

.cbe-nav__icon--lg {
  width: 1.45rem;
  height: 1.45rem;
}

.cbe-nav__icon-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
  color: var(--cbe-text);
  text-decoration: none;
  transition: background 0.2s;
}

.cbe-nav--transparent .cbe-nav__icon-link {
  color: #fff;
}

.cbe-nav__icon-link:hover {
  background: rgba(123, 31, 162, 0.08);
}

.cbe-nav--transparent .cbe-nav__icon-link:hover {
  background: rgba(255, 255, 255, 0.15);
}

.cbe-nav__cart-dot {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 1.1rem;
  height: 1.1rem;
  padding: 0 0.3rem;
  border-radius: 999px;
  background: var(--cbe-purple-mid);
  color: #fff;
  font-size: 0.62rem;
  font-weight: 600;
  line-height: 1.1rem;
  text-align: center;
}

.cbe-nav--transparent .cbe-nav__cart-dot {
  background: #fff;
  color: var(--cbe-purple-deep);
}

.cbe-nav__auth {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: 0.25rem;
  padding-left: 0.5rem;
  border-left: 1px solid rgba(148, 163, 184, 0.45);
}

.cbe-nav--transparent .cbe-nav__auth {
  border-left-color: rgba(255, 255, 255, 0.35);
}

.cbe-nav__text-link {
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.4rem 0.65rem;
  text-decoration: none;
  color: var(--cbe-text);
  border-radius: 8px;
  transition: background 0.2s, color 0.2s;
}

.cbe-nav--transparent .cbe-nav__text-link {
  color: #fff;
}

.cbe-nav__text-link:hover {
  background: rgba(123, 31, 162, 0.08);
  color: var(--cbe-purple-mid);
}

.cbe-nav--transparent .cbe-nav__text-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.cbe-nav__signup {
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  background: var(--cbe-purple-mid);
  color: #fff !important;
  box-shadow: 0 2px 10px rgba(90, 15, 107, 0.25);
  transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
}

.cbe-nav__signup:hover {
  background: var(--cbe-purple-deep);
  box-shadow: 0 4px 14px rgba(90, 15, 107, 0.35);
  transform: translateY(-1px);
}

.cbe-nav--transparent .cbe-nav__signup {
  background: #fff;
  color: var(--cbe-purple-deep) !important;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.cbe-nav--transparent .cbe-nav__signup:hover {
  background: rgba(255, 255, 255, 0.95);
  color: var(--cbe-purple-deep) !important;
}

.cbe-nav__logout {
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: var(--letter-spacing);
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.55);
  background: transparent;
  color: var(--cbe-muted);
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.cbe-nav--transparent .cbe-nav__logout {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.45);
}

.cbe-nav__logout:hover {
  background: var(--cbe-bg);
  color: var(--cbe-text);
  border-color: var(--cbe-border);
}

.cbe-nav--transparent .cbe-nav__logout:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

@media (max-width: 379px) {
  .cbe-nav__text-link {
    padding: 0.3rem 0.4rem;
    font-size: 0.78rem;
  }

  .cbe-nav__signup {
    padding: 0.35rem 0.65rem;
    font-size: 0.78rem;
  }

  .cbe-nav__logout {
    padding: 0.3rem 0.55rem;
    font-size: 0.75rem;
  }
}
</style>
