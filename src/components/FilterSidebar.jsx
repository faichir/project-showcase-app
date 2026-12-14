function FilterSidebar({ search, setSearch, selectedOrigin, setSelectedOrigin }) {
  const origins = ["Colombia", "Vietnam", "Ethiopia"];

  return (
    <div className="sidebar">
      <h3>Search</h3>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Origin</h3>
      {origins.map((origin) => (
        <label key={origin} className="checkbox-label">
          <input
            type="checkbox"
            checked={selectedOrigin === origin}
            onChange={() => setSelectedOrigin(selectedOrigin === origin ? "" : origin)}
          />
          {origin}
        </label>
      ))}
      <button onClick={() => setSelectedOrigin("")}>Clear Filter</button>
    </div>
  );
}

export default FilterSidebar;