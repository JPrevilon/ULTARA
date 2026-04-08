export default function StatusPanel({
  title,
  message,
  actionLabel,
  onAction,
  variant = 'default',
  compact = false,
}) {
  const role = variant === 'error' ? 'alert' : 'status';

  return (
    <section
      className={`status-panel status-panel--${variant} ${compact ? 'status-panel--compact' : ''}`}
      role={role}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
    >
      <div>
        <p className="eyebrow">Status</p>
        <h2>{title}</h2>
        <p>{message}</p>
      </div>
      {actionLabel && onAction ? (
        <button type="button" className="button button--secondary" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
}
