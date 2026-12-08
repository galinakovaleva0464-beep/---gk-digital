import { AppWindow, Bot, PanelsTopLeft, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { services } from '../data/services';

const icons: Record<string, ReactNode> = {
  'ai-assistants': <Bot size={26} strokeWidth={1.5} aria-hidden="true" />,
  websites: <PanelsTopLeft size={26} strokeWidth={1.5} aria-hidden="true" />,
  'web-apps': <AppWindow size={26} strokeWidth={1.5} aria-hidden="true" />,
  automation: <Workflow size={26} strokeWidth={1.5} aria-hidden="true" />,
};

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Услуги</p>
          <h2 id="services-title">Чем могу быть полезна</h2>
          <p className="section-lead">Индивидуальные цифровые решения под задачи вашего бизнеса</p>
        </div>
        <ul className="service-list">
          {services.map((service, index) => (
            <li key={service.id} className={index === 0 ? 'service-row service-row-lead' : 'service-row'}>
              <p className="service-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </p>
              <div className="service-copy">
                <div className="service-title-row">
                  <span className="service-icon">{icons[service.id]}</span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.description}</p>
                {service.price ? <p className="service-price">{service.price}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
