// TVMaze API helpers. The API is free and needs no API key.
// Docs: https://www.tvmaze.com/api

const API_BASE = "https://api.tvmaze.com";

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TVMaze request failed (${response.status})`);
  }
  return response.json();
}

// GET /shows returns the first page of the TVMaze catalogue as an array.
export function fetchShows(signal) {
  return fetchJson(`${API_BASE}/shows`, signal);
}

// GET /shows/:id returns one show with its full details.
export function fetchShow(id, signal) {
  return fetchJson(`${API_BASE}/shows/${id}`, signal);
}

// GET /search/shows?q=<term> returns [{ score, show }, ...]; unwrap to shows.
export async function searchShows(term, signal) {
  const data = await fetchJson(
    `${API_BASE}/search/shows?q=${encodeURIComponent(term)}`,
    signal
  );
  return Array.isArray(data) ? data.map((item) => item.show).filter(Boolean) : [];
}
