<script setup>
import { reactive } from 'vue'

const categories = ['Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']
const emit = defineEmits(['add', 'close'])

const form = reactive({ name: '', category: 'Elektronika', price: '', quantity: '', status: 'active' })
const errors = reactive({ name: '', price: '', quantity: '' })

function validate() {
  errors.name = ''
  errors.price = ''
  errors.quantity = ''
  let valid = true
  if (!form.name.trim()) { errors.name = 'Nazwa jest wymagana'; valid = false }
  if (!form.price || isNaN(form.price) || Number(form.price) <= 0) { errors.price = 'Podaj prawidłową cenę (> 0)'; valid = false }
  if (form.quantity === '' || isNaN(form.quantity) || Number(form.quantity) < 0) { errors.quantity = 'Podaj prawidłową ilość (>= 0)'; valid = false }
  return valid
}

function handleSubmit() {
  if (!validate()) return
  emit('add', {
    name: form.name.trim(),
    category: form.category,
    price: Number(form.price),
    quantity: Number(form.quantity),
    status: form.status,
  })
}
</script>

<template>
  <div class="modal-overlay" @click="emit('close')">
    <div class="modal" @click.stop>
      <h2>Dodaj nowy produkt</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>Nazwa *</label>
          <input v-model="form.name" :class="{ error: errors.name }" />
          <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
        </div>
        <div class="form-group">
          <label>Kategoria</label>
          <select v-model="form.category">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Cena (zł) *</label>
          <input v-model="form.price" type="number" step="0.01" min="0.01" :class="{ error: errors.price }" />
          <span v-if="errors.price" class="error-msg">{{ errors.price }}</span>
        </div>
        <div class="form-group">
          <label>Ilość *</label>
          <input v-model="form.quantity" type="number" min="0" :class="{ error: errors.quantity }" />
          <span v-if="errors.quantity" class="error-msg">{{ errors.quantity }}</span>
        </div>
        <div class="form-group">
          <label>Status</label>
          <select v-model="form.status">
            <option value="active">Aktywny</option>
            <option value="inactive">Nieaktywny</option>
          </select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="emit('close')">Anuluj</button>
          <button type="submit" class="btn-submit">Dodaj produkt</button>
        </div>
      </form>
    </div>
  </div>
</template>
