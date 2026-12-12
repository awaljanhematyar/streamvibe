import ShowCard from "./ShowCard";

function ShowRow({ id, title, shows, watchlistIds, onSelect, onToggleWatchlist }) {
  return (
    <section className="show-row" id={id}>
      <h2>{title}</h2>
      <div className="show-row-track">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} isInWatchlist={watchlistIds.includes(show.id)} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
