import { useEffect, useMemo, useState } from 'react';
import { formatDateLabel, groupEpisodesBySeason, stripHtml } from '../lib/formatters';
import StatusPanel from './StatusPanel';

export default function EpisodeBrowser({ episodes }) {
  const episodesBySeason = useMemo(
    () => groupEpisodesBySeason(episodes ?? []),
    [episodes],
  );
  const seasons = Object.keys(episodesBySeason);
  const [selectedSeason, setSelectedSeason] = useState(seasons[0] ?? '');

  useEffect(() => {
    setSelectedSeason(seasons[0] ?? '');
  }, [episodes, seasons]);

  if (!episodes?.length) {
    return (
      <StatusPanel
        variant="empty"
        title="Episode manifests unavailable"
        message="TVMaze does not have episode data for this show yet."
        compact
      />
    );
  }

  return (
    <section className="episode-browser">
      <div className="episode-browser__controls">
        <div>
          <p className="eyebrow">Season Index</p>
          <h3>Browse every episode</h3>
        </div>
        <div className="season-pills" aria-label="Select a season">
          {seasons.map((season) => (
            <button
              type="button"
              className={`season-pill ${selectedSeason === season ? 'season-pill--active' : ''}`}
              key={season}
              onClick={() => setSelectedSeason(season)}
            >
              Season {season}
            </button>
          ))}
        </div>
      </div>

      <div className="episode-list">
        {episodesBySeason[selectedSeason]?.map((episode) => (
          <article className="episode-card" key={episode.id}>
            <div className="episode-card__heading">
              <div>
                <p className="episode-card__code">
                  S{String(episode.season).padStart(2, '0')}E{String(episode.number).padStart(2, '0')}
                </p>
                <h4>{episode.name}</h4>
              </div>
              <p className="episode-card__date">
                {formatDateLabel(episode.airdate)}
              </p>
            </div>
            <p className="episode-card__summary">
              {stripHtml(episode.summary) || 'Synopsis unavailable.'}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
