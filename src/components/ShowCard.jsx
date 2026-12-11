function ShowCard({ show }) {
  return (
    <article className="show-card">
      <div className="show-poster" style={{ background: show.poster }}>
        <span className="show-poster-title">{show.title}</span>
        <span className="show-genre">{show.genre}</span>
      </div>
      <div className="show-info">
        <h3>{show.title}</h3>
        <p>
          {show.year} · ★ {show.rating.toFixed(1)}
        </p>
      </div>
    </article>
  );
}

export default ShowCard;
