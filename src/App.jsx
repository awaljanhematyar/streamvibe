import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ShowDetailsPage from "./pages/ShowDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";

const WATCHLIST_KEY = "streamvibe-watchlist";

function loadWatchlist() {
  try {
    const saved = localStorage.getItem(WATCHLIST_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

function App() {
  // Only ids are stored, not whole show objects. The watchlist lives in App
  // so the navbar count and every page share the same list.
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

  const pageProps = { watchlistIds, onToggleWatchlist: toggleWatchlist };

  return (
    <div className="app">
      <Navbar watchlistCount={watchlistIds.length} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage {...pageProps} />} />
          <Route path="/show/:id" element={<ShowDetailsPage {...pageProps} />} />
          <Route path="/watchlist" element={<WatchlistPage {...pageProps} />} />
          <Route
            path="*"
            element={
              <section className="details-page">
                <div className="empty-state">
                  <p className="empty-state-title">Page not found</p>
                  <p>That page does not exist on StreamVibe.</p>
                  <Link to="/" className="browse-button empty-state-button">
                    Go to Home
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="footer">
        <p>
          StreamVibe — built with React, React Router and Vite. Live show data
          and posters from the TVMaze API.
        </p>
      </footer>
    </div>
  );
}

export default App;
