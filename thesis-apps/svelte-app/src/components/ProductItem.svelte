<script>
  import { createEventDispatcher } from 'svelte'
  const dispatch = createEventDispatcher()
  export let product
</script>

<div class="product-item {product.status}">
  <span>{product.id}</span>
  <span>{product.name}</span>
  <span>{product.category}</span>
  <span>{product.price.toFixed(2)} zł</span>
  <span>{product.quantity}</span>
  <span>
    <span class="status-badge {product.status}">
      {product.status === 'active' ? 'Aktywny' : 'Nieaktywny'}
    </span>
  </span>
  <span class="actions">
    <button class="btn-toggle" on:click={() => dispatch('toggleStatus', product.id)}>
      {product.status === 'active' ? 'Dezaktywuj' : 'Aktywuj'}
    </button>
    <button class="btn-delete" on:click={() => dispatch('delete', product.id)}>Usuń</button>
  </span>
</div>
