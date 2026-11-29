import React from 'react';

interface StudioLogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: 'dark' | 'light';
}

export const StudioLogo: React.FC<StudioLogoProps> = ({
  className = '',
  showWordmark = true,
  tone = 'dark',
}) => {
  const primaryFill = tone === 'dark' ? '#141413' : '#F6F4EF';
  const accentFill = tone === 'dark' ? '#1C3D6E' : '#D4C5A9';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8 50C13 26 26 12 52 12C41 22 33 35 30 52H8Z"
          fill={primaryFill}
        />
        <path
          d="M34 52C37 37 44 26 57 19C53 34 49 44 48 52H34Z"
          fill={accentFill}
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-xl sm:text-[22px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 ${
            tone === 'dark' ? 'text-[#141413]' : 'text-[#F6F4EF]'
          }`}
        >
          VELA ARCHITECTS
        </span>
      )}
    </span>
  );
};
