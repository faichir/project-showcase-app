function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-input"
      placeholder="Search by name or origin..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;