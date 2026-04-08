import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import { rememberSearch } from '../lib/storage';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { favoritesCount } = useFavorites();
  const searchValue = new URLSearchParams(location.search).get('q') ?? '';

  function handleSearch(query) {
    rememberSearch(query);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <header className="topbar">
      <div className="brand-lockup">
        <NavLink to="/" className="brand">
          <span className="brand__mark" aria-hidden="true" />
          <span>
            <strong>Ultara</strong>
            <small>Signal-grade TV discovery</small>
          </span>
        </NavLink>
      </div>

      <nav className="topnav" aria-label="Primary">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `topnav__link ${isActive ? 'active' : ''}`.trim()
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `topnav__link ${isActive ? 'active' : ''}`.trim()
          }
        >
          Discover
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `topnav__link topnav__link--vault ${isActive ? 'active' : ''}`.trim()
          }
        >
          Vault
          <span className="count-badge">{favoritesCount}</span>
        </NavLink>
      </nav>

      <div className="topbar__search">
        <SearchBar
          initialValue={location.pathname === '/search' ? searchValue : ''}
          onSubmit={handleSearch}
          size="compact"
        />
      </div>
    </header>
  );
}
