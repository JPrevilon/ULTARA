import { Link } from 'react-router-dom';
import { formatGenres, formatNetworkName, formatPremiered, getShowImage, getSignalScore, stripHtml } from '../lib/formatters';
import { useFavorites } from '../context/FavoritesContext';

export default function HeroSpotlight({ show, stats }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!show) {
    return (
      <section className="hero-spotlight hero-spotlight--empty">
        <div className="hero-spotlight__copy">
          <p className="eyebrow">Signal Locked</p>
          <h1>Live show data. Premium discovery feel.</h1>
          <p>
            Ultara blends TVMaze&apos;s real-time catalog with a cinematic,
            high-contrast interface built for quick exploration and polished demos.
          </p>
          <div className="hero-spotlight__actions">
            <Link className="button button--primary" to="/search">
              Start scanning
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isSaved = isFavorite(show.id);

  return (
    <section className="hero-spotlight">
      <div className="hero-spotlight__backdrop">
        {show.image ? (
          <img src={getShowImage(show, 'original')} alt={show.name} />
        ) : (
          <div className="media-fallback">
            <span>{show.name.slice(0, 2)}</span>
          </div>
        )}
      </div>
      <div className="hero-spotlight__content">
        <div className="hero-spotlight__copy">
          <p className="eyebrow">Tonight&apos;s Spotlight</p>
          <h1>{show.name}</h1>
          <p className="hero-spotlight__summary">
            {stripHtml(show.summary) || 'No summary was provided for this title.'}
          </p>
          <div className="hero-spotlight__meta">
            <span>{formatGenres(show.genres)}</span>
            <span>{formatNetworkName(show)}</span>
            <span>{formatPremiered(show.premiered)}</span>
            <span>Signal {getSignalScore(show)}</span>
          </div>
          <div className="hero-spotlight__actions">
            <Link className="button button--primary" to={`/shows/${show.id}`}>
              Open dossier
            </Link>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => toggleFavorite(show)}
            >
              {isSaved ? 'Stored in Vault' : 'Save to Vault'}
            </button>
          </div>
        </div>
        <div className="hero-spotlight__stats">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <p className="stat-card__label">{stat.label}</p>
              <p className="stat-card__value">{stat.value}</p>
              <p className="stat-card__detail">{stat.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
