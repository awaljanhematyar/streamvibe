function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar-logo" href="#">
        Stream<span>Vibe</span>
      </a>
      <nav className="navbar-links">
        <a href="#">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
        <a href="#drama">Drama</a>
      </nav>
      <div className="navbar-avatar" aria-label="Profile">
        A
      </div>
    </header>
  );
}

export default Navbar;
