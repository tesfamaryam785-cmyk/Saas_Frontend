<script setup>
const props = defineProps({
  productId: { type: [Number, String], required: true }
})

const api = useApi()
const reviews = ref([])
const pagination = ref({})
const summary = ref({})
const loading = ref(true)
const error = ref('')
const page = ref(0)
const sortBy = ref('RECENT')
const ratingFilter = ref('')

async function load(nextPage = 0) {
  loading.value = true
  error.value = ''
  try {
    const params = {
      page: nextPage,
      size: 10,
      sortBy: sortBy.value
    }
    if (ratingFilter.value !== '' && ratingFilter.value != null) {
      params.rating = Number(ratingFilter.value)
    }
    const { data } = await api.get(`/api/products/${props.productId}/reviews`, {
      params
    })
    reviews.value = data?.content || []
    pagination.value = data?.pagination || {}
    summary.value = data?.summary || {}
    page.value = nextPage
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load reviews'
    reviews.value = []
  } finally {
    loading.value = false
  }
}

watch(
  () => props.productId,
  () => load(0),
  { immediate: true }
)

watch([sortBy, ratingFilter], () => load(0))

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(iso))
  } catch {
    return iso
  }
}
</script>

<template>
  <section>
    <Card>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; margin-bottom: 1rem">
        <h2 class="cbe-section-title" style="margin: 0">Reviews</h2>
        <select v-model="sortBy" class="input" style="width: auto; padding: 0.4rem 0.65rem">
          <option value="RECENT">Recent</option>
          <option value="HIGHEST_RATED">Highest rated</option>
        </select>
        <select v-model="ratingFilter" class="input" style="width: auto; padding: 0.4rem 0.65rem">
          <option value="">All ratings</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
          <option value="2">2 stars</option>
          <option value="1">1 star</option>
        </select>
      </div>

      <div v-if="summary && typeof summary === 'object' && Object.keys(summary).length" class="muted" style="margin-bottom: 1rem; font-size: 0.95rem">
        <span v-for="(v, k) in summary" :key="k" style="margin-right: 0.75rem">{{ k }}: {{ v }}</span>
      </div>

      <p v-if="loading" class="muted">Loading reviews…</p>
      <p v-else-if="error" class="error">{{ error }}</p>
      <ul v-else-if="reviews.length" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem">
        <li v-for="r in reviews" :key="r.id">
          <Card>
            <div style="display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap">
              <div style="font-weight: 500; color: var(--cbe-purple-deep)">{{ r.title || 'Review' }}</div>
              <div class="muted" style="font-size: 0.85rem">{{ formatDate(r.createdAt) }}</div>
            </div>
            <div style="margin: 0.35rem 0; color: var(--cbe-gold); font-weight: 500">Rating: {{ r.rating }}/5</div>
            <div v-if="r.authorName" class="muted" style="font-size: 0.9rem">{{ r.authorName }}</div>
            <p v-if="r.summary" style="margin: 0.5rem 0 0; color: var(--cbe-text)">{{ r.summary }}</p>
            <p v-if="r.comment" class="muted" style="margin: 0.5rem 0 0">{{ r.comment }}</p>
          </Card>
        </li>
      </ul>
      <p v-else class="muted">No reviews yet.</p>

      <div v-if="pagination && pagination.totalPages > 1" style="margin-top: 1rem; display: flex; gap: 0.5rem">
        <button type="button" class="cbe-link-btn" :disabled="page <= 0" @click="load(page - 1)">Previous</button>
        <button
          type="button"
          class="cbe-link-btn"
          :disabled="page >= (pagination.totalPages ?? 1) - 1"
          @click="load(page + 1)"
        >
          Next
        </button>
      </div>
    </Card>
  </section>
</template>
