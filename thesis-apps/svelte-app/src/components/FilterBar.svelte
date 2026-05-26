<script>
  import { createEventDispatcher } from 'svelte'
  const dispatch = createEventDispatcher()

  export let filterText
  export let filterCategory
  export let sortBy
  export let sortDir

  const categories = ['', 'Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']
  const sortFields = [
    { value: 'name', label: 'Nazwa' },
    { value: 'price', label: 'Cena' },
    { value: 'quantity', label: 'Ilość' },
    { value: 'category', label: 'Kategoria' },
  ]
</script>

<div class="filter-bar">
  <input
    type="text"
    placeholder="Szukaj po nazwie..."
    value={filterText}
    on:input={(e) => dispatch('updateFilterText', e.target.value)}
    class="filter-input"
  />
  <select
    value={filterCategory}
    on:change={(e) => dispatch('updateFilterCategory', e.target.value)}
    class="filter-select"
  >
    {#each categories as c}
      <option value={c}>{c || 'Wszystkie kategorie'}</option>
    {/each}
  </select>
  <div class="sort-controls">
    <span>Sortuj:</span>
    <select
      value={sortBy}
      on:change={(e) => dispatch('updateSortBy', e.target.value)}
      class="filter-select"
    >
      {#each sortFields as f}
        <option value={f.value}>{f.label}</option>
      {/each}
    </select>
    <button
      class="sort-dir-btn"
      class:active={sortDir === 'asc'}
      on:click={() => dispatch('updateSortDir', 'asc')}
    >
      ↑ Rosnąco
    </button>
    <button
      class="sort-dir-btn"
      class:active={sortDir === 'desc'}
      on:click={() => dispatch('updateSortDir', 'desc')}
    >
      ↓ Malejąco
    </button>
  </div>
</div>
