import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Ultara | Not Found');

  return (
    <section className="page page--not-found">
      <div className="not-found-panel">
        <p className="eyebrow">404</p>
        <h1>That signal drifted off the grid.</h1>
        <p>
          The page you requested does not exist in Ultara. Jump back home or launch a fresh search.
        </p>
        <div className="not-found-panel__actions">
          <Link className="button button--primary" to="/">
            Return home
          </Link>
          <Link className="button button--secondary" to="/search">
            Open Discover
          </Link>
        </div>
      </div>
    </section>
  );
}
