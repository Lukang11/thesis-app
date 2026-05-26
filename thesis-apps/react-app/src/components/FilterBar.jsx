const categories = ['', 'Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']
const sortFields = [
  { value: 'name', label: 'Nazwa' },
  { value: 'price', label: 'Cena' },
  { value: 'quantity', label: 'Ilość' },
  { value: 'category', label: 'Kategoria' },
]

function FilterBar({
  filterText,
  filterCategory,
  sortBy,
  sortDir,
  onFilterTextChange,
  onFilterCategoryChange,
  onSortByChange,
  onSortDirChange,
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Szukaj po nazwie..."
        value={filterText}
        onChange={(e) => onFilterTextChange(e.target.value)}
        className="filter-input"
      />
      <select
        value={filterCategory}
        onChange={(e) => onFilterCategoryChange(e.target.value)}
        className="filter-select"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c || 'Wszystkie kategorie'}
          </option>
        ))}
      </select>
      <div className="sort-controls">
        <span>Sortuj:</span>
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="filter-select"
        >
          {sortFields.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
        <button
          className={`sort-dir-btn${sortDir === 'asc' ? ' active' : ''}`}
          onClick={() => onSortDirChange('asc')}
        >
          ↑ Rosnąco
        </button>
        <button
          className={`sort-dir-btn${sortDir === 'desc' ? ' active' : ''}`}
          onClick={() => onSortDirChange('desc')}
        >
          ↓ Malejąco
        </button>
      </div>
    </div>
  )
}

export default FilterBar
