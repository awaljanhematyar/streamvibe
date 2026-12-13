import { Link, NavLink } from "react-router-dom";

function Navbar({ watchlistCount }) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        Stream<span>Vibe</span>
      </Link>
      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link-active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/watchlist"
          className={({ isActive }) => (isActive ? "nav-link-active" : "")}
        >
          My Watchlist
          <span className="watchlist-count" aria-label={`${watchlistCount} saved shows`}>
            {watchlistCount}
          </span>
        </NavLink>
      </nav>
      <div className="navbar-avatar" aria-label="Profile">A</div>
    </header>
  );
}

export default Navbar;
