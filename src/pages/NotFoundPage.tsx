import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(`Страница не найдена — ${siteConfig.brand}`, siteConfig.description);

  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Такая страница не найдена</h1>
        <p className="section-lead">Проверьте адрес или вернитесь на главную.</p>
        <div className="button-row">
          <Link className="btn btn-primary" to="/">
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
}
