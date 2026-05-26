import ProductItem from './ProductItem'

function ProductList({ products, onDelete, onToggleStatus }) {
  if (products.length === 0) {
    return (
      <div className="empty-list">Brak produktów spełniających kryteria wyszukiwania</div>
    )
  }

  return (
    <div className="product-list">
      <div className="list-header">
        <span>ID</span>
        <span>Nazwa</span>
        <span>Kategoria</span>
        <span>Cena</span>
        <span>Ilość</span>
        <span>Status</span>
        <span>Akcje</span>
      </div>
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
      <div className="list-footer">Wyświetlono {products.length} produktów</div>
    </div>
  )
}

export default ProductList
