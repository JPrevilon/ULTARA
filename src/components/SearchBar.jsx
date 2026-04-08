import { useEffect, useState } from 'react';

export default function SearchBar({
  initialValue = '',
  onSubmit,
  size = 'hero',
}) {
  const [query, setQuery] = useState(initialValue);
  const [error, setError] = useState('');

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError('Enter a show title to begin.');
      return;
    }

    setError('');
    onSubmit(trimmedQuery);
  }

  return (
    <form
      className={`searchbar searchbar--${size}`}
      onSubmit={handleSubmit}
      role="search"
    >
      <label className="visually-hidden" htmlFor={`ultara-search-${size}`}>
        Search for a TV show
      </label>
      <div className="searchbar__input-shell">
        <span className="searchbar__label" aria-hidden="true">
          Signal
        </span>
        <input
          id={`ultara-search-${size}`}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search series, cast favorites, or networks"
          autoComplete="off"
        />
        <button type="submit" className="button button--primary">
          {size === 'compact' ? 'Scan' : 'Search'}
        </button>
      </div>
      {error ? <p className="searchbar__error">{error}</p> : null}
    </form>
  );
}
