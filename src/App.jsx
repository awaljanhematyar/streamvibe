import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import shows from "./data/shows";

function App() {
  const featured = shows.reduce((best, show) =>
    show.rating > best.rating ? show : best
  );

  const trending = shows
    .filter((show) => show.rating >= 8.6)
    .sort((a, b) => b.rating - a.rating);

  const comedy = shows.filter((show) => show.genre === "Comedy");
  const drama = shows.filter((show) => show.genre === "Drama");

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero featured={featured} />
        <ShowRow id="trending" title="Trending Now" shows={trending} />
        <ShowRow id="comedy" title="Comedy" shows={comedy} />
        <ShowRow id="drama" title="Drama" shows={drama} />
      </main>
      <footer className="footer">
        <p>StreamVibe — built with React and Vite. All shows are fictional.</p>
      </footer>
    </div>
  );
}

export default App;
