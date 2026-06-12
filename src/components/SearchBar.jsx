const SearchBar = ({ value, onChange }) => (
  <input
    className="search-input"
    type="search"
    placeholder="Search by product title"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default SearchBar;
