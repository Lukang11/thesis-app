<script setup>
defineProps({ product: Object })
const emit = defineEmits(['delete', 'toggle-status'])
</script>

<template>
  <div :class="['product-item', product.status]">
    <span>{{ product.id }}</span>
    <span>{{ product.name }}</span>
    <span>{{ product.category }}</span>
    <span>{{ product.price.toFixed(2) }} zł</span>
    <span>{{ product.quantity }}</span>
    <span>
      <span :class="['status-badge', product.status]">
        {{ product.status === 'active' ? 'Aktywny' : 'Nieaktywny' }}
      </span>
    </span>
    <span class="actions">
      <button class="btn-toggle" @click="emit('toggle-status', product.id)">
        {{ product.status === 'active' ? 'Dezaktywuj' : 'Aktywuj' }}
      </button>
      <button class="btn-delete" @click="emit('delete', product.id)">Usuń</button>
    </span>
  </div>
</template>
