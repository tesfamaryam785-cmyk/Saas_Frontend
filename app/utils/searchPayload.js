/**
 * Builds the exact POST /api/products/search body with defaults from the API spec.
 */
export function buildSearchPayload(overrides = {}) {
  return {
    searchTerm: '',
    categoryId: 0,
    storeId: 0,
    minPrice: 0,
    maxPrice: 0,
    attributeFilters: {},
    facetFields: [],
    baseAttributeFacetFields: [],
    page: 0,
    size: 20,
    sortBy: 'RECENT',
    sortDirection: 'ASC',
    ...overrides
  }
}
