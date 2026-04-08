import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { readFavorites, writeFavorites } from '../lib/storage';
import { formatNetworkName } from '../lib/formatters';

const FavoritesContext = createContext(null);

function createFavoriteSnapshot(show) {
  // Store a stable subset of fields so the Vault still renders even if the
  // live API response changes or the user revisits offline later.
  return {
    id: show.id,
    name: show.name,
    genres: show.genres ?? [],
    premiered: show.premiered ?? '',
    rating: show.rating ?? null,
    image: show.image ?? null,
    networkName: formatNetworkName(show),
    summary: show.summary ?? '',
    savedAt: new Date().toISOString(),
  };
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readFavorites());

  useEffect(() => {
    writeFavorites(favorites);
  }, [favorites]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((show) => show.id)),
    [favorites],
  );

  function toggleFavorite(show) {
    setFavorites((currentFavorites) => {
      if (currentFavorites.some((entry) => entry.id === show.id)) {
        return currentFavorites.filter((entry) => entry.id !== show.id);
      }

      return [createFavoriteSnapshot(show), ...currentFavorites];
    });
  }

  const value = useMemo(
    () => ({
      favorites,
      favoritesCount: favorites.length,
      isFavorite: (showId) => favoriteIds.has(showId),
      toggleFavorite,
    }),
    [favoriteIds, favorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
