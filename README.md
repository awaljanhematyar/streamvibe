# StreamVibe

A Netflix-style show catalogue built with React. It has a hero section with a
featured show and a playable sample clip, plus horizontally scrolling rows of
show cards grouped by category.

This is my Week 1 milestone project for the SkillMe Frontend Engineer
internship. The focus of the week was components and props: every piece of
the page is a small component, and all data flows down through props.

## Features

- **Navbar** — logo, section links, profile avatar
- **Hero** — featured show (the highest rated one in the data) with its
  description and a sample clip playing in a native `<video controls>` player
- **ShowRow** — one reusable row component, used three times: Trending Now,
  Comedy, and Drama. Rows scroll horizontally like a streaming app
- **ShowCard** — receives a single show through props and shows its poster,
  title, year, and rating. Hovering a card enlarges it slightly and reveals
  the genre
- **Data-driven** — 12 fictional shows live in `src/data/shows.js`. Rows are
  built by filtering that data by genre and rating, so adding a show to the
  data file is enough for it to appear on the page
- Dark theme throughout, responsive down to mobile widths

Posters are CSS gradients with the show title on top, so the project needs
no image files. All show titles are invented.

## Tech

- React
- Vite
- Plain CSS (no framework)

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
    ShowCard.jsx
    ShowRow.jsx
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
