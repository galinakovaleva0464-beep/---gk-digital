import { useState } from 'react';
import { asset } from '../utils/asset';

type ProjectCoverProps = {
  src: string;
  alt: string;
  variant?: 'card' | 'case';
};

export function ProjectCover({ src, alt, variant = 'card' }: ProjectCoverProps) {
  const [failed, setFailed] = useState(src.trim().length === 0);

  return (
    <div className={variant === 'case' ? 'project-frame project-frame-case' : 'project-frame'}>
      {failed ? (
        <CoverFallback label={alt} />
      ) : (
        <img
          src={asset(src)}
          alt={alt}
          width={variant === 'case' ? 1200 : 800}
          height={variant === 'case' ? 675 : 500}
          loading={variant === 'case' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function CoverFallback({ label }: { label: string }) {
  return (
    <svg className="cover-fallback" viewBox="0 0 800 500" role="img" aria-label={label}>
      <rect width="800" height="500" fill="#E8E1F0" />
      <circle cx="250" cy="250" r="120" fill="none" stroke="#9380B6" strokeWidth="10" />
      <circle cx="470" cy="230" r="70" fill="#51416E" />
      <path d="M90 390 C 220 300, 380 420, 700 250" fill="none" stroke="#51416E" strokeWidth="6" />
      <text x="64" y="86" fill="#51416E" fontFamily="Georgia, serif" fontSize="28">
        GK
      </text>
    </svg>
  );
}
