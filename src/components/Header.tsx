import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToTop } from '../utils/scroll';
import { SiteNav } from './SiteNav';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const firstLink = panel?.querySelector('a');
    if (firstLink instanceof HTMLElement) firstLink.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link
          to="/"
          className="logo"
          onClick={(event) => {
            setOpen(false);
            if (location.pathname === '/') {
              event.preventDefault();
              scrollToTop();
            }
          }}
        >
          <span className="logo-mark">GK</span>
          <span>DIGITAL</span>
        </Link>
        <nav className="nav-desktop" aria-label="Основная навигация">
          <SiteNav className="nav-list" />
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            <span className="visually-hidden">{open ? 'Закрыть меню' : 'Открыть меню'}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="mobile-panel" id="mobile-menu" ref={panelRef}>
          <nav className="container" aria-label="Мобильная навигация">
            <SiteNav className="nav-list nav-mobile" onNavigate={() => setOpen(false)} />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
