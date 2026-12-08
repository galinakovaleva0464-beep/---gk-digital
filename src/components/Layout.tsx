import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.key, location.state]);

  return (
    <div className="site">
      <a
        className="skip-link"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          const content = document.getElementById('content');
          content?.focus();
          content?.scrollIntoView();
        }}
      >
        К содержанию
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
