# StreamVibe

A Netflix-style show catalogue built with React. It loads live shows from the
free [TVMaze API](https://www.tvmaze.com/api), gives every show its own page
with React Router, and keeps a watchlist that survives a page refresh.

Live demo: https://streamvibe-gray.vercel.app

This is my milestone project for the SkillMe Frontend Engineer internship.
Week 1 focused on components and props. Week 2 made it interactive with state:
search, genre filters, a detail modal, and a persistent watchlist. Week 3
replaced the hard-coded catalogue with live TVMaze data and added routing, so
the detail modal became a real page at `/show/:id`. Week 4 moves the watchlist
into React Context, adds personal 1-5 star ratings, polishes the mobile
layout, and deploys the finished app on Vercel's free plan.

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
- **Watchlist with Context (Week 4)** — the watchlist lives in
  `WatchlistContext` (`createContext` + a `WatchlistProvider` + a
  `useWatchlist()` hook), so the navbar count, every card, the details page
  and the Watchlist page share one list with no prop drilling. The provider
  exposes `watchlist`, `addToWatchlist`, `removeFromWatchlist`,
  `toggleWatchlist` and `isInWatchlist`
- **Star ratings (Week 4)** — a reusable `StarRating` component with 1-5
  clickable stars (hover preview, keyboard focus, `aria-checked`) on every
  card, on the details page and on the Watchlist page. Each rating is saved
  per show id in the same context
- **Persistence** — full show objects (`id`, `name`, `image`, plus genres,
  TVMaze rating and premiere date for the cards) are saved to `localStorage`
  under the `watchlist` key whenever they change and loaded on startup with
  the function form of `useState`, so the Watchlist page renders with no
  refetch. Ratings persist under `streamvibe-ratings`. Watchlist items and
  ratings survive closing and reopening the browser. The Week 3 id-only list
  is migrated to full objects once on first load. Loading and saving are
  guarded with try/catch
- **Mobile layout (Week 4)** — responsive down to phone widths: wrapping
  navbar, stacked search/sort controls, smaller card grid, larger star tap
  targets
- **ShowRow** — the Week 1 reusable row component, still used three times:
  Trending Now, Comedy, and Drama, now built from the live data
- Dark theme throughout, responsive down to mobile widths

Show data and posters come from TVMaze. `vercel.json` rewrites every path to
`index.html` so direct links like `/show/1` work on the deployed site.

## Tech

- React (`useState`, `useEffect`, `createContext` / `useContext` via a custom
  `useWatchlist` hook, controlled inputs, conditional rendering)
- React Router (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`,
  `useParams`)
- Fetch API with loading, error, and abort handling
- TVMaze API (free, no key)
- Vite
- Plain CSS (no framework)
- `localStorage` for watchlist and rating persistence
- Deployed on Vercel (free plan); pushes to `main` auto-deploy

## Screenshots

Screenshots of the home page, a show details page with the star rating, and
the Watchlist page are attached to my Week 4 LinkedIn post for SkillMe. The
live app itself is at https://streamvibe-gray.vercel.app — open it on a phone
or shrink the browser window to see the mobile layout.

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
  context/
    WatchlistContext.jsx  watchlist + ratings state, localStorage persistence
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
    StarRating.jsx     reusable 1-5 star rating
  pages/
    HomePage.jsx         /            catalogue, search, filters
    ShowDetailsPage.jsx  /show/:id    one show, fetched by id
    WatchlistPage.jsx    /watchlist   saved shows from Context, no refetch
  utils/
    format.js          strip HTML, rating/year/genre labels
  App.jsx              routes (watchlist state is in Context)
  main.jsx             BrowserRouter + WatchlistProvider wrap the app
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
- Sharing state across pages with `createContext` and `useContext` instead of
  prop drilling, and wrapping it in a custom hook with a clear error if the
  provider is missing
- Storing full objects (not just ids) when a page must render offline from
  `localStorage`, and migrating an older stored format instead of losing it
- Building a small reusable interactive component (star rating) with hover
  state kept local while the saved value lives in Context
- Checking the layout at phone widths and enlarging tap targets
