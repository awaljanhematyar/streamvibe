import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ShowDetailsPage from "./pages/ShowDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";

// Week 4: watchlist state moved into WatchlistContext (see
// src/context/WatchlistContext.jsx and main.jsx), so App no longer holds
// watchlist state or passes it down as props.
function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/show/:id" element={<ShowDetailsPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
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
