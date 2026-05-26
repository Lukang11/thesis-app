<script setup>
import ProductItem from './ProductItem.vue'

defineProps({ products: Array })
const emit = defineEmits(['delete', 'toggle-status'])
</script>

<template>
  <div v-if="products.length === 0" class="empty-list">
    Brak produktów spełniających kryteria wyszukiwania
  </div>
  <div v-else class="product-list">
    <div class="list-header">
      <span>ID</span>
      <span>Nazwa</span>
      <span>Kategoria</span>
      <span>Cena</span>
      <span>Ilość</span>
      <span>Status</span>
      <span>Akcje</span>
    </div>
    <ProductItem
      v-for="product in products"
      :key="product.id"
      :product="product"
      @delete="emit('delete', $event)"
      @toggle-status="emit('toggle-status', $event)"
    />
    <div class="list-footer">Wyświetlono {{ products.length }} produktów</div>
  </div>
</template>
