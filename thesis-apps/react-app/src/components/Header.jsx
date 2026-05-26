function Header({ stats, onAddClick }) {
  return (
    <header className="header">
      <h1>Product Manager — React</h1>
      <div className="stats">
        <div className="stat">
          <span className="stat-label">Łącznie</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Aktywne</span>
          <span className="stat-value">{stats.active}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Wartość</span>
          <span className="stat-value">{stats.totalValue.toFixed(0)} zł</span>
        </div>
      </div>
      <button className="btn-add" onClick={onAddClick}>
        + Dodaj produkt
      </button>
    </header>
  )
}

export default Header
