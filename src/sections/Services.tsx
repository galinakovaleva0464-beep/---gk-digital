import { AppWindow, Bot, PanelsTopLeft, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { services } from '../data/services';

const icons: Record<string, ReactNode> = {
  'ai-assistants': <Bot size={22} strokeWidth={1.75} aria-hidden="true" />,
  websites: <PanelsTopLeft size={22} strokeWidth={1.75} aria-hidden="true" />,
  'web-apps': <AppWindow size={22} strokeWidth={1.75} aria-hidden="true" />,
  automation: <Workflow size={22} strokeWidth={1.75} aria-hidden="true" />,
};

export function Services() {
  return (
    <section className="section section-band" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Услуги</p>
          <h2 id="services-title">Чем могу быть полезна</h2>
          <p className="section-lead">Четыре направления. Стоимость обсуждается по задаче и пока на сайте не указана.</p>
        </div>
        <ul className="service-grid">
          {services.map((service, index) => (
            <li key={service.id} className="service-card">
              <p className="service-index">{String(index + 1).padStart(2, '0')}</p>
              <div className="service-title-row">
                {icons[service.id]}
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              {service.price ? <p className="service-price">{service.price}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
