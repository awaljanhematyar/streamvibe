import { Link } from "react-router-dom";
import { genreLabel, premiereYear, ratingLabel } from "../utils/format";
import { useWatchlist } from "../context/WatchlistContext";
import StarRating from "./StarRating";

function ShowCard({ show }) {
  // Week 4: watchlist state comes from Context, not props.
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(show.id);
  // Some TVMaze shows have image: null, so guard before reading image.medium.
  const posterUrl = show.image?.medium;

  return (
    <article className="show-card">
      <div className="show-poster">
        <Link
          to={`/show/${show.id}`}
          className="show-poster-link"
          aria-label={`View details for ${show.name}`}
        >
          {posterUrl ? (
            <img
              className="show-poster-image"
              src={posterUrl}
              alt={`${show.name} poster`}
              loading="lazy"
            />
          ) : (
            <span className="show-poster-placeholder">
              <span className="show-poster-title">{show.name}</span>
            </span>
          )}
          {show.genres?.[0] && <span className="show-genre">{show.genres[0]}</span>}
        </Link>
        <button
          type="button"
          className={`heart-button${inWatchlist ? " heart-button-active" : ""}`}
          aria-pressed={inWatchlist}
          aria-label={
            inWatchlist
              ? `Remove ${show.name} from Watchlist`
              : `Add ${show.name} to Watchlist`
          }
          title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          onClick={() => toggleWatchlist(show)}
        >
          {inWatchlist ? "♥" : "♡"}
        </button>
      </div>
      <div className="show-info">
        <h3>
          <Link to={`/show/${show.id}`} className="show-title-link">
            {show.name}
          </Link>
        </h3>
        <p>
          {premiereYear(show)} · {genreLabel(show)} · {ratingLabel(show)}
        </p>
        <StarRating showId={show.id} showName={show.name} />
      </div>
    </article>
  );
}

export default ShowCard;
