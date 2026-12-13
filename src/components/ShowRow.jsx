import ShowCard from "./ShowCard";

function ShowRow({ id, title, shows, watchlistIds, onToggleWatchlist }) {
  if (shows.length === 0) return null;

  return (
    <section className="show-row" id={id}>
      <h2>{title}</h2>
      <div className="show-row-track">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            isInWatchlist={watchlistIds.includes(show.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
