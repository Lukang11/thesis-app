<script>
  import { generateProducts } from './data/generateData.js'
  import Header from './components/Header.svelte'
  import FilterBar from './components/FilterBar.svelte'
  import ProductList from './components/ProductList.svelte'
  import AddProductForm from './components/AddProductForm.svelte'

  let products = generateProducts(1000)
  let filterText = ''
  let filterCategory = ''
  let sortBy = 'name'
  let sortDir = 'asc'
  let showForm = false

  $: filteredProducts = (() => {
    let result = products.filter((p) => {
      const matchText = p.name.toLowerCase().includes(filterText.toLowerCase())
      const matchCategory = !filterCategory || p.category === filterCategory
      return matchText && matchCategory
    })

    result = [...result].sort((a, b) => {
      let aVal = a[sortBy]
      let bVal = b[sortBy]
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })

    return result
  })()

  $: stats = {
    total: products.length,
    active: products.filter((p) => p.status === 'active').length,
    totalValue: products.reduce((sum, p) => sum + p.price * p.quantity, 0),
  }

  function handleAdd(event) {
    products = [...products, { ...event.detail, id: Date.now() }]
    showForm = false
  }

  function handleDelete(event) {
    products = products.filter((p) => p.id !== event.detail)
  }

  function handleToggleStatus(event) {
    products = products.map((p) =>
      p.id === event.detail ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    )
  }
</script>

<div class="app">
  <Header {stats} on:addClick={() => (showForm = true)} />
  <FilterBar
    {filterText}
    {filterCategory}
    {sortBy}
    {sortDir}
    on:updateFilterText={(e) => (filterText = e.detail)}
    on:updateFilterCategory={(e) => (filterCategory = e.detail)}
    on:updateSortBy={(e) => (sortBy = e.detail)}
    on:updateSortDir={(e) => (sortDir = e.detail)}
  />
  <ProductList
    products={filteredProducts}
    on:delete={handleDelete}
    on:toggleStatus={handleToggleStatus}
  />
  {#if showForm}
    <AddProductForm on:add={handleAdd} on:close={() => (showForm = false)} />
  {/if}
</div>
