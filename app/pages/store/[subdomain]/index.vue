<script setup>
definePageMeta({
  layout: 'store'
})

const route = useRoute()
const api = useApi()
const tenant = useTenantStore()

const subdomain = computed(() => String(route.params.subdomain || ''))

const searchTerm = ref('')
const categoryId = ref(0)
const minPrice = ref(0)
const maxPrice = ref(0)
const page = ref(0)
const sortBy = ref('RECENT')
const sortDirection = ref('ASC')

const loading = ref(true)
const error = ref('')
const result = ref(null)

async function runSearch() {
  if (!tenant.current) return
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.post('/api/products/search', {
      searchTerm: searchTerm.value || '',
      categoryId: Number(categoryId.value) || 0,
      storeId: Number(tenant.current.storeId),
      minPrice: Number(minPrice.value) || 0,
      maxPrice: Number(maxPrice.value) || 0,
      attributeFilters: {},
      facetFields: [],
      baseAttributeFacetFields: [],
      page: page.value,
      size: 20,
      sortBy: sortBy.value,
      sortDirection: sortDirection.value
    })
    result.value = data
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Search failed'
    result.value = null
  } finally {
    loading.value = false
  }
}

watch(
  () => tenant.current?.storeId,
  () => {
    page.value = 0
    runSearch()
  }
)

watch([sortBy, sortDirection], () => {
  page.value = 0
  runSearch()
})

function syncSearchFromRouteQuery() {
  const q = route.query.q
  searchTerm.value = typeof q === 'string' ? q : ''
  page.value = 0
  if (tenant.current?.storeId) runSearch()
}

watch(() => route.query.q, () => syncSearchFromRouteQuery())

onMounted(() => {
  syncSearchFromRouteQuery()
})

function applyFilters() {
  page.value = 0
  runSearch()
}

function nextPage() {
  const total = result.value?.pagination?.totalPages
  if (typeof total === 'number' && page.value >= total - 1) return
  page.value += 1
  runSearch()
}

function prevPage() {
  if (page.value <= 0) return
  page.value -= 1
  runSearch()
}

const facets = computed(() => result.value?.facets || {})

useHead(() => ({
  title: tenant.current?.storeName || 'Store'
}))
</script>

<template>
  <div>
    <h1 class="cbe-page-title">{{ tenant.current?.storeName || 'Store' }}</h1>
    <p class="muted" style="margin: 0 0 1.25rem">
      Browse products for this tenant. Filters use the search API body exactly as specified.
    </p>

    <Card style="margin-bottom: 1.5rem">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem">
        <div>
          <label class="label" for="q">Search</label>
          <input id="q" v-model="searchTerm" class="input" @keyup.enter="applyFilters" />
        </div>
        <div>
          <label class="label" for="cat">Category ID</label>
          <input id="cat" v-model.number="categoryId" class="input" type="number" min="0" step="1" />
        </div>
        <div>
          <label class="label" for="min">Min price</label>
          <input id="min" v-model.number="minPrice" class="input" type="number" min="0" step="0.01" />
        </div>
        <div>
          <label class="label" for="max">Max price</label>
          <input id="max" v-model.number="maxPrice" class="input" type="number" min="0" step="0.01" />
        </div>
        <div>
          <label class="label" for="sb">Sort by</label>
          <select id="sb" v-model="sortBy" class="input">
            <option value="RECENT">Recent</option>
          </select>
        </div>
        <div>
          <label class="label" for="sd">Direction</label>
          <select id="sd" v-model="sortDirection" class="input">
            <option value="ASC">ASC</option>
            <option value="DESC">DESC</option>
          </select>
        </div>
      </div>
      <div style="margin-top: 1rem">
        <ButtonPrimary type="button" @click="applyFilters">Apply filters</ButtonPrimary>
      </div>
    </Card>

    <Card v-if="Object.keys(facets).length" style="margin-bottom: 1.25rem">
      <div style="font-weight: 500; margin-bottom: 0.5rem; color: var(--cbe-purple-deep)">Facets</div>
      <pre style="margin: 0; white-space: pre-wrap; font-size: 0.85rem; color: var(--cbe-muted)">{{ JSON.stringify(facets, null, 2) }}</pre>
    </Card>

    <p v-if="loading" class="muted">Loading products…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <div v-else-if="result?.content?.length" class="grid-products">
      <ProductCard v-for="p in result.content" :key="p.id" :product="p" :store-subdomain="subdomain" />
    </div>
    <p v-else class="muted">No products found.</p>

    <div v-if="result?.pagination" style="margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap">
      <button type="button" class="cbe-link-btn" :disabled="page <= 0" @click="prevPage">Previous</button>
      <span class="muted">Page {{ (result.pagination.number ?? page) + 1 }} / {{ result.pagination.totalPages ?? 1 }}</span>
      <button
        type="button"
        class="cbe-link-btn"
        :disabled="result.pagination.last === true || page >= (result.pagination.totalPages ?? 1) - 1"
        @click="nextPage"
      >
        Next
      </button>
    </div>
  </div>
</template>
