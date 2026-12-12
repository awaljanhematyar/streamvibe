function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="show-search">Search shows</label>
      <input
        id="show-search"
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title…"
        autoComplete="off"
      />
      {search && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
