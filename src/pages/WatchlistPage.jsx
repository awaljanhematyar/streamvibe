import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ShowCard from "../components/ShowCard";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { fetchShow } from "../api/tvmaze";

function WatchlistPage({ watchlistIds, onToggleWatchlist }) {
  const [savedShows, setSavedShows] = useState([]);
  const [isLoading, setIsLoading] = useState(watchlistIds.length > 0);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Only ids are stored in localStorage, so fetch each saved show from
  // TVMaze when this page opens. Removing a show filters it out of the
  // rendered list immediately, without refetching the rest.
  const idsOnMount = useRef(watchlistIds);

  useEffect(() => {
    const ids = idsOnMount.current;
    if (ids.length === 0) return undefined;

    const controller = new AbortController();

    async function loadSavedShows() {
      setIsLoading(true);
      setError(null);
      const results = await Promise.allSettled(
        ids.map((id) => fetchShow(id, controller.signal))
      );
      if (controller.signal.aborted) return;

      const loaded = results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value);

      if (loaded.length === 0) {
        setError("We could not load your saved shows from TVMaze. Check your connection and try again.");
      } else {
        // Keep the order in which shows were saved.
        setSavedShows(ids.map((id) => loaded.find((show) => show.id === id)).filter(Boolean));
      }
      setIsLoading(false);
    }

    loadSavedShows();
    return () => controller.abort();
  }, [reloadKey]);

  const visibleShows = savedShows.filter((show) => watchlistIds.includes(show.id));

  return (
    <section className="watchlist-view">
      <div className="watchlist-header">
        <h2>My Watchlist</h2>
        <Link to="/" className="browse-button watchlist-back-button">
          ← Back to browsing
        </Link>
      </div>

      {watchlistIds.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">Your watchlist is empty</p>
          <p>
            Tap the heart on any show and it will be saved here, even after you
            refresh the page.
          </p>
          <Link to="/" className="browse-button empty-state-button">
            Browse shows
          </Link>
        </div>
      ) : isLoading ? (
        <Loading message="Loading your saved shows…" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : (
        <div className="show-grid">
          {visibleShows.map((show) => (
            <div key={show.id} className="watchlist-item">
              <ShowCard
                show={show}
                isInWatchlist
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

export default WatchlistPage;
