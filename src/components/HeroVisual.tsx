import { useRef, type PointerEvent } from 'react';
import { asset } from '../utils/asset';

export function HeroVisual() {
  const visualRef = useRef<HTMLDivElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = visualRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--shift-x', `${(x * 12).toFixed(2)}px`);
    node.style.setProperty('--shift-y', `${(y * 8).toFixed(2)}px`);
    node.style.setProperty('--sway', `${(x * 2).toFixed(2)}deg`);
  }

  function onPointerLeave() {
    const node = visualRef.current;
    if (!node) return;
    node.style.setProperty('--shift-x', '0px');
    node.style.setProperty('--shift-y', '0px');
    node.style.setProperty('--sway', '0deg');
  }

  return (
    <div
      className="hero-visual"
      aria-hidden="true"
      ref={visualRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="hero-glow" />
      <div className="hero-parallax">
        <div className="hero-float">
          <picture>
            <source srcSet={asset('images/hero/orbit-visual.webp')} type="image/webp" />
            <img
              className="hero-art"
              src={asset('images/hero/orbit-visual.png')}
              alt=""
              width={1254}
              height={1254}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>
    </div>
  );
}
