import ShowCard from './ShowCard';

export default function ShowRail({ shows }) {
  return (
    <div className="show-rail">
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} layout="rail" />
      ))}
    </div>
  );
}
