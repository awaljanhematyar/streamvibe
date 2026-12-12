import { useEffect } from "react";

function ShowDetail({ show, isInWatchlist, onToggleWatchlist, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!show) return null;

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="detail-close"
          onClick={onClose}
          aria-label="Close details"
        >
          ×
        </button>
        <div
          className="detail-poster"
          style={{ background: show.poster }}
          aria-hidden="true"
        >
          <span className="detail-poster-title">{show.title}</span>
        </div>
        <div className="detail-body">
          <h2 id="detail-title">{show.title}</h2>
          <p className="detail-meta">
            {show.year} · {show.genre} · ★ {show.rating.toFixed(1)}
          </p>
          <p className="detail-description">{show.description}</p>
          <button
            type="button"
            className={`watchlist-button${isInWatchlist ? " watchlist-button-active" : ""}`}
            aria-pressed={isInWatchlist}
            onClick={() => onToggleWatchlist(show.id)}
          >
            {isInWatchlist ? "♥ In your Watchlist" : "♡ Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowDetail;
