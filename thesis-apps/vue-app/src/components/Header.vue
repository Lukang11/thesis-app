<script setup>
defineProps({ stats: Object })
const emit = defineEmits(['add-click'])
</script>

<template>
  <header class="header">
    <h1>Product Manager — Vue</h1>
    <div class="stats">
      <div class="stat">
        <span class="stat-label">Łącznie</span>
        <span class="stat-value">{{ stats.total }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">Aktywne</span>
        <span class="stat-value">{{ stats.active }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">Wartość</span>
        <span class="stat-value">{{ stats.totalValue.toFixed(0) }} zł</span>
      </div>
    </div>
    <button class="btn-add" @click="emit('add-click')">+ Dodaj produkt</button>
  </header>
</template>
