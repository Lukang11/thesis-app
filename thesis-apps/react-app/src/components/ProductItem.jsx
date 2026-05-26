function ProductItem({ product, onDelete, onToggleStatus }) {
  return (
    <div className={`product-item ${product.status}`}>
      <span>{product.id}</span>
      <span>{product.name}</span>
      <span>{product.category}</span>
      <span>{product.price.toFixed(2)} zł</span>
      <span>{product.quantity}</span>
      <span>
        <span className={`status-badge ${product.status}`}>
          {product.status === 'active' ? 'Aktywny' : 'Nieaktywny'}
        </span>
      </span>
      <span className="actions">
        <button className="btn-toggle" onClick={() => onToggleStatus(product.id)}>
          {product.status === 'active' ? 'Dezaktywuj' : 'Aktywuj'}
        </button>
        <button className="btn-delete" onClick={() => onDelete(product.id)}>
          Usuń
        </button>
      </span>
    </div>
  )
}

export default ProductItem
