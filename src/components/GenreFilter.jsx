function GenreFilter({ genres, activeGenre, onGenreChange }) {
  return (
    <div className="genre-filter" role="group" aria-label="Filter by genre">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          className={`genre-chip${genre === activeGenre ? " genre-chip-active" : ""}`}
          aria-pressed={genre === activeGenre}
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
