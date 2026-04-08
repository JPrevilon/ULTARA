import ShowCard from './ShowCard';

export default function ShowGrid({ shows, layout = 'grid' }) {
  return (
    <div className={`show-grid show-grid--${layout}`}>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} layout={layout} />
      ))}
    </div>
  );
}
