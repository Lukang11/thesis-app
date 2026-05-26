<script>
  import { createEventDispatcher } from 'svelte'
  const dispatch = createEventDispatcher()
  export let stats
</script>

<header class="header">
  <h1>Product Manager — Svelte</h1>
  <div class="stats">
    <div class="stat">
      <span class="stat-label">Łącznie</span>
      <span class="stat-value">{stats.total}</span>
    </div>
    <div class="stat">
      <span class="stat-label">Aktywne</span>
      <span class="stat-value">{stats.active}</span>
    </div>
    <div class="stat">
      <span class="stat-label">Wartość</span>
      <span class="stat-value">{stats.totalValue.toFixed(0)} zł</span>
    </div>
  </div>
  <button class="btn-add" on:click={() => dispatch('addClick')}>+ Dodaj produkt</button>
</header>
