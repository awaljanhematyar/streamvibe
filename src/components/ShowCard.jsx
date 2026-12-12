function ShowCard({ show, isInWatchlist, onSelect, onToggleWatchlist }) {
  return (
    <article className="show-card">
      <div
        className="show-poster"
        style={{ background: show.poster }}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${show.title}`}
        onClick={() => onSelect(show)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(show);
          }
        }}
      >
        <span className="show-poster-title">{show.title}</span>
        <span className="show-genre">{show.genre}</span>
        <button
          type="button"
          className={`heart-button${isInWatchlist ? " heart-button-active" : ""}`}
          aria-pressed={isInWatchlist}
          aria-label={isInWatchlist ? `Remove ${show.title} from Watchlist` : `Add ${show.title} to Watchlist`}
          title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          onClick={(event) => { event.stopPropagation(); onToggleWatchlist(show.id); }}
        >
          {isInWatchlist ? "♥" : "♡"}
        </button>
      </div>
      <div className="show-info">
        <h3>
          <button type="button" className="show-title-button" onClick={() => onSelect(show)}>
            {show.title}
          </button>
        </h3>
        <p>{show.year} · {show.genre} · ★ {show.rating.toFixed(1)}</p>
      </div>
    </article>
  );
}

export default ShowCard;
