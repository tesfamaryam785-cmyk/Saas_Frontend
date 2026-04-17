<script setup>
definePageMeta({
  middleware: ['auth']
})

const route = useRoute()
const ordersStore = useOrdersStore()

const id = computed(() => Number(route.params.id))

onMounted(() => {
  ordersStore.hydrate()
})

const order = computed(() => ordersStore.history.find((o) => Number(o.id) === id.value))

useHead(() => ({
  title: order.value ? `Order ${order.value.orderNumber || order.value.id}` : 'Order'
}))

function formatMoney(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
  } catch {
    return iso
  }
}
</script>

<template>
  <div v-if="order" class="page-container" style="max-width: 720px">
    <h1 class="cbe-page-title">{{ order.orderNumber || `Order #${order.id}` }}</h1>
    <Card style="display: grid; gap: 0.75rem">
      <div><span class="muted">Status:</span> {{ order.status }}</div>
      <div><span class="muted">Created:</span> {{ formatDate(order.createdAt) }}</div>
      <div><span class="muted">Subtotal:</span> {{ formatMoney(order.subtotal) }}</div>
      <div><span class="muted">Shipping:</span> {{ formatMoney(order.shippingFee) }}</div>
      <div><span class="muted">Tax:</span> {{ formatMoney(order.taxAmount) }}</div>
      <div><span class="muted">Discount:</span> {{ formatMoney(order.discountAmount) }}</div>
      <div><span class="muted">Total:</span> {{ formatMoney(order.totalAmount) }}</div>
      <hr style="border: none; border-top: 1px solid var(--cbe-border); margin: 0.5rem 0" />
      <div><span class="muted">Ship to:</span> {{ order.shippingFullName }}</div>
      <div><span class="muted">Phone:</span> {{ order.shippingPhone }}</div>
      <div><span class="muted">Address:</span> {{ order.shippingAddress }}</div>
      <div v-if="order.trackingNumber"><span class="muted">Tracking:</span> {{ order.trackingNumber }}</div>
      <div v-if="order.notes"><span class="muted">Notes:</span> {{ order.notes }}</div>
    </Card>

    <h2 class="cbe-section-title" style="margin: 2rem 0 0.75rem">Items</h2>
    <ul v-if="order.items?.length" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem">
      <li v-for="(it, idx) in order.items" :key="idx">
        <Card>
          <div style="display: flex; justify-content: space-between; gap: 1rem">
            <div>
              <div style="font-weight: 500; color: var(--cbe-purple-deep)">{{ it.productName || 'Item' }}</div>
              <div class="muted" style="font-size: 0.9rem">Qty {{ it.quantity }}</div>
            </div>
            <div style="font-weight: 500">{{ formatMoney(it.lineTotal ?? it.unitPrice) }}</div>
          </div>
        </Card>
      </li>
    </ul>
    <p v-else class="muted">No line items in saved snapshot.</p>

    <p style="margin-top: 2rem">
      <NuxtLink to="/orders">← All orders</NuxtLink>
    </p>
  </div>
  <div v-else class="page-container">
    <Card>
      <p class="muted">This order was not found in local history.</p>
      <NuxtLink to="/orders">Back to orders</NuxtLink>
    </Card>
  </div>
</template>
