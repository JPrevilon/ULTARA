import { getShowImage } from '../lib/formatters';
import StatusPanel from './StatusPanel';

export default function CastStrip({ cast }) {
  if (!cast?.length) {
    return (
      <StatusPanel
        variant="empty"
        title="Cast details unavailable"
        message="TVMaze does not list cast information for this show yet."
        compact
      />
    );
  }

  return (
    <div className="cast-strip">
      {cast.map((entry) => {
        const performer = entry.person;
        const character = entry.character;

        return (
          <article className="cast-card" key={`${performer?.id ?? entry.id}-${character?.id ?? 'role'}`}>
            <div className="cast-card__image">
              {performer?.image ? (
                <img
                  src={getShowImage(performer)}
                  alt={performer.name}
                  loading="lazy"
                />
              ) : (
                <div className="media-fallback media-fallback--small">
                  <span>{performer?.name?.slice(0, 2) ?? 'TV'}</span>
                </div>
              )}
            </div>
            <div className="cast-card__body">
              <p className="cast-card__name">{performer?.name ?? 'Unknown performer'}</p>
              <p className="cast-card__role">{character?.name ?? 'Role not listed'}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
