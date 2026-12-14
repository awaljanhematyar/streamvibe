import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { fetchShow } from "../api/tvmaze";

// Week 4: the watchlist and the user's own star ratings live in React
// Context, so every page (home, show details, watchlist) and the navbar
// share one copy without prop drilling.
//
// Full show objects are stored (id, name, image, plus the small fields the
// cards display) so the /watchlist page renders instantly with no refetch.
// Both the watchlist and the ratings are persisted to localStorage, so they
// survive closing and reopening the browser.

const WATCHLIST_KEY = "watchlist";
const RATINGS_KEY = "streamvibe-ratings";
// Week 3 stored only show ids under this key. Those ids are migrated to
// full objects once, on first load, so earlier favourites are not lost.
const LEGACY_WATCHLIST_KEY = "streamvibe-watchlist";

const WatchlistContext = createContext(null);

function toStoredShow(show) {
  return {
    id: show.id,
    name: show.name,
    image: show.image ?? null,
    genres: show.genres ?? [],
    rating: show.rating ?? { average: null },
    premiered: show.premiered ?? null,
  };
}

function loadWatchlist() {
  try {
    const parsed = JSON.parse(localStorage.getItem(WATCHLIST_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (show) => show && Number.isInteger(show.id) && typeof show.name === "string"
    );
  } catch {
    return [];
  }
}

function loadRatings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RATINGS_KEY) ?? "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([, value]) => Number.isInteger(value) && value >= 1 && value <= 5
      )
    );
  } catch {
    return {};
  }
}

function loadLegacyIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LEGACY_WATCHLIST_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }) {
  // Function form of useState: localStorage is read once, on startup.
  const [watchlist, setWatchlist] = useState(loadWatchlist);
  const [ratings, setRatings] = useState(loadRatings);

  // Save whenever either changes.
  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch {
      // Storage can be unavailable (private mode); the app still works in memory.
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
    } catch {
      // See above.
    }
  }, [ratings]);

  // One-time migration of the Week 3 id-only watchlist to full objects.
  useEffect(() => {
    if (loadWatchlist().length > 0) return undefined;
    const legacyIds = loadLegacyIds();
    if (legacyIds.length === 0) return undefined;

    const controller = new AbortController();
    Promise.allSettled(legacyIds.map((id) => fetchShow(id, controller.signal))).then(
      (results) => {
        if (controller.signal.aborted) return;
        const migrated = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => toStoredShow(result.value));
        if (migrated.length > 0) {
          setWatchlist((current) => (current.length > 0 ? current : migrated));
        }
        try {
          localStorage.removeItem(LEGACY_WATCHLIST_KEY);
        } catch {
          // Ignore: the migrated list is already saved under the new key.
        }
      }
    );
    return () => controller.abort();
    // Runs once on startup only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isInWatchlist = useCallback(
    (id) => watchlist.some((show) => show.id === id),
    [watchlist]
  );

  const addToWatchlist = useCallback((show) => {
    setWatchlist((current) =>
      current.some((saved) => saved.id === show.id)
        ? current
        : [...current, toStoredShow(show)]
    );
  }, []);

  const removeFromWatchlist = useCallback((id) => {
    setWatchlist((current) => current.filter((saved) => saved.id !== id));
  }, []);

  const toggleWatchlist = useCallback(
    (show) => {
      if (isInWatchlist(show.id)) removeFromWatchlist(show.id);
      else addToWatchlist(show);
    },
    [addToWatchlist, isInWatchlist, removeFromWatchlist]
  );

  const setRating = useCallback((showId, rating) => {
    setRatings((current) => ({ ...current, [showId]: rating }));
  }, []);

  const value = useMemo(
    () => ({
      watchlist,
      ratings,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
      isInWatchlist,
      setRating,
    }),
    [watchlist, ratings, addToWatchlist, removeFromWatchlist, toggleWatchlist, isInWatchlist, setRating]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

// Custom hook so components write useWatchlist() instead of
// useContext(WatchlistContext) everywhere.
export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error("useWatchlist must be used inside <WatchlistProvider>");
  }
  return context;
}

export default WatchlistContext;
