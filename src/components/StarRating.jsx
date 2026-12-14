import { useState } from "react";
import { useWatchlist } from "../context/WatchlistContext";

// Week 4: reusable 1-5 star rating. The rating itself is stored per show id
// in WatchlistContext (and persisted to localStorage there), so the same
// rating shows on the card, the details page and the watchlist page.
function StarRating({ showId, showName, size = "small" }) {
  const { ratings, setRating } = useWatchlist();
  const [hovered, setHovered] = useState(0);
  const rating = ratings[showId] ?? 0;
  const displayed = hovered || rating;

  return (
    <div
      className={`star-rating star-rating-${size}`}
      role="radiogroup"
      aria-label={showName ? `Your rating for ${showName}` : "Your rating"}
      onMouseLeave={() => setHovered(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={rating === star}
          aria-label={`Rate ${star} out of 5 stars`}
          title={`Rate ${star} out of 5`}
          className={`star-button${star <= displayed ? " star-button-filled" : ""}`}
          onMouseEnter={() => setHovered(star)}
          onFocus={() => setHovered(star)}
          onBlur={() => setHovered(0)}
          onClick={() => setRating(showId, star)}
        >
          {star <= displayed ? "★" : "☆"}
        </button>
      ))}
      <span className="star-rating-label">
        {rating ? `Your rating: ${rating}/5` : "Rate this show"}
      </span>
    </div>
  );
}

export default StarRating;
