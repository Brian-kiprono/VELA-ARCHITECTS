import React, { useState } from 'react';
import { isSafeUrl } from '../../utils/security';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Architectural Study',
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}) => {
  const [failed, setFailed] = useState(false);
  const safeSrc = isSafeUrl(src) ? src : '';

  if (failed || !safeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE6DD] to-[#D9D3C7] text-[#141413]/75 p-6 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-60"
        >
          <path d="M8 50C13 26 26 12 52 12C41 22 33 35 30 52H8Z" stroke="#141413" strokeWidth="1.5" />
          <path d="M34 52C37 37 44 26 57 19C53 34 49 44 48 52H34Z" stroke="#1C3D6E" strokeWidth="1.5" />
        </svg>
        <span className="font-display text-lg font-medium text-[#141413]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#5C5953] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      width={width}
      height={height}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
