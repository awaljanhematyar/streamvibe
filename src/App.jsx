import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import ShowCard from "./components/ShowCard";
import ShowRow from "./components/ShowRow";
import ShowDetail from "./components/ShowDetail";
import WatchlistView from "./components/WatchlistView";
import shows from "./data/shows";

const WATCHLIST_KEY = "streamvibe-watchlist";

function loadWatchlist() {
  try {
    const saved = localStorage.getItem(WATCHLIST_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => shows.some((show) => show.id === id)) : [];
  } catch {
    return [];
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedShow, setSelectedShow] = useState(null);
  const [view, setView] = useState("home");
  // Only ids are stored, not whole show objects.
  const [watchlistIds, setWatchlistIds] = useState(loadWatchlist);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlistIds));
    } catch {
      // Storage can be unavailable (private mode); the app still works in memory.
    }
  }, [watchlistIds]);

  function toggleWatchlist(id) {
    setWatchlistIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    );
  }

  const genres = ["All", ...new Set(shows.map((show) => show.genre))];

  // The filtered list is derived on every render, never duplicated in state.
  // Search and genre apply together.
  const filteredShows = shows
    .filter((show) => activeGenre === "All" || show.genre === activeGenre)
    .filter((show) => show.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  const watchlistShows = watchlistIds
    .map((id) => shows.find((show) => show.id === id))
    .filter(Boolean);

  const featured = shows.reduce((best, show) => (show.rating > best.rating ? show : best));
  const trending = shows.filter((show) => show.rating >= 8.6).sort((a, b) => b.rating - a.rating);
  const comedy = shows.filter((show) => show.genre === "Comedy");
  const drama = shows.filter((show) => show.genre === "Drama");

  const rowProps = { watchlistIds, onSelect: setSelectedShow, onToggleWatchlist: toggleWatchlist };

  return (
    <div className="app">
      <Navbar watchlistCount={watchlistIds.length} view={view} onNavigate={setView} />
      <main>
        {view === "watchlist" ? (
          <WatchlistView
            shows={watchlistShows}
            onSelect={setSelectedShow}
            onToggleWatchlist={toggleWatchlist}
            onBrowse={() => setView("home")}
          />
        ) : (
          <>
            <Hero featured={featured} />

            <section className="browse" id="browse">
              <div className="browse-header">
                <h2>Browse Shows</h2>
                <p>{filteredShows.length} of {shows.length} shows</p>
              </div>

              <div className="controls">
                <SearchBar search={search} onSearchChange={setSearch} />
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

              {filteredShows.length === 0 ? (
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
                    onClick={() => { setSearch(""); setActiveGenre("All"); }}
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
                      onSelect={setSelectedShow}
                      onToggleWatchlist={toggleWatchlist}
                    />
                  ))}
                </div>
              )}
            </section>

            <ShowRow id="trending" title="Trending Now" shows={trending} {...rowProps} />
            <ShowRow id="comedy" title="Comedy" shows={comedy} {...rowProps} />
            <ShowRow id="drama" title="Drama" shows={drama} {...rowProps} />
          </>
        )}
      </main>
      <footer className="footer">
        <p>StreamVibe — built with React and Vite. All shows are fictional.</p>
      </footer>

      <ShowDetail
        show={selectedShow}
        isInWatchlist={selectedShow ? watchlistIds.includes(selectedShow.id) : false}
        onToggleWatchlist={toggleWatchlist}
        onClose={() => setSelectedShow(null)}
      />
    </div>
  );
}

export default App;
