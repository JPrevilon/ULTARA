import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCuratedRail, getDailySchedule } from '../api/tvmaze';
import HeroSpotlight from '../components/HeroSpotlight';
import SectionHeader from '../components/SectionHeader';
import ShowRail from '../components/ShowRail';
import SkeletonRail from '../components/SkeletonRail';
import StatusPanel from '../components/StatusPanel';
import { useFavorites } from '../context/FavoritesContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { dedupeShows } from '../lib/formatters';
import { rememberSearch } from '../lib/storage';

const QUICK_FILTERS = ['Succession', 'Comedy', 'Sci-Fi', 'Thriller', 'Animation'];

function selectSpotlight(scheduleShows, curatedShows) {
  const pool = [...scheduleShows, ...curatedShows];

  return (
    pool
      .filter((show) => show.image)
      .sort((left, right) => (right.rating?.average ?? 0) - (left.rating?.average ?? 0))[0] ??
    pool[0] ??
    null
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { favoritesCount } = useFavorites();
  useDocumentTitle('Ultara | Home');
  const [homeState, setHomeState] = useState({
    status: 'loading',
    error: '',
    spotlight: null,
    schedule: [],
    rails: [],
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadHome() {
      setHomeState((current) => ({ ...current, status: 'loading', error: '' }));

      try {
        // Blend one truly live row with a few search-curated rows so the home page
        // feels rich on every visit without depending on a single endpoint.
        const [scheduleEntries, prestige, future, comfort] = await Promise.all([
          getDailySchedule({ signal: controller.signal }),
          getCuratedRail('prestige drama', controller.signal),
          getCuratedRail('science fiction', controller.signal),
          getCuratedRail('comedy', controller.signal),
        ]);

        const scheduleShows = dedupeShows(scheduleEntries.map((entry) => entry.show)).slice(0, 10);
        const spotlight = selectSpotlight(scheduleShows, [...prestige, ...future, ...comfort]);

        setHomeState({
          status: 'success',
          error: '',
          spotlight,
          schedule: scheduleShows,
          rails: [
            {
              id: 'tonight',
              eyebrow: 'Live Schedule',
              title: 'Tonight in the U.S.',
              description: 'A real-time row built from TVMaze schedule data.',
              shows: scheduleShows,
            },
            {
              id: 'prestige',
              eyebrow: 'Curated',
              title: 'Prestige orbit',
              description: 'High-signal drama and prestige storytelling for the premium browse mood.',
              shows: prestige,
            },
            {
              id: 'future',
              eyebrow: 'Curated',
              title: 'Future frequencies',
              description: 'Science fiction, mystery, and genre worlds that fit Ultara&apos;s darker tone.',
              shows: future,
            },
            {
              id: 'comfort',
              eyebrow: 'Curated',
              title: 'Comfort replays',
              description: 'Lighter titles for contrast and better browsing variety.',
              shows: comfort,
            },
          ],
        });
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        setHomeState({
          status: 'error',
          error: error.message,
          spotlight: null,
          schedule: [],
          rails: [],
        });
      }
    }

    loadHome();
    return () => controller.abort();
  }, []);

  function handleQuickFilter(query) {
    rememberSearch(query);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  const stats = [
    {
      label: 'Live rows',
      value: `${homeState.rails.length || 4}`,
      detail: 'A blend of schedule data and curated search rails.',
    },
    {
      label: 'Tonight',
      value: `${homeState.schedule.length || 0}`,
      detail: 'Unique shows pulled from the U.S. daily schedule.',
    },
    {
      label: 'Vault',
      value: `${favoritesCount}`,
      detail: 'Your saved shortlist follows you across routes.',
    },
  ];

  return (
    <section className="page page--home">
      {homeState.status === 'loading' ? (
        <>
          <HeroSpotlight show={null} stats={stats} />
          <section className="quick-actions">
            {QUICK_FILTERS.map((filter) => (
              <button
                className="quick-chip"
                key={filter}
                type="button"
                onClick={() => handleQuickFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </section>
          <SkeletonRail count={4} layout="rail" />
          <SkeletonRail count={4} layout="rail" />
        </>
      ) : null}

      {homeState.status === 'error' ? (
        <StatusPanel
          variant="error"
          title="Home feed offline"
          message={homeState.error}
          actionLabel="Retry feed"
          onAction={() => window.location.reload()}
        />
      ) : null}

      {homeState.status === 'success' ? (
        <>
          <HeroSpotlight show={homeState.spotlight} stats={stats} />

          <section className="quick-actions">
            <div>
              <p className="eyebrow">Quick launch</p>
              <h2>Jump straight into a browse mode</h2>
            </div>
            <div className="quick-actions__chips">
              {QUICK_FILTERS.map((filter) => (
                <button
                  className="quick-chip"
                  key={filter}
                  type="button"
                  onClick={() => handleQuickFilter(filter)}
                >
                  {filter}
                </button>
              ))}
              <Link className="quick-chip quick-chip--link" to="/favorites">
                Open Vault
              </Link>
            </div>
          </section>

          {homeState.rails.map((rail) => (
            <section className="content-section" key={rail.id}>
              <SectionHeader
                eyebrow={rail.eyebrow}
                title={rail.title}
                description={rail.description}
              />
              {rail.shows.length ? (
                <ShowRail shows={rail.shows} />
              ) : (
                <StatusPanel
                  variant="empty"
                  title="This row is still calibrating"
                  message="TVMaze did not return enough data for this shelf yet."
                  compact
                />
              )}
            </section>
          ))}
        </>
      ) : null}
    </section>
  );
}
