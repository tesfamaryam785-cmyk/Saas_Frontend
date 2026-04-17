<script setup>
const props = defineProps({
  product: { type: Object, required: true },
  storeSubdomain: { type: String, required: true }
})

const auth = useAuthStore()
const api = useApi()
const cart = useCartStore()

const productUrl = computed(() => `/store/${props.storeSubdomain}/products/${props.product.id}`)

function firstImage(product) {
  const imgs = product?.images
  if (!Array.isArray(imgs) || !imgs.length) return null
  const x = imgs[0]
  if (typeof x === 'string') return x
  return x?.url || x?.src || null
}

function priceLabel(product) {
  const min = product?.minVariantPrice
  const max = product?.maxVariantPrice
  if (min == null && max == null) return ''
  if (min === max) return formatMoney(min)
  return `${formatMoney(min)} – ${formatMoney(max)}`
}

function formatMoney(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

const adding = ref(false)

async function addToCart(e) {
  e?.preventDefault?.()
  e?.stopPropagation?.()
  const variants = props.product?.variants
  const v = Array.isArray(variants) && variants.length ? variants[0] : null
  const vid = v?.id ?? v?.variantId
  if (vid == null) return
  if (!auth.user) {
    await navigateTo({ path: '/login', query: { redirect: productUrl.value } })
    return
  }
  adding.value = true
  try {
    await api.post('/api/cart/items', {
      variantId: Number(vid),
      quantity: 1
    })
    await cart.fetchCart(api)
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <article class="product-card">
    <NuxtLink :to="productUrl" class="product-card__media-link" tabindex="-1">
      <div class="product-card__media">
        <img
          v-if="firstImage(product)"
          :src="firstImage(product)"
          :alt="product.name"
          class="product-card__img"
        />
        <span v-else class="product-card__placeholder">No image</span>
      </div>
    </NuxtLink>
    <div class="product-card__body">
      <NuxtLink :to="productUrl" class="product-card__name">{{ product.name }}</NuxtLink>
      <p class="product-card__cat">{{ product.category?.name || 'Uncategorized' }}</p>
      <p class="product-card__price">{{ priceLabel(product) }}</p>
      <ButtonGold block :disabled="adding || !product.variants?.length" @click="addToCart">
        {{ adding ? 'Adding…' : 'Add to Cart' }}
      </ButtonGold>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  background: var(--cbe-card);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  border: 1px solid var(--cbe-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.product-card__media-link {
  text-decoration: none;
  color: inherit;
}

.product-card__media {
  aspect-ratio: 4/3;
  background: linear-gradient(145deg, #f8fafc, #f1f5f9);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card__placeholder {
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--cbe-muted);
}

.product-card__body {
  padding: 1rem 1.1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
}

.product-card__name {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1rem;
  line-height: 1.35;
  color: var(--cbe-text);
  text-decoration: none;
  letter-spacing: var(--letter-spacing);
}

.product-card__name:hover {
  color: var(--cbe-purple-mid);
}

.product-card__cat {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 400;
  color: var(--cbe-muted);
  letter-spacing: var(--letter-spacing);
}

.product-card__price {
  margin: 0 0 0.35rem;
  font-weight: 500;
  font-size: 1.05rem;
  color: var(--cbe-purple-deep);
  letter-spacing: var(--letter-spacing);
}
</style>
