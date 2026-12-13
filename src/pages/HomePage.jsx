import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import ShowCard from "../components/ShowCard";
import ShowRow from "../components/ShowRow";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { fetchShows, searchShows } from "../api/tvmaze";

function HomePage({ watchlistIds, onToggleWatchlist }) {
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Search, genre and sort state live on the Home page.
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [activeGenre, setActiveGenre] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Load the live catalogue from the TVMaze API when the page mounts
  // (and again whenever the user presses "Try again" after an error).
  useEffect(() => {
    const controller = new AbortController();

    async function loadShows() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchShows(controller.signal);
        setShows(Array.isArray(data) ? data : []);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError("We could not load shows from TVMaze. Check your connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadShows();
    return () => controller.abort();
  }, [reloadKey]);

  // Live search: submitting the search box calls the TVMaze
  // /search/shows endpoint, so titles outside the loaded catalogue
  // (for example "Stranger Things") are found too.
  useEffect(() => {
    if (!submittedSearch) return undefined;
    const controller = new AbortController();
    async function runSearch() {
      setIsSearching(true);
      setSearchError(null);
      try {
        const results = await searchShows(submittedSearch, controller.signal);
        setSearchResults(results);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setSearchError("Search failed. Check your connection and try again.");
          setSearchResults([]);
        }
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }
    runSearch();
    return () => controller.abort();
  }, [submittedSearch]);

  function handleSearchSubmit() {
    setSubmittedSearch(search.trim());
  }

  function handleSearchClear() {
    setSearch("");
    setSubmittedSearch("");
    setSearchResults(null);
    setSearchError(null);
    setIsSearching(false);
    setActiveGenre("All");
  }

  if (isLoading) {
    return <Loading message="Loading live shows from TVMaze…" />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => setReloadKey((key) => key + 1)}
      />
    );
  }

  // Genre chips come from the live data itself: every genre of every show.
  const genres = [
    "All",
    ...new Set(shows.flatMap((show) => show.genres ?? [])),
  ].sort((a, b) => (a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)));

  // The filtered list is derived on every render, never duplicated in state.
  // Search and genre apply together, on the live data.
  const browseSource = submittedSearch ? (searchResults ?? []) : shows;
  const filteredShows = browseSource
    .filter((show) => activeGenre === "All" || show.genres?.includes(activeGenre))
    .sort((a, b) => {
      if (sortBy === "rating") {
        return (b.rating?.average ?? -1) - (a.rating?.average ?? -1);
      }
      if (sortBy === "year") {
        return (b.premiered ?? "").localeCompare(a.premiered ?? "");
      }
      if (sortBy === "title") return a.name.localeCompare(b.name);
      return 0;
    });

  const ratedShows = shows.filter(
    (show) => typeof show.rating?.average === "number" && show.image?.medium
  );
  const featured = ratedShows.reduce(
    (best, show) => (show.rating.average > best.rating.average ? show : best),
    ratedShows[0] ?? shows[0]
  );
  const trending = [...ratedShows]
    .sort((a, b) => b.rating.average - a.rating.average)
    .slice(0, 12);
  const comedy = shows.filter((show) => show.genres?.includes("Comedy")).slice(0, 12);
  const drama = shows.filter((show) => show.genres?.includes("Drama")).slice(0, 12);

  const rowProps = { watchlistIds, onToggleWatchlist };

  return (
    <>
      {featured && <Hero featured={featured} />}

      <section className="browse" id="browse">
        <div className="browse-header">
          <h2>Browse Shows</h2>
          <p>
            {submittedSearch
              ? `${filteredShows.length} result${filteredShows.length === 1 ? "" : "s"} for '${submittedSearch}' · live from TVMaze`
              : `${filteredShows.length} of ${shows.length} shows · live from TVMaze`}
          </p>
        </div>

        <div className="controls">
          <SearchBar
            search={search}
            onSearchChange={setSearch}
            onSearchSubmit={handleSearchSubmit}
            onSearchClear={handleSearchClear}
          />
          <label className="sort-control">
            Sort by
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="rating">Rating</option>
              <option value="year">Year</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>

        <GenreFilter genres={genres} activeGenre={activeGenre} onGenreChange={setActiveGenre} />

        {isSearching ? (
          <Loading message={`Searching TVMaze for '${submittedSearch}'…`} />
        ) : searchError ? (
          <ErrorMessage message={searchError} onRetry={handleSearchSubmit} />
        ) : filteredShows.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-title">
              {search.trim()
                ? `No results for '${search.trim()}'`
                : `No ${activeGenre} shows yet`}
            </p>
            <p>Try a different title, or clear the filters to see every show again.</p>
            <button
              type="button"
              className="browse-button"
              onClick={handleSearchClear}
            >
              Clear search and filters
            </button>
          </div>
        ) : (
          <div className="show-grid">
            {filteredShows.map((show) => (
              <ShowCard
                key={show.id}
                show={show}
                isInWatchlist={watchlistIds.includes(show.id)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
        )}
      </section>

      <ShowRow id="trending" title="Trending Now" shows={trending} {...rowProps} />
      <ShowRow id="comedy" title="Comedy" shows={comedy} {...rowProps} />
      <ShowRow id="drama" title="Drama" shows={drama} {...rowProps} />
    </>
  );
}

export default HomePage;
