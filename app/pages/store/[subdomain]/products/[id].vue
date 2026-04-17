<script setup>
import { findProductBySearch } from '~/utils/productLookup.js'

definePageMeta({
  layout: 'store'
})

const route = useRoute()
const api = useApi()
const auth = useAuthStore()
const cart = useCartStore()
const tenant = useTenantStore()

const subdomain = computed(() => String(route.params.subdomain || ''))
const productId = computed(() => Number(route.params.id))

const loading = ref(true)
const error = ref('')
const product = ref(null)
const selectedVariantId = ref(null)

const images = computed(() => {
  const imgs = product.value?.images
  return Array.isArray(imgs) ? imgs : []
})

function imageUrl(entry) {
  if (typeof entry === 'string') return entry
  return entry?.url || entry?.src || ''
}

async function load() {
  if (!tenant.current) return
  loading.value = true
  error.value = ''
  try {
    const p = await findProductBySearch(api, tenant.current.storeId, productId.value)
    product.value = p
    const variants = p?.variants
    if (Array.isArray(variants) && variants.length) {
      selectedVariantId.value = variants[0].id ?? variants[0].variantId ?? null
    }
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load product'
    product.value = null
  } finally {
    loading.value = false
  }
}

watch(
  () => [tenant.current?.storeId, productId.value],
  () => load(),
  { immediate: true }
)

const quantity = ref(1)

const DIRECT_ORDER_KEY = 'saas_direct_order'

async function addToCart() {
  if (!selectedVariantId.value) return
  if (!auth.user) {
    await navigateTo({ path: '/login', query: { redirect: route.fullPath } })
    return
  }
  await api.post('/api/cart/items', {
    variantId: Number(selectedVariantId.value),
    quantity: Number(quantity.value) || 1
  })
  await cart.fetchCart(api)
}

async function buyNow() {
  if (!selectedVariantId.value) return
  if (!auth.user) {
    await navigateTo({ path: '/login', query: { redirect: route.fullPath } })
    return
  }
  if (import.meta.client) {
    sessionStorage.setItem(
      DIRECT_ORDER_KEY,
      JSON.stringify({
        variantId: Number(selectedVariantId.value),
        quantity: Number(quantity.value) || 1
      })
    )
  }
  await navigateTo(`/store/${subdomain.value}/checkout?source=direct`)
}

function formatMoney(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

const selectedVariant = computed(() => {
  const v = product.value?.variants
  if (!Array.isArray(v)) return null
  return v.find((x) => Number(x.id) === Number(selectedVariantId.value)) || null
})

const displayPrice = computed(() => {
  if (selectedVariant.value?.price != null) return formatMoney(selectedVariant.value.price)
  const min = product.value?.minVariantPrice
  const max = product.value?.maxVariantPrice
  if (min == null && max == null) return '—'
  if (min === max) return formatMoney(min)
  return `${formatMoney(min)} – ${formatMoney(max)}`
})

useHead(() => ({
  title: product.value?.name || 'Product'
}))
</script>

<template>
  <div>
    <p style="margin: 0 0 1.25rem">
      <NuxtLink :to="`/store/${subdomain}`" class="muted">← Back to catalog</NuxtLink>
    </p>

    <p v-if="loading" class="muted">Loading…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <template v-else-if="product">
      <div class="cbe-two-col" style="margin-bottom: 2rem">
        <Card :padded="false">
          <div
            style="
              border-radius: var(--radius-lg);
              overflow: hidden;
              aspect-ratio: 1;
              background: linear-gradient(145deg, #f8fafc, #f1f5f9);
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <img
              v-if="images.length && imageUrl(images[0])"
              :src="imageUrl(images[0])"
              :alt="product.name"
              style="width: 100%; height: 100%; object-fit: cover"
            />
            <span v-else class="muted">No image</span>
          </div>
        </Card>
        <div>
          <h1 class="cbe-page-title" style="margin-bottom: 0.35rem">{{ product.name }}</h1>
          <p v-if="product.category?.name" class="muted" style="margin: 0 0 1rem">{{ product.category.name }}</p>

          <p class="cbe-price-lg" style="margin: 0 0 0.5rem">{{ displayPrice }}</p>
          <p class="muted" style="font-size: 0.9rem; margin: 0 0 1.25rem">Stock (total): {{ product.totalStock ?? '—' }}</p>

          <div v-if="product.variants?.length" style="margin-bottom: 1rem">
            <label class="label" for="variant">Variant</label>
            <select id="variant" v-model="selectedVariantId" class="input">
              <option v-for="v in product.variants" :key="v.id" :value="v.id">
                {{ v.name || v.sku || `Variant ${v.id}` }} — {{ formatMoney(v.price) }}
              </option>
            </select>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; margin-bottom: 1rem">
            <label class="label" for="qty" style="margin: 0">Qty</label>
            <input id="qty" v-model.number="quantity" class="input" type="number" min="1" step="1" style="width: 100px" />
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem">
            <ButtonPrimary :disabled="!selectedVariantId" @click="addToCart">Add to cart</ButtonPrimary>
            <ButtonGold :disabled="!selectedVariantId" @click="buyNow">Buy now</ButtonGold>
          </div>
          <p class="muted" style="margin: 1rem 0 0; font-size: 0.8rem; max-width: 36rem">
            Buy now uses <code class="cbe-code">POST /api/orders</code> with line items. Cart checkout uses
            <code class="cbe-code">POST /api/orders/from-cart</code>.
          </p>
        </div>
      </div>

      <Card style="margin-bottom: 1.25rem">
        <h2 class="cbe-section-title">Description</h2>
        <p style="margin: 0; white-space: pre-wrap; color: var(--cbe-text); font-weight: 400">{{ product.description }}</p>
      </Card>

      <Card v-if="product.baseAttributes && typeof product.baseAttributes === 'object' && Object.keys(product.baseAttributes).length" style="margin-bottom: 1.25rem">
        <h2 class="cbe-section-title">Attributes</h2>
        <dl style="margin: 0; display: grid; gap: 0.5rem">
          <template v-for="(val, key) in product.baseAttributes" :key="key">
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap">
              <dt class="muted" style="margin: 0; min-width: 8rem; font-weight: 500">{{ key }}</dt>
              <dd style="margin: 0; color: var(--cbe-text)">{{ typeof val === 'object' ? JSON.stringify(val) : val }}</dd>
            </div>
          </template>
        </dl>
      </Card>

      <ReviewList :product-id="product.id" />
    </template>
  </div>
</template>
