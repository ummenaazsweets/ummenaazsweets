import { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

export default function LogoMark({ className = 'h-12 w-auto', framed = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="h-11 w-11 rounded-full bg-gold-soft text-brand border border-gold/30 inline-flex items-center justify-center font-serif font-bold text-base shrink-0"
        aria-hidden="true"
      >
        UN
      </span>
    );
  }

  return (
    <span
      className={
        framed
          ? 'inline-flex items-center justify-center bg-white px-3 py-1.5 rounded-full border border-line shadow-xs shrink-0'
          : 'inline-flex items-center justify-center shrink-0'
      }
    >
      <picture className="inline-flex items-center">
        {BUSINESS_CONFIG.logoWebpPath && (
          <source srcSet={BUSINESS_CONFIG.logoWebpPath} type="image/webp" />
        )}
        <img
          src={BUSINESS_CONFIG.logoPath}
          alt={`${BUSINESS_CONFIG.displayName} logo`}
          width="240"
          height="125"
          decoding="async"
          onError={() => setFailed(true)}
          className={`${className} object-contain shrink-0`}
        />
      </picture>
    </span>
  );
}
