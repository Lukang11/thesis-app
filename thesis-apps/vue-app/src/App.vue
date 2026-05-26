<script setup>
import { ref, computed } from 'vue'
import { generateProducts } from './data/generateData'
import Header from './components/Header.vue'
import FilterBar from './components/FilterBar.vue'
import ProductList from './components/ProductList.vue'
import AddProductForm from './components/AddProductForm.vue'

const products = ref(generateProducts(1000))
const filterText = ref('')
const filterCategory = ref('')
const sortBy = ref('name')
const sortDir = ref('asc')
const showForm = ref(false)

const filteredProducts = computed(() => {
  let result = products.value.filter((p) => {
    const matchText = p.name.toLowerCase().includes(filterText.value.toLowerCase())
    const matchCategory = !filterCategory.value || p.category === filterCategory.value
    return matchText && matchCategory
  })

  result = [...result].sort((a, b) => {
    let aVal = a[sortBy.value]
    let bVal = b[sortBy.value]
    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase()
      bVal = bVal.toLowerCase()
    }
    if (aVal < bVal) return sortDir.value === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDir.value === 'asc' ? 1 : -1
    return 0
  })

  return result
})

const stats = computed(() => ({
  total: products.value.length,
  active: products.value.filter((p) => p.status === 'active').length,
  totalValue: products.value.reduce((sum, p) => sum + p.price * p.quantity, 0),
}))

function handleAdd(product) {
  products.value = [...products.value, { ...product, id: Date.now() }]
  showForm.value = false
}

function handleDelete(id) {
  products.value = products.value.filter((p) => p.id !== id)
}

function handleToggleStatus(id) {
  products.value = products.value.map((p) =>
    p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
  )
}
</script>

<template>
  <div class="app">
    <Header :stats="stats" @add-click="showForm = true" />
    <FilterBar
      :filter-text="filterText"
      :filter-category="filterCategory"
      :sort-by="sortBy"
      :sort-dir="sortDir"
      @update:filter-text="filterText = $event"
      @update:filter-category="filterCategory = $event"
      @update:sort-by="sortBy = $event"
      @update:sort-dir="sortDir = $event"
    />
    <ProductList
      :products="filteredProducts"
      @delete="handleDelete"
      @toggle-status="handleToggleStatus"
    />
    <AddProductForm v-if="showForm" @add="handleAdd" @close="showForm = false" />
  </div>
</template>
