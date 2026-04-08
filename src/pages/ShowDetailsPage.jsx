import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getShowDetails } from '../api/tvmaze';
import CastStrip from '../components/CastStrip';
import EpisodeBrowser from '../components/EpisodeBrowser';
import SkeletonRail from '../components/SkeletonRail';
import StatusPanel from '../components/StatusPanel';
import { useFavorites } from '../context/FavoritesContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import {
  formatGenres,
  formatNetworkName,
  formatPremiered,
  formatRuntime,
  getShowImage,
  getSignalScore,
  stripHtml,
} from '../lib/formatters';

function DetailHeroSkeleton() {
  return (
    <section className="detail-shell detail-shell--loading">
      <div className="detail-shell__hero detail-shell__hero--loading" />
      <div className="detail-shell__content">
        <SkeletonRail count={3} layout="rail" />
      </div>
    </section>
  );
}

export default function ShowDetailsPage() {
  const { showId } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [detailState, setDetailState] = useState({
    status: 'loading',
    error: '',
    show: null,
  });
  useDocumentTitle(
    detailState.show ? `Ultara | ${detailState.show.name}` : 'Ultara | Show Details',
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadShow() {
      setDetailState({
        status: 'loading',
        error: '',
        show: null,
      });

      try {
        const show = await getShowDetails(showId, controller.signal);
        setDetailState({
          status: 'success',
          error: '',
          show,
        });
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        setDetailState({
          status: 'error',
          error: error.message,
          show: null,
        });
      }
    }

    loadShow();
    return () => controller.abort();
  }, [showId]);

  if (detailState.status === 'loading') {
    return <DetailHeroSkeleton />;
  }

  if (detailState.status === 'error' || !detailState.show) {
    return (
      <StatusPanel
        variant="error"
        title="Show dossier unavailable"
        message={detailState.error || 'We could not load this show right now.'}
      />
    );
  }

  const show = detailState.show;
  const cast = show._embedded?.cast ?? [];
  const episodes = show._embedded?.episodes ?? [];
  const isSaved = isFavorite(show.id);

  return (
    <section className="page page--details">
      <section className="detail-shell">
        <div className="detail-shell__hero">
          <div className="detail-shell__backdrop">
            {show.image ? (
              <img src={getShowImage(show, 'original')} alt={show.name} />
            ) : (
              <div className="media-fallback">
                <span>{show.name.slice(0, 2)}</span>
              </div>
            )}
          </div>

          <div className="detail-shell__headline">
            <Link className="detail-shell__back-link" to="/search">
              Back to Discover
            </Link>
            <p className="eyebrow">Show dossier</p>
            <h1>{show.name}</h1>
            <p className="detail-shell__summary">
              {stripHtml(show.summary) || 'TVMaze did not provide a summary for this title.'}
            </p>
            <div className="detail-shell__chips">
              <span className="detail-chip">Signal {getSignalScore(show)}</span>
              <span className="detail-chip">{formatGenres(show.genres)}</span>
              <span className="detail-chip">{formatNetworkName(show)}</span>
              <span className="detail-chip">{formatPremiered(show.premiered)}</span>
            </div>
            <div className="detail-shell__actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => toggleFavorite(show)}
              >
                {isSaved ? 'Remove from Vault' : 'Save to Vault'}
              </button>
              {show.officialSite ? (
                <a
                  className="button button--secondary"
                  href={show.officialSite}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official site
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="detail-shell__content">
          <section className="detail-metadata">
            <article className="metadata-card">
              <p className="eyebrow">Release</p>
              <h3>{formatPremiered(show.premiered)}</h3>
              <p>Premiered date recorded in TVMaze.</p>
            </article>
            <article className="metadata-card">
              <p className="eyebrow">Runtime</p>
              <h3>{formatRuntime(show.runtime)}</h3>
              <p>{show.status || 'Status unavailable'}</p>
            </article>
            <article className="metadata-card">
              <p className="eyebrow">Language</p>
              <h3>{show.language || 'Unknown'}</h3>
              <p>{formatNetworkName(show)}</p>
            </article>
            <article className="metadata-card">
              <p className="eyebrow">Schedule</p>
              <h3>{show.schedule?.time || 'TBA'}</h3>
              <p>{show.schedule?.days?.join(', ') || 'Schedule unavailable'}</p>
            </article>
          </section>

          <section className="content-section">
            <div className="detail-section-heading">
              <div>
                <p className="eyebrow">Cast</p>
                <h2>On-screen lineup</h2>
              </div>
            </div>
            <CastStrip cast={cast} />
          </section>

          <section className="content-section">
            <EpisodeBrowser episodes={episodes} />
          </section>
        </div>
      </section>
    </section>
  );
}
