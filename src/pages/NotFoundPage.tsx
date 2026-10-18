import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenLayout } from '../components/ScreenLayout';
import { NAV_ITEMS } from '../data/nav';
import './NotFoundPage.css';

export function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found | Pillars of Hope';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <ScreenLayout>
      <section className="not-found">
        <div className="container not-found-container">
          <p className="kicker">404</p>
          <h1 className="section-title">Page not found</h1>
          <p className="section-lead">
            That address is not part of Pillars of Hope. The page may have moved, or the link may be mistyped.
          </p>
          <PrimaryButton to="/">Back to home</PrimaryButton>
          <nav className="not-found-links" aria-label="Site pages">
            {NAV_ITEMS.filter((item) => item.to !== '/').map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </ScreenLayout>
  );
}
