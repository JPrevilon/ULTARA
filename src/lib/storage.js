const FAVORITES_KEY = 'ultara-favorites';
const RECENT_SEARCHES_KEY = 'ultara-recent-searches';

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures so the core experience still works.
  }
}

export function readFavorites() {
  return readJson(FAVORITES_KEY, []);
}

export function writeFavorites(favorites) {
  writeJson(FAVORITES_KEY, favorites);
}

export function readRecentSearches() {
  return readJson(RECENT_SEARCHES_KEY, []);
}

export function rememberSearch(query) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return;
  }

  const nextSearches = [
    trimmedQuery,
    ...readRecentSearches().filter((entry) => entry.toLowerCase() !== trimmedQuery.toLowerCase()),
  ].slice(0, 6);

  writeJson(RECENT_SEARCHES_KEY, nextSearches);
}
