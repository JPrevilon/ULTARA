import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { formatGenres, formatNetworkName, formatPremiered, getShowImage, getSignalScore, stripHtml } from '../lib/formatters';

export default function ShowCard({ show, layout = 'grid' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(show.id);

  function handleFavorite(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(show);
  }

  return (
    <article className={`show-card show-card--${layout}`}>
      <Link className="show-card__link" to={`/shows/${show.id}`}>
        <div className="show-card__visual">
          {show.image ? (
            <img src={getShowImage(show)} alt={show.name} loading="lazy" />
          ) : (
            <div className="media-fallback">
              <span>{show.name.slice(0, 2)}</span>
            </div>
          )}
          <div className="show-card__overlay">
            <span className="show-card__signal">Signal {getSignalScore(show)}</span>
            <span className="show-card__network">{formatNetworkName(show)}</span>
          </div>
        </div>
        <div className="show-card__body">
          <div className="show-card__title-row">
            <h3>{show.name}</h3>
            <button
              type="button"
              className={`save-chip ${saved ? 'save-chip--active' : ''}`}
              onClick={handleFavorite}
              aria-label={saved ? `Remove ${show.name} from your Vault` : `Save ${show.name} to your Vault`}
            >
              {saved ? 'Saved' : 'Vault'}
            </button>
          </div>
          <p className="show-card__facts">
            {formatGenres(show.genres)} | {formatPremiered(show.premiered)}
          </p>
          <p className="show-card__summary">
            {stripHtml(show.summary) || 'A clean dossier is still loading for this show.'}
          </p>
        </div>
      </Link>
    </article>
  );
}
