import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchShows } from '../api/tvmaze';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import ShowGrid from '../components/ShowGrid';
import SkeletonRail from '../components/SkeletonRail';
import StatusPanel from '../components/StatusPanel';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { readRecentSearches, rememberSearch } from '../lib/storage';

const SUGGESTED_SEARCHES = ['The Last of Us', 'Breaking Bad', 'Comedy', 'Anime', 'Mystery'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  useDocumentTitle(query ? `Ultara | Discover: ${query}` : 'Ultara | Discover');
  const [recentSearches, setRecentSearches] = useState(() => readRecentSearches());
  const [searchState, setSearchState] = useState({
    status: query ? 'loading' : 'idle',
    error: '',
    results: [],
  });

  useEffect(() => {
    if (!query.trim()) {
      setSearchState({
        status: 'idle',
        error: '',
        results: [],
      });
      return;
    }

    const controller = new AbortController();

    async function loadResults() {
      setSearchState({
        status: 'loading',
        error: '',
        results: [],
      });

      try {
        const results = await searchShows(query, controller.signal);
        setSearchState({
          status: 'success',
          error: '',
          results,
        });
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        setSearchState({
          status: 'error',
          error: error.message,
          results: [],
        });
      }
    }

    loadResults();
    return () => controller.abort();
  }, [query]);

  function runSearch(nextQuery) {
    rememberSearch(nextQuery);
    setRecentSearches(readRecentSearches());
    setSearchParams({ q: nextQuery });
  }

  return (
    <section className="page page--search">
      <div className="search-hero">
        <SectionHeader
          eyebrow="Discover"
          title="Search the live TV graph"
          description="Query the TVMaze API, inspect details route-by-route, and save the titles worth revisiting."
        />
        <SearchBar initialValue={query} onSubmit={runSearch} />
      </div>

      <section className="search-tools">
        <article className="search-tools__panel">
          <p className="eyebrow">Suggested</p>
          <div className="search-chip-list">
            {SUGGESTED_SEARCHES.map((entry) => (
              <button key={entry} type="button" className="quick-chip" onClick={() => runSearch(entry)}>
                {entry}
              </button>
            ))}
          </div>
        </article>
        <article className="search-tools__panel">
          <p className="eyebrow">Recent</p>
          <div className="search-chip-list">
            {recentSearches.length ? (
              recentSearches.map((entry) => (
                <button key={entry} type="button" className="quick-chip" onClick={() => runSearch(entry)}>
                  {entry}
                </button>
              ))
            ) : (
              <p className="muted-copy">Your recent searches appear here after the first query.</p>
            )}
          </div>
        </article>
      </section>

      {searchState.status === 'idle' ? (
        <StatusPanel
          variant="default"
          title="Launch a search"
          message="Type a show title, a genre, or a mood to populate the discovery grid."
        />
      ) : null}

      {searchState.status === 'loading' ? <SkeletonRail count={8} layout="grid" /> : null}

      {searchState.status === 'error' ? (
        <StatusPanel
          variant="error"
          title="Search request failed"
          message={searchState.error}
          actionLabel="Try again"
          onAction={() => runSearch(query)}
        />
      ) : null}

      {searchState.status === 'success' && !searchState.results.length ? (
        <StatusPanel
          variant="empty"
          title="No matching shows"
          message={`No TVMaze results matched "${query}". Try a shorter title or broader keyword.`}
        />
      ) : null}

      {searchState.status === 'success' && searchState.results.length ? (
        <section className="content-section">
          <SectionHeader
            eyebrow="Results"
            title={`${searchState.results.length} matches for "${query}"`}
            description="Every card is route-linked, favoritable, and built from live external data."
          />
          <ShowGrid shows={searchState.results} />
        </section>
      ) : null}
    </section>
  );
}
