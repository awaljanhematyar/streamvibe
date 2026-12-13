// Small formatting helpers for TVMaze show data.

// TVMaze summaries contain HTML tags like <p> and <b>. Strip the tags and
// render plain text instead of injecting raw HTML into the page.
export function stripHtml(html) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").trim();
}

// rating.average can be null when a show has not been rated yet.
export function ratingLabel(show) {
  const average = show?.rating?.average;
  return typeof average === "number" ? `★ ${average.toFixed(1)}` : "Not rated";
}

// premiered is a date string like "2013-06-24", or null.
export function premiereYear(show) {
  return show?.premiered ? show.premiered.slice(0, 4) : "Year unknown";
}

export function genreLabel(show) {
  return show?.genres?.length ? show.genres.join(" · ") : "Genre unknown";
}
