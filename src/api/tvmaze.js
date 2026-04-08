const API_BASE_URL = 'https://api.tvmaze.com';

function getLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

async function fetchFromTvMaze(path, { signal } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`TVMaze returned ${response.status}. Please try again.`);
  }

  return response.json();
}

export async function searchShows(query, signal) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const results = await fetchFromTvMaze(
    `/search/shows?q=${encodeURIComponent(trimmedQuery)}`,
    { signal },
  );

  return results.map((result) => result.show).filter(Boolean);
}

export async function getShowDetails(showId, signal) {
  return fetchFromTvMaze(`/shows/${showId}?embed[]=cast&embed[]=episodes`, {
    signal,
  });
}

export async function getDailySchedule({ country = 'US', date, signal } = {}) {
  const scheduleDate = date ?? getLocalDateString();

  return fetchFromTvMaze(
    `/schedule?country=${country}&date=${encodeURIComponent(scheduleDate)}`,
    { signal },
  );
}

export async function getCuratedRail(query, signal, limit = 12) {
  const shows = await searchShows(query, signal);

  return shows.slice(0, limit);
}
