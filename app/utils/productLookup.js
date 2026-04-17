import { buildSearchPayload } from './searchPayload'

/**
 * Loads a single product by id using only POST /api/products/search (no separate product-by-id API in spec).
 */
export async function findProductBySearch(api, storeId, productId, options = {}) {
  const maxPages = options.maxPages ?? 40
  const size = options.size ?? 20

  for (let page = 0; page < maxPages; page++) {
    const { data } = await api.post('/api/products/search', buildSearchPayload({
      storeId: Number(storeId),
      page,
      size
    }))

    const content = data?.content || []
    const found = content.find((p) => Number(p.id) === Number(productId))
    if (found) return found

    const pag = data?.pagination || {}
    const totalPages = pag.totalPages ?? pag.total_pages
    if (typeof totalPages === 'number' && page >= totalPages - 1) break
    if (content.length < size) break
  }
  return null
}
