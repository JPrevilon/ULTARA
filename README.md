# Ultara

Ultara is a consumer-facing React application built around the public TVMaze API. The project turns live television data into a polished streaming-style product experience with a dark cinematic interface, futuristic controls, and a subtle skeuomorphic visual system inspired by premium entertainment platforms.

## Project Summary

The app solves a simple user problem: making it easy to discover shows, compare options quickly, inspect details, and save favorites for later. Instead of feeling like a plain API demo, Ultara is structured like a small product prototype with clear navigation, route-based views, resilient async handling, and reusable UI patterns.

## Core Features

- Live external data fetching from TVMaze
- React Router navigation with multiple route-level views
- Search page with URL query parameters
- Dynamic show detail pages with cast and episode data
- Home page with a live daily schedule and curated content rails
- Favorites Vault stored in localStorage
- Loading, error, empty, and not-found states
- Responsive layout for desktop and mobile
- Accessibility touches like focus states, semantic structure, and a skip link

## Routes

- `/` Home page with spotlight hero, live schedule row, and curated rails
- `/search` Discover page for searching TV titles
- `/shows/:showId` Detail page for a single show
- `/favorites` Vault page for saved shows
- `*` Custom 404 page

## Tech Stack

- React
- JavaScript ES6+
- JSX
- Vite
- React Router
- CSS
- LocalStorage

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

3. Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

4. Create a production build:

```bash
npm run build
```

## API Details

Ultara uses the free public TVMaze REST API. No API key is required.

- Search shows: `https://api.tvmaze.com/search/shows?q={query}`
- Show details with embedded cast and episodes: `https://api.tvmaze.com/shows/{id}?embed[]=cast&embed[]=episodes`
- Daily schedule: `https://api.tvmaze.com/schedule?country=US&date={yyyy-mm-dd}`

## How It Works

- The Home page fetches a live U.S. daily TV schedule plus several curated search rails.
- The Discover page reads the `q` search parameter from the URL and fetches matching shows.
- Each show card links to a detail page and includes a Vault save button.
- The Show Details page fetches a single show with embedded cast and episode data.
- Favorites are stored in localStorage so users can refresh and keep their saved list.

## Project Structure

```text
src/
  api/         TVMaze API requests
  components/  Shared UI pieces
  context/     Favorites state
  hooks/       Small reusable hooks
  lib/         Formatting and storage helpers
  pages/       Route-level views
```

## Functionality & UX Notes

- Loading states are shown with skeleton cards and placeholder layouts.
- Error states include retry-friendly messaging.
- Empty states are handled for searches, favorites, episodes, and cast data.
- Missing images, ratings, or summaries fall back gracefully.
- Search input is validated before requests are sent.

## Challenges

- TVMaze data quality varies from show to show, so the app needed defensive formatting and fallbacks.
- The home screen blends one live schedule endpoint with search-based content rails to create a fuller browsing experience.
- The visual design aimed for “premium streaming product” rather than “student dashboard,” which required more intentional layout and CSS layering.

## Known Issues

- Some older or niche shows have incomplete TVMaze metadata.
- Favorites are device-specific because they are stored in localStorage.
- Search is submit-driven rather than debounced to keep the behavior predictable and easier to demo.

## Future Improvements

- Deploy the project to Vercel or Netlify
- Add screenshots or a short demo GIF to this README
- Introduce filtering by genre, network, or rating
- Add a “recently viewed” section

## Submission Checklist

- React app with live public API data
- Async loading and state handling
- Routing with multiple views
- Dynamic rendering of results
- Polished styling and responsive layout
- README with setup, API details, and project notes
