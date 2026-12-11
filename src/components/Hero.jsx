function Hero({ featured }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-badge">Featured this week</p>
        <h1>{featured.title}</h1>
        <p className="hero-meta">
          {featured.year} · {featured.genre} · ★ {featured.rating.toFixed(1)}
        </p>
        <p className="hero-description">{featured.description}</p>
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
