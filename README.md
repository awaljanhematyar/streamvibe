# StreamVibe

A Netflix-style show catalogue built with React. It has a hero section with a
featured show and a playable sample clip, a searchable and filterable grid of
show cards, a detail view for every show, and a watchlist that survives a page
refresh.

This is my milestone project for the SkillMe Frontend Engineer internship.
Week 1 focused on components and props. Week 2 makes it interactive with state:
search, genre filters, a detail modal, and a persistent watchlist.

## Features

- **Navbar** — logo, section links, live watchlist count, profile avatar
- **Hero** — featured show (the highest rated one in the data) with its
  description and a sample clip playing in a native `<video controls>` player
- **Search** — filters the grid live as you type, case-insensitive, matching
  the title, with a clear "No results for '…'" empty state
- **Genre filter** — chips derived from the data itself
  (`["All", ...new Set(shows.map(show => show.genre))]`), so they always match
  the catalogue. Search and genre work together: both filters apply at once
- **Sort** — by rating, year, or title (stretch goal)
- **Show detail** — clicking any card opens a modal with a bigger poster, the
  full description, rating, year, and genre. Close it with the × button, the
  backdrop, or the Escape key
- **Watchlist** — a heart button on every card toggles the show in and out of
  a watchlist held in `useState`; the header count updates immediately
- **Persistence** — watchlist ids (not whole objects) are saved to
  `localStorage` with `useEffect` and loaded on first render, so favourites
  survive a refresh. Loading and saving are guarded with try/catch
- **My Watchlist view** — lists every saved show with a remove button and a
  friendly empty state when nothing is saved yet
- **ShowRow** — the Week 1 reusable row component, still used three times:
  Trending Now, Comedy, and Drama
- **Data-driven** — 12 fictional shows live in `src/data/shows.js`. The
  filtered list is derived on every render, never duplicated in state
- Dark theme throughout, responsive down to mobile widths

Posters are CSS gradients with the show title on top, so the project needs
no image files. All show titles are invented.

## Tech

- React (`useState`, `useEffect`, controlled inputs, conditional rendering,
  lifting state up)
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
  components/
    Navbar.jsx
    Hero.jsx
    SearchBar.jsx
    GenreFilter.jsx
    ShowCard.jsx
    ShowRow.jsx
    ShowDetail.jsx
    WatchlistView.jsx
  data/
    shows.js
  App.jsx
  main.jsx
  index.css
public/
  hero-clip.mp4
```

## What I learned

- Splitting a page into small components with one job each
- Passing data through props instead of importing it everywhere
- Rendering lists with `.map()` and proper `key` props
- Filtering and sorting data to build different views of the same list
- Holding UI state in `useState` and lifting it up to the parent so the
  navbar, grid, rows, and modal all share one watchlist
- Controlled inputs: the search box value lives in state and filters live
- Deriving the filtered list each render instead of copying it into state
- Persisting state with `localStorage` and `useEffect`, storing only ids and
  guarding `JSON.parse` with try/catch
- Designing empty states for search, genre, and watchlist instead of leaving
  a blank screen
