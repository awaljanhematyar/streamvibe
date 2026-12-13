import { Link } from "react-router-dom";
import { genreLabel, premiereYear, ratingLabel, stripHtml } from "../utils/format";

function Hero({ featured }) {
  const summary = stripHtml(featured.summary);
  const shortSummary = summary.length > 220 ? `${summary.slice(0, 220).trimEnd()}…` : summary;

  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-badge">Featured this week</p>
        <h1>{featured.name}</h1>
        <p className="hero-meta">
          {premiereYear(featured)} · {genreLabel(featured)} · {ratingLabel(featured)}
        </p>
        <p className="hero-description">{shortSummary}</p>
        <Link to={`/show/${featured.id}`} className="browse-button hero-button">
          View details
        </Link>
      </div>
      <div className="hero-video">
        <video controls preload="metadata" src="/hero-clip.mp4">
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}

export default Hero;
