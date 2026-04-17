<script setup>
definePageMeta({
  layout: 'store',
  middleware: ['auth']
})

const DIRECT_ORDER_KEY = 'saas_direct_order'

const route = useRoute()
const api = useApi()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const tenant = useTenantStore()

const subdomain = computed(() => String(route.params.subdomain || ''))

const form = reactive({
  shippingFullName: '',
  shippingPhone: '',
  shippingAddress: '',
  shippingFee: 0,
  taxAmount: 0,
  discountAmount: 0,
  notes: ''
})

const auth = useAuthStore()
const error = ref('')
const pending = ref(false)

const isDirect = computed(() => route.query.source === 'direct')

const directItems = ref(null)

onMounted(async () => {
  if (import.meta.client && isDirect.value) {
    try {
      const raw = sessionStorage.getItem(DIRECT_ORDER_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed?.variantId != null) {
          directItems.value = [
            {
              variantId: Number(parsed.variantId),
              quantity: Number(parsed.quantity) || 1
            }
          ]
        }
      }
    } catch {
      directItems.value = null
    }
    if (!directItems.value?.length) {
      error.value = 'Missing direct order data. Use Buy now from a product page, or use cart checkout instead.'
    }
  }

  await cartStore.fetchCart(api).catch(() => {})
  const u = auth.user
  if (u) {
    form.shippingFullName = u.fullName || [u.firstName, u.lastName].filter(Boolean).join(' ')
    form.shippingPhone = u.phoneNumber || ''
    form.shippingAddress = u.address || ''
  }
})

async function submit() {
  error.value = ''
  pending.value = true
  try {
    const base = {
      shippingFullName: form.shippingFullName,
      shippingPhone: form.shippingPhone,
      shippingAddress: form.shippingAddress,
      shippingFee: Number(form.shippingFee) || 0,
      taxAmount: Number(form.taxAmount) || 0,
      discountAmount: Number(form.discountAmount) || 0,
      notes: form.notes || ''
    }

    let data

    if (isDirect.value && directItems.value?.length) {
      const res = await api.post('/api/orders', {
        ...base,
        items: directItems.value
      })
      data = res.data
      if (import.meta.client) sessionStorage.removeItem(DIRECT_ORDER_KEY)
    } else {
      const res = await api.post('/api/orders/from-cart', base)
      data = res.data
    }

    const order = data?.data ?? data
    if (order?.id) ordersStore.rememberOrder(order)
    await cartStore.fetchCart(api).catch(() => {})
    await navigateTo(order?.id ? `/orders/${order.id}` : '/orders')
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Checkout failed'
  } finally {
    pending.value = false
  }
}

useHead({ title: 'Checkout' })
</script>

<template>
  <div style="max-width: 640px">
    <h1 class="cbe-page-title">Checkout</h1>
    <p v-if="tenant.current" class="muted" style="margin: 0 0 1.25rem">Ordering from {{ tenant.current.storeName }}</p>

    <Card v-if="isDirect" style="margin-bottom: 1.25rem">
      <div class="muted" style="font-size: 0.95rem">
        Direct order (<code class="cbe-code">POST /api/orders</code>) with line items from <strong>Buy now</strong>.
      </div>
      <div v-if="directItems?.length" style="margin-top: 0.5rem; font-size: 0.9rem">
        Items: {{ directItems.map((i) => `#${i.variantId} × ${i.quantity}`).join(', ') }}
      </div>
    </Card>

    <Card v-else-if="cartStore.cart" style="margin-bottom: 1.25rem">
      <div style="display: flex; justify-content: space-between; gap: 1rem">
        <span class="muted">Cart subtotal</span>
        <span style="font-weight: 500; color: var(--cbe-purple-deep)">
          {{
            new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(cartStore.cart.subtotal ?? 0)
          }}
        </span>
      </div>
      <div class="muted" style="margin-top: 0.5rem; font-size: 0.85rem">
        Places order via <code class="cbe-code">POST /api/orders/from-cart</code>.
      </div>
    </Card>

    <Card>
      <h2 class="cbe-section-title" style="font-size: 1.15rem">Shipping</h2>
      <form style="display: flex; flex-direction: column; gap: 1rem; margin-top: 0.75rem" @submit.prevent="submit">
        <p v-if="error" class="error">{{ error }}</p>

        <div>
          <label class="label" for="name">Shipping full name</label>
          <input id="name" v-model="form.shippingFullName" class="input" required />
        </div>
        <div>
          <label class="label" for="phone">Shipping phone</label>
          <input id="phone" v-model="form.shippingPhone" class="input" required />
        </div>
        <div>
          <label class="label" for="addr">Shipping address</label>
          <textarea id="addr" v-model="form.shippingAddress" class="input" rows="3" required />
        </div>

        <h2 class="cbe-section-title" style="font-size: 1.15rem; margin-top: 0.5rem">Totals</h2>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem">
          <div>
            <label class="label" for="fee">Shipping fee</label>
            <input id="fee" v-model.number="form.shippingFee" class="input" type="number" min="0" step="0.01" />
          </div>
          <div>
            <label class="label" for="tax">Tax amount</label>
            <input id="tax" v-model.number="form.taxAmount" class="input" type="number" min="0" step="0.01" />
          </div>
          <div>
            <label class="label" for="disc">Discount</label>
            <input id="disc" v-model.number="form.discountAmount" class="input" type="number" min="0" step="0.01" />
          </div>
        </div>

        <div>
          <label class="label" for="notes">Notes</label>
          <textarea id="notes" v-model="form.notes" class="input" rows="2" />
        </div>

        <ButtonGold type="submit" block :disabled="pending || (isDirect && !directItems?.length)">
          {{ pending ? 'Placing order…' : 'Place order' }}
        </ButtonGold>
      </form>
    </Card>
  </div>
</template>
