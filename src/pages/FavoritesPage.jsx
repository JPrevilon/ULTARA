import { Link, useNavigate } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import ShowGrid from '../components/ShowGrid';
import StatusPanel from '../components/StatusPanel';
import { useFavorites } from '../context/FavoritesContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { favorites, favoritesCount } = useFavorites();
  useDocumentTitle(`Ultara | Vault (${favoritesCount})`);

  return (
    <section className="page page--favorites">
      <SectionHeader
        eyebrow="Vault"
        title="Your saved dossiers"
        description="Store the shows you want to revisit and keep a clean shortlist for demo day."
      />

      <section className="vault-banner">
        <article className="vault-banner__panel">
          <p className="eyebrow">Saved shows</p>
          <h2>{favoritesCount}</h2>
          <p>Your personal shortlist stays on this device with localStorage.</p>
        </article>
        <article className="vault-banner__panel">
          <p className="eyebrow">Best use</p>
          <h2>Compare before presenting</h2>
          <p>Keep a few standout titles handy so navigation feels confident and intentional.</p>
        </article>
      </section>

      {favorites.length ? (
        <ShowGrid shows={favorites} />
      ) : (
        <StatusPanel
          variant="empty"
          title="Your Vault is empty"
          message="Save a few shows from Home or Discover so this space feels alive and useful."
          actionLabel="Explore shows"
          onAction={() => navigate('/search')}
        />
      )}

      {!favorites.length ? (
        <p className="page-note">
          Tip: saving titles gives you one more polished route, stronger state management, and a more product-like user flow.
        </p>
      ) : (
        <p className="page-note">
          Want more variety? Head to <Link to="/search">Discover</Link> and save a few different genres.
        </p>
      )}
    </section>
  );
}
