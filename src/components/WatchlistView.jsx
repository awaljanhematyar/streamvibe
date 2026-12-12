import ShowCard from "./ShowCard";

function WatchlistView({ shows, onSelect, onToggleWatchlist, onBrowse }) {
  return (
    <section className="watchlist-view">
      <div className="watchlist-header">
        <h2>My Watchlist</h2>
        <button type="button" className="browse-button" onClick={onBrowse}>
          ← Back to browsing
        </button>
      </div>

      {shows.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">Your watchlist is empty</p>
          <p>
            Tap the heart on any show and it will be saved here, even after you
            refresh the page.
          </p>
          <button type="button" className="browse-button" onClick={onBrowse}>
            Browse shows
          </button>
        </div>
      ) : (
        <div className="show-grid">
          {shows.map((show) => (
            <div key={show.id} className="watchlist-item">
              <ShowCard
                show={show}
                isInWatchlist
                onSelect={onSelect}
                onToggleWatchlist={onToggleWatchlist}
              />
              <button
                type="button"
                className="remove-button"
                onClick={() => onToggleWatchlist(show.id)}
              >
                Remove from Watchlist
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default WatchlistView;
