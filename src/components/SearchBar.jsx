function SearchBar({ search, onSearchChange, onSearchSubmit, onSearchClear }) {
  return (
    <form
      className="search-bar"
      onSubmit={(event) => {
        event.preventDefault();
        onSearchSubmit();
      }}
    >
      <label htmlFor="show-search">Search shows</label>
      <input
        id="show-search"
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title, then press Enter…"
        autoComplete="off"
      />
      <button type="submit" className="browse-button">
        Search
      </button>
      {search && (
        <button
          type="button"
          className="search-clear"
          onClick={onSearchClear}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </form>
  );
}

export default SearchBar;
