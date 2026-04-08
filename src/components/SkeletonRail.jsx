export default function SkeletonRail({ count = 6, layout = 'rail' }) {
  return (
    <div className={`show-grid show-grid--${layout}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div className={`skeleton-card skeleton-card--${layout}`} key={index}>
          <div className="skeleton-card__image" />
          <div className="skeleton-card__line skeleton-card__line--large" />
          <div className="skeleton-card__line" />
          <div className="skeleton-card__line skeleton-card__line--short" />
        </div>
      ))}
    </div>
  );
}
