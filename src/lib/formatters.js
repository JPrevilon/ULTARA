export function stripHtml(value) {
  return value ? value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

export function getShowImage(show, size = 'medium') {
  if (!show?.image) {
    return '';
  }

  return size === 'original'
    ? show.image.original ?? show.image.medium
    : show.image.medium ?? show.image.original;
}

export function formatGenres(genres = []) {
  return genres.length ? genres.slice(0, 3).join(' / ') : 'Unclassified';
}

export function formatPremiered(dateString) {
  if (!dateString) {
    return 'Release TBA';
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString));
}

export function formatDateLabel(dateString) {
  if (!dateString) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

export function formatNetworkName(show) {
  return (
    show?.networkName ||
    show?.network?.name ||
    show?.webChannel?.name ||
    'Streaming listing unavailable'
  );
}

export function getSignalScore(show) {
  const rating = show?.rating?.average ?? 0;
  return Math.round(rating * 10) || 0;
}

export function formatRuntime(runtime) {
  if (!runtime) {
    return 'Runtime unavailable';
  }

  return `${runtime} min`;
}

export function groupEpisodesBySeason(episodes) {
  return episodes.reduce((collection, episode) => {
    const seasonKey = String(episode.season ?? 0);

    if (!collection[seasonKey]) {
      collection[seasonKey] = [];
    }

    collection[seasonKey].push(episode);
    return collection;
  }, {});
}

export function dedupeShows(shows) {
  const ids = new Set();

  return shows.filter((show) => {
    if (!show || ids.has(show.id)) {
      return false;
    }

    ids.add(show.id);
    return true;
  });
}
