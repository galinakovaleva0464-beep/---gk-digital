import { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '../types/project';
import { asset } from '../utils/asset';

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const current = active === null ? null : images[active];

  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      openerRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((index) => (index === null ? index : (index + 1) % images.length));
      if (event.key === 'ArrowLeft') {
        setActive((index) => (index === null ? index : (index - 1 + images.length) % images.length));
      }
    }

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [images.length, open]);

  return (
    <>
      <div className="gallery">
        {images.map((image, index) => (
          <figure key={image.src} className="gallery-item">
            <button
              className="gallery-shot"
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActive(index);
              }}
            >
              <img src={asset(image.src)} alt={image.alt} loading="lazy" decoding="async" />
              <span className="visually-hidden">Увеличить изображение</span>
            </button>
            {image.caption ? <figcaption>{image.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
      {current && active !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby={titleId}>
          <button ref={closeRef} className="lightbox-close" type="button" onClick={() => setActive(null)}>
            <X size={20} aria-hidden="true" />
            Закрыть
          </button>
          <button
            className="lightbox-nav"
            type="button"
            aria-label="Предыдущее изображение"
            hidden={images.length < 2}
            onClick={() => setActive((index) => (index === null ? index : (index - 1 + images.length) % images.length))}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <figure className="lightbox-figure">
            <img src={asset(current.src)} alt={current.alt} />
            <figcaption id={titleId}>{current.caption || current.alt}</figcaption>
          </figure>
          <button
            className="lightbox-nav"
            type="button"
            aria-label="Следующее изображение"
            hidden={images.length < 2}
            onClick={() => setActive((index) => (index === null ? index : (index + 1) % images.length))}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </>
  );
}
