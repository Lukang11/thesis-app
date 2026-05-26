import { useState } from 'react'

const categories = ['Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']

function AddProductForm({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Elektronika',
    price: '',
    quantity: '',
    status: 'active',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Nazwa jest wymagana'
    if (!formData.price || isNaN(formData.price) || Number(formData.price) <= 0)
      errs.price = 'Podaj prawidłową cenę (> 0)'
    if (formData.quantity === '' || isNaN(formData.quantity) || Number(formData.quantity) < 0)
      errs.quantity = 'Podaj prawidłową ilość (>= 0)'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onAdd({
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      status: formData.status,
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Dodaj nowy produkt</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nazwa *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label>Kategoria</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Cena (zł) *</label>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0.01"
              value={formData.price}
              onChange={handleChange}
              className={errors.price ? 'error' : ''}
            />
            {errors.price && <span className="error-msg">{errors.price}</span>}
          </div>
          <div className="form-group">
            <label>Ilość *</label>
            <input
              name="quantity"
              type="number"
              min="0"
              value={formData.quantity}
              onChange={handleChange}
              className={errors.quantity ? 'error' : ''}
            />
            {errors.quantity && <span className="error-msg">{errors.quantity}</span>}
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="active">Aktywny</option>
              <option value="inactive">Nieaktywny</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Anuluj
            </button>
            <button type="submit" className="btn-submit">
              Dodaj produkt
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProductForm
