function FilterLogic({
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  filterCategory,
  setFilterCategory,
}) {
  return (
    <div className="container">
      <div className="row mt-4 g-3">

        {/* Search */}
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search Transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Type Filter */}
        <div className="col-md-3">
          <select
            className="form-select"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">💰 Income</option>
            <option value="expense">💸 Expense</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="col-md-3">
          <select
            className="form-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Food">🍔 Food</option>
            <option value="Transport">🚗 Transport</option>
            <option value="Shopping">🛒 Shopping</option>
            <option value="Entertainment">🎬 Entertainment</option>
            <option value="Salary">💼 Salary</option>
            <option value="Investment">📈 Investment</option>
            <option value="Others">📦 Others</option>
          </select>
        </div>

      </div>
    </div>
  );
}

export default FilterLogic;