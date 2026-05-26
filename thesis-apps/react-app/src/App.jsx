import { useState, useMemo } from 'react'
import { generateProducts } from './data/generateData'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import ProductList from './components/ProductList'
import AddProductForm from './components/AddProductForm'

function App() {
  const [products, setProducts] = useState(() => generateProducts(1000))
  const [filterText, setFilterText] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [sortDir, setSortDir] = useState('asc')
  const [showForm, setShowForm] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchText = p.name.toLowerCase().includes(filterText.toLowerCase())
      const matchCategory = !filterCategory || p.category === filterCategory
      return matchText && matchCategory
    })

    result = [...result].sort((a, b) => {
      let aVal = a[sortBy]
      let bVal = b[sortBy]
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [products, filterText, filterCategory, sortBy, sortDir])

  const stats = useMemo(
    () => ({
      total: products.length,
      active: products.filter((p) => p.status === 'active').length,
      totalValue: products.reduce((sum, p) => sum + p.price * p.quantity, 0),
    }),
    [products]
  )

  const handleAdd = (product) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }])
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const handleToggleStatus = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
      )
    )
  }

  return (
    <div className="app">
      <Header stats={stats} onAddClick={() => setShowForm(true)} />
      <FilterBar
        filterText={filterText}
        filterCategory={filterCategory}
        sortBy={sortBy}
        sortDir={sortDir}
        onFilterTextChange={setFilterText}
        onFilterCategoryChange={setFilterCategory}
        onSortByChange={setSortBy}
        onSortDirChange={setSortDir}
      />
      <ProductList
        products={filteredProducts}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
      {showForm && <AddProductForm onAdd={handleAdd} onClose={() => setShowForm(false)} />}
    </div>
  )
}

export default App
