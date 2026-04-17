<script setup>
definePageMeta({
  layout: 'store',
  middleware: ['auth']
})

const route = useRoute()
const api = useApi()
const cartStore = useCartStore()
const tenant = useTenantStore()

const subdomain = computed(() => String(route.params.subdomain || ''))

const loading = ref(true)
const error = ref('')
const pendingId = ref(null)

async function load() {
  loading.value = true
  error.value = ''
  try {
    await cartStore.fetchCart(api)
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load cart'
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function updateLine(item, qty) {
  pendingId.value = item.id
  try {
    await api.patch(`/api/cart/items/${item.id}`, { quantity: Number(qty) })
    await cartStore.fetchCart(api)
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Update failed'
  } finally {
    pendingId.value = null
  }
}

function formatMoney(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

useHead({ title: 'Cart' })
</script>

<template>
  <div style="max-width: 880px">
    <h1 class="cbe-page-title">Cart</h1>
    <p v-if="tenant.current" class="muted" style="margin: 0 0 1.25rem">Store: {{ tenant.current.storeName }}</p>

    <p v-if="loading" class="muted">Loading cart…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <template v-else-if="cartStore.cart?.items?.length">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <Card v-for="item in cartStore.cart.items" :key="item.id">
          <div style="display: grid; grid-template-columns: 96px 1fr auto; gap: 1.25rem; align-items: center">
            <div
              style="
                width: 96px;
                height: 96px;
                border-radius: var(--radius-md);
                border: 1px solid var(--cbe-border);
                overflow: hidden;
                background: var(--cbe-bg);
              "
            >
              <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.productName" style="width: 100%; height: 100%; object-fit: cover" />
            </div>
            <div>
              <div style="font-weight: 500; color: var(--cbe-purple-deep)">{{ item.productName }}</div>
              <div class="muted" style="font-size: 0.9rem">{{ item.variantName }} · {{ item.sku }}</div>
              <div style="margin-top: 0.35rem; font-weight: 400">{{ formatMoney(item.unitPrice) }} each</div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-end">
              <label class="label" style="margin: 0">Qty</label>
              <input
                class="input"
                type="number"
                min="1"
                step="1"
                :value="item.quantity"
                style="width: 88px"
                :disabled="pendingId === item.id"
                @change="updateLine(item, $event.target.value)"
              />
              <div style="font-weight: 500; color: var(--cbe-purple-deep)">{{ formatMoney(item.lineTotal) }}</div>
            </div>
          </div>
        </Card>
      </div>

      <Card style="margin-top: 1.5rem">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap">
          <div class="muted">Items: {{ cartStore.cart.totalItems }} · Units: {{ cartStore.cart.totalQuantity }}</div>
          <div style="font-size: 1.35rem; font-weight: 500; color: var(--cbe-purple-deep)">
            Subtotal {{ formatMoney(cartStore.cart.subtotal) }}
          </div>
        </div>
        <div style="margin-top: 1.25rem">
          <NuxtLink :to="`/store/${subdomain}/checkout`" custom v-slot="{ navigate }">
            <ButtonGold type="button" @click="navigate">Checkout</ButtonGold>
          </NuxtLink>
        </div>
      </Card>
    </template>
    <p v-else class="muted">Your cart is empty.</p>
  </div>
</template>
