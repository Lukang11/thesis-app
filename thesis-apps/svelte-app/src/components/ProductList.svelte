<script>
  import { createEventDispatcher } from 'svelte'
  import ProductItem from './ProductItem.svelte'
  const dispatch = createEventDispatcher()

  export let products
</script>

{#if products.length === 0}
  <div class="empty-list">Brak produktów spełniających kryteria wyszukiwania</div>
{:else}
  <div class="product-list">
    <div class="list-header">
      <span>ID</span>
      <span>Nazwa</span>
      <span>Kategoria</span>
      <span>Cena</span>
      <span>Ilość</span>
      <span>Status</span>
      <span>Akcje</span>
    </div>
    {#each products as product (product.id)}
      <ProductItem
        {product}
        on:delete={(e) => dispatch('delete', e.detail)}
        on:toggleStatus={(e) => dispatch('toggleStatus', e.detail)}
      />
    {/each}
    <div class="list-footer">Wyświetlono {products.length} produktów</div>
  </div>
{/if}
