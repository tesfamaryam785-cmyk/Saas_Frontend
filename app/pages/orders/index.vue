<script setup>
definePageMeta({
  middleware: ['auth']
})

useHead({ title: 'Orders' })

const ordersStore = useOrdersStore()

onMounted(() => {
  ordersStore.hydrate()
})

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
  <div class="page-container">
    <h1 class="cbe-page-title">Your orders</h1>
    <p class="muted" style="margin: 0 0 1.25rem; max-width: 640px">
      Orders you place in this browser are listed here. The provided API includes order creation endpoints; a dedicated
      “list my orders” endpoint is not in the spec, so history is stored locally after each successful checkout.
    </p>

    <ul v-if="ordersStore.sortedHistory.length" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem">
      <li v-for="o in ordersStore.sortedHistory" :key="o.id">
        <Card>
          <div style="display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap">
            <div>
              <div style="font-weight: 500; color: var(--cbe-purple-deep)">{{ o.orderNumber || `Order #${o.id}` }}</div>
              <div class="muted" style="font-size: 0.9rem">{{ formatDate(o.createdAt) }}</div>
            </div>
            <div style="text-align: right">
              <div style="font-weight: 500">{{ formatMoney(o.totalAmount ?? o.subtotal) }}</div>
              <div class="muted" style="font-size: 0.9rem">{{ o.status }}</div>
            </div>
          </div>
          <div style="margin-top: 0.75rem">
            <NuxtLink :to="`/orders/${o.id}`" style="font-weight: 500">View details →</NuxtLink>
          </div>
        </Card>
      </li>
    </ul>
    <p v-else class="muted">No orders yet. Complete a checkout from a store to see orders here.</p>
  </div>
</template>
