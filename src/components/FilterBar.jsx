const FilterBar = ({ categoryFilter, sortBy, onCategoryChange, onSortChange }) => (
  <div className="filter-row">
    <select value={categoryFilter} onChange={(e) => onCategoryChange(e.target.value)}>
      <option>All</option>
      <option>electronics</option>
      <option>jewelery</option>
      <option>men's clothing</option>
      <option>women's clothing</option>
    </select>
    <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
      <option value="default">Default</option>
      <option value="low">Price: Low → High</option>
      <option value="high">Price: High → Low</option>
      <option value="az">Alphabetical: A → Z</option>
      <option value="za">Alphabetical: Z → A</option>
    </select>
  </div>
);

export default FilterBar;
