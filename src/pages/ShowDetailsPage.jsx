import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { fetchShow } from "../api/tvmaze";
import { genreLabel, ratingLabel, stripHtml } from "../utils/format";
import { useWatchlist } from "../context/WatchlistContext";
import StarRating from "../components/StarRating";

function ShowDetailsPage() {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  // The :id part of the /show/:id route.
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadShow() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchShow(id, controller.signal);
        setShow(data);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError("We could not load this show from TVMaze. It may not exist, or your connection dropped.");
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadShow();
    return () => controller.abort();
  }, [id, reloadKey]);

  if (isLoading) {
    return <Loading message="Loading show details…" />;
  }

  if (error || !show) {
    return (
      <section className="details-page">
        <Link to="/" className="back-link">← Back to browsing</Link>
        <ErrorMessage
          message={error ?? "This show could not be found."}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
      </section>
    );
  }

  const inWatchlist = isInWatchlist(show.id);
  const posterUrl = show.image?.original ?? show.image?.medium;
  // The TVMaze summary contains HTML; strip the tags and show plain text.
  const summary = stripHtml(show.summary);

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to browsing</Link>

      <div className="details-layout">
        <div className="details-poster">
          {posterUrl ? (
            <img src={posterUrl} alt={`${show.name} poster`} />
          ) : (
            <div className="show-poster-placeholder details-poster-placeholder">
              <span className="show-poster-title">{show.name}</span>
            </div>
          )}
        </div>

        <div className="details-body">
          <h1>{show.name}</h1>
          <p className="detail-meta">
            {ratingLabel(show)} · {genreLabel(show)}
          </p>
          {summary && <p className="detail-description">{summary}</p>}

          <dl className="details-facts">
            <div>
              <dt>Status</dt>
              <dd>{show.status ?? "Unknown"}</dd>
            </div>
            <div>
              <dt>Premiered</dt>
              <dd>{show.premiered ?? "Unknown"}</dd>
            </div>
            <div>
              <dt>Genres</dt>
              <dd>{genreLabel(show)}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{ratingLabel(show)}</dd>
            </div>
            {show.language && (
              <div>
                <dt>Language</dt>
                <dd>{show.language}</dd>
              </div>
            )}
            {(show.averageRuntime ?? show.runtime) && (
              <div>
                <dt>Runtime</dt>
                <dd>{show.averageRuntime ?? show.runtime} min</dd>
              </div>
            )}
          </dl>

          <button
            type="button"
            className={`watchlist-button${inWatchlist ? " watchlist-button-active" : ""}`}
            aria-pressed={inWatchlist}
            onClick={() => toggleWatchlist(show)}
          >
            {inWatchlist ? "♥ In your Watchlist" : "♡ Add to Watchlist"}
          </button>

          <div className="details-rating">
            <h2>Your rating</h2>
            <StarRating showId={show.id} showName={show.name} size="large" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowDetailsPage;
