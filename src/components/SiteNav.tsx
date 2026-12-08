import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useGoToSection } from '../hooks/useGoToSection';
import { scrollToTop } from '../utils/scroll';

type SiteNavProps = {
  className?: string;
  onNavigate?: () => void;
};

export function SiteNav({ className, onNavigate }: SiteNavProps) {
  const location = useLocation();
  const goToSection = useGoToSection();

  return (
    <ul className={className}>
      {siteConfig.navigation.map((item) => {
        const current =
          !item.sectionId &&
          (item.to === '/'
            ? location.pathname === '/'
            : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`));

        return (
          <li key={item.label}>
            <Link
              to={item.to}
              aria-current={current ? 'page' : undefined}
              onClick={(event) => {
                onNavigate?.();
                if (item.sectionId) {
                  event.preventDefault();
                  window.requestAnimationFrame(() => goToSection(item.sectionId as string));
                  return;
                }
                if (location.pathname === item.to) {
                  event.preventDefault();
                  scrollToTop();
                }
              }}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
