<script setup>
const categories = ['', 'Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']
const sortFields = [
  { value: 'name', label: 'Nazwa' },
  { value: 'price', label: 'Cena' },
  { value: 'quantity', label: 'Ilość' },
  { value: 'category', label: 'Kategoria' },
]

defineProps({ filterText: String, filterCategory: String, sortBy: String, sortDir: String })
const emit = defineEmits([
  'update:filter-text',
  'update:filter-category',
  'update:sort-by',
  'update:sort-dir',
])
</script>

<template>
  <div class="filter-bar">
    <input
      type="text"
      placeholder="Szukaj po nazwie..."
      :value="filterText"
      @input="emit('update:filter-text', $event.target.value)"
      class="filter-input"
    />
    <select
      :value="filterCategory"
      @change="emit('update:filter-category', $event.target.value)"
      class="filter-select"
    >
      <option v-for="c in categories" :key="c" :value="c">
        {{ c || 'Wszystkie kategorie' }}
      </option>
    </select>
    <div class="sort-controls">
      <span>Sortuj:</span>
      <select :value="sortBy" @change="emit('update:sort-by', $event.target.value)" class="filter-select">
        <option v-for="f in sortFields" :key="f.value" :value="f.value">{{ f.label }}</option>
      </select>
      <button
        :class="['sort-dir-btn', sortDir === 'asc' ? 'active' : '']"
        @click="emit('update:sort-dir', 'asc')"
      >
        ↑ Rosnąco
      </button>
      <button
        :class="['sort-dir-btn', sortDir === 'desc' ? 'active' : '']"
        @click="emit('update:sort-dir', 'desc')"
      >
        ↓ Malejąco
      </button>
    </div>
  </div>
</template>
