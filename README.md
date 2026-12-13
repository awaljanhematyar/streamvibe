# StreamVibe

A Netflix-style show catalogue built with React. It loads live shows from the
free [TVMaze API](https://www.tvmaze.com/api), gives every show its own page
with React Router, and keeps a watchlist that survives a page refresh.

Live demo: https://streamvibe-gray.vercel.app

This is my milestone project for the SkillMe Frontend Engineer internship.
Week 1 focused on components and props. Week 2 made it interactive with state:
search, genre filters, a detail modal, and a persistent watchlist. Week 3
replaces the hard-coded catalogue with live TVMaze data and adds routing, so
the detail modal became a real page at `/show/:id`.

## Features

- **Live data** — shows are fetched from `https://api.tvmaze.com/shows` with
  `useEffect` and stored in state. No API key is needed
- **Loading state** — a spinner with a "Loading live shows from TVMaze…"
  message shows while the request is in flight
- **Error state** — if the request fails, an error message appears with a
  "Try again" button that refetches. Requests are cancelled with
  `AbortController` when a page unmounts
- **Routing** — React Router with three routes:
  - `/` — Home, the catalogue
  - `/show/:id` — show details page
  - `/watchlist` — My Watchlist
  - A catch-all route shows a "Page not found" message
- **Show details page** — reads the id with `useParams`, fetches
  `https://api.tvmaze.com/shows/:id`, and shows the poster, name, summary,
  genres, rating, status, and premiered date. TVMaze summaries contain HTML
  tags, so they are stripped to plain text before rendering. Every catalogue
  card links to its details page
- **Navbar** — logo, Home and My Watchlist links (`NavLink`, so the current
  page is highlighted), live watchlist count, profile avatar
- **Hero** — the highest rated show in the live data, with its summary and a
  sample clip in a native `<video controls>` player
- **Search** — filters the grid live as you type, case-insensitive, matching
  the show name, with a clear "No results for '…'" empty state
- **Genre filter** — chips derived from the live data itself (every genre of
  every fetched show). Search and genre work together: both filters apply at
  once, and the search/genre state lives on the Home page
- **Sort** — by rating, year, or title (stretch goal). Unrated shows sort last
- **Cards** — real TVMaze posters (`image.medium`, lazy-loaded), name, premiere
  year, genres, and `rating.average`. Shows with `image: null` or no rating
  are guarded and show a placeholder / "Not rated"
- **Watchlist** — a heart button on every card and on the details page toggles
  the show in and out of a watchlist held in `useState`; the header count
  updates immediately
- **Persistence** — watchlist ids (not whole objects) are saved to
  `localStorage` with `useEffect` and loaded on first render, so favourites
  survive a refresh. The Watchlist page fetches each saved show from TVMaze
  by id. Loading and saving are guarded with try/catch
- **ShowRow** — the Week 1 reusable row component, still used three times:
  Trending Now, Comedy, and Drama, now built from the live data
- Dark theme throughout, responsive down to mobile widths

Show data and posters come from TVMaze. `vercel.json` rewrites every path to
`index.html` so direct links like `/show/1` work on the deployed site.

## Tech

- React (`useState`, `useEffect`, controlled inputs, conditional rendering,
  lifting state up)
- React Router (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`,
  `useParams`)
- Fetch API with loading, error, and abort handling
- TVMaze API (free, no key)
- Vite
- Plain CSS (no framework)
- `localStorage` for watchlist persistence

## How to run

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
```

## Project structure

```
src/
  api/
    tvmaze.js          fetch helpers for the TVMaze API
  components/
    Navbar.jsx
    Hero.jsx
    SearchBar.jsx
    GenreFilter.jsx
    ShowCard.jsx
    ShowRow.jsx
    StatusMessage.jsx  shared loading spinner and error message
  pages/
    HomePage.jsx         /            catalogue, search, filters
    ShowDetailsPage.jsx  /show/:id    one show, fetched by id
    WatchlistPage.jsx    /watchlist   saved shows, fetched by id
  utils/
    format.js          strip HTML, rating/year/genre labels
  App.jsx              routes + watchlist state
  main.jsx             BrowserRouter wraps the app
  index.css
public/
  hero-clip.mp4
vercel.json            SPA rewrite for direct route links
```

## What I learned

- Splitting a page into small components with one job each
- Passing data through props instead of importing it everywhere
- Rendering lists with `.map()` and proper `key` props
- Filtering and sorting data to build different views of the same list
- Holding UI state in `useState` and lifting it up to the parent so the
  navbar, grid, rows, and pages all share one watchlist
- Controlled inputs: the search box value lives in state and filters live
- Deriving the filtered list each render instead of copying it into state
- Persisting state with `localStorage` and `useEffect`, storing only ids and
  guarding `JSON.parse` with try/catch
- Designing empty states for search, genre, and watchlist instead of leaving
  a blank screen
- Fetching live data with `useEffect`: loading indicator while waiting, an
  error message with retry when the request fails, and cancelling the
  request with `AbortController` on unmount
- Working with a real API response shape: `name`, `image.medium`, `genres` as
  an array, `rating.average` — and guarding the fields that can be `null`
- Building a multi-page app with React Router: defining routes, linking cards
  to `/show/:id`, reading the id with `useParams`, and highlighting the
  current page with `NavLink`
- Stripping HTML tags from API text instead of injecting raw HTML
- Adding a Vercel rewrite so deep links to client-side routes do not 404
