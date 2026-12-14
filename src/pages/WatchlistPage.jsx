import { Link } from "react-router-dom";
import ShowCard from "../components/ShowCard";
import { useWatchlist } from "../context/WatchlistContext";

// Week 4: full show objects (id, name, image, ...) are stored in
// WatchlistContext and localStorage, so this page renders them directly
// with no TVMaze refetch. Ratings come from the same context via ShowCard.
function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <section className="watchlist-view">
      <div className="watchlist-header">
        <h2>My Watchlist</h2>
        <Link to="/" className="browse-button watchlist-back-button">
          ← Back to browsing
        </Link>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">Your watchlist is empty</p>
          <p>
            Tap the heart on any show and it will be saved here, even after you
            close and reopen the browser.
          </p>
          <Link to="/" className="browse-button empty-state-button">
            Browse shows
          </Link>
        </div>
      ) : (
        <>
          <p className="watchlist-summary">
            {watchlist.length} saved show{watchlist.length === 1 ? "" : "s"} ·
            saved in your browser, no account needed
          </p>
          <div className="show-grid">
            {watchlist.map((show) => (
              <div key={show.id} className="watchlist-item">
                <ShowCard show={show} />
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFromWatchlist(show.id)}
                >
                  Remove from Watchlist
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default WatchlistPage;
