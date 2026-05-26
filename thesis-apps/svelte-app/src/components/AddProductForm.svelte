<script>
  import { createEventDispatcher } from 'svelte'
  const dispatch = createEventDispatcher()

  const categories = ['Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']

  let name = ''
  let category = 'Elektronika'
  let price = ''
  let quantity = ''
  let status = 'active'
  let errors = { name: '', price: '', quantity: '' }

  function validate() {
    errors = { name: '', price: '', quantity: '' }
    let valid = true
    if (!name.trim()) { errors.name = 'Nazwa jest wymagana'; valid = false }
    if (!price || isNaN(price) || Number(price) <= 0) { errors.price = 'Podaj prawidłową cenę (> 0)'; valid = false }
    if (quantity === '' || isNaN(quantity) || Number(quantity) < 0) { errors.quantity = 'Podaj prawidłową ilość (>= 0)'; valid = false }
    return valid
  }

  function handleSubmit() {
    if (!validate()) return
    dispatch('add', {
      name: name.trim(),
      category,
      price: Number(price),
      quantity: Number(quantity),
      status,
    })
  }
</script>

<div class="modal-overlay" on:click={() => dispatch('close')}>
  <div class="modal" on:click|stopPropagation>
    <h2>Dodaj nowy produkt</h2>
    <form on:submit|preventDefault={handleSubmit}>
      <div class="form-group">
        <label>Nazwa *</label>
        <input bind:value={name} class:error={errors.name} />
        {#if errors.name}<span class="error-msg">{errors.name}</span>{/if}
      </div>
      <div class="form-group">
        <label>Kategoria</label>
        <select bind:value={category}>
          {#each categories as c}<option value={c}>{c}</option>{/each}
        </select>
      </div>
      <div class="form-group">
        <label>Cena (zł) *</label>
        <input bind:value={price} type="number" step="0.01" min="0.01" class:error={errors.price} />
        {#if errors.price}<span class="error-msg">{errors.price}</span>{/if}
      </div>
      <div class="form-group">
        <label>Ilość *</label>
        <input bind:value={quantity} type="number" min="0" class:error={errors.quantity} />
        {#if errors.quantity}<span class="error-msg">{errors.quantity}</span>{/if}
      </div>
      <div class="form-group">
        <label>Status</label>
        <select bind:value={status}>
          <option value="active">Aktywny</option>
          <option value="inactive">Nieaktywny</option>
        </select>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-cancel" on:click={() => dispatch('close')}>Anuluj</button>
        <button type="submit" class="btn-submit">Dodaj produkt</button>
      </div>
    </form>
  </div>
</div>
