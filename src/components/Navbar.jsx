function Navbar({ watchlistCount, view, onNavigate }) {
  return (
    <header className="navbar">
      <button type="button" className="navbar-logo" onClick={() => onNavigate("home")}>
        Stream<span>Vibe</span>
      </button>
      <nav className="navbar-links">
        <button type="button" className={view === "home" ? "nav-link-active" : ""} onClick={() => onNavigate("home")}>Home</button>
        <a href="#browse" onClick={() => onNavigate("home")}>Browse</a>
        <a href="#trending" onClick={() => onNavigate("home")}>Trending</a>
        <button type="button" className={view === "watchlist" ? "nav-link-active" : ""} onClick={() => onNavigate("watchlist")}>
          My Watchlist
          <span className="watchlist-count" aria-label={`${watchlistCount} saved shows`}>{watchlistCount}</span>
        </button>
      </nav>
      <div className="navbar-avatar" aria-label="Profile">A</div>
    </header>
  );
}

export default Navbar;
