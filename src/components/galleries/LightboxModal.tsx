import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectGalleryPlate } from '../../data/projects';
import { ResilientImage } from '../ui/ResilientImage';

interface LightboxModalProps {
  plates: ProjectGalleryPlate[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  plates,
  activeIndex,
  onClose,
  onSelect,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && plates.length > 1) {
        onSelect((activeIndex + 1) % plates.length);
      } else if (e.key === 'ArrowLeft' && plates.length > 1) {
        onSelect((activeIndex - 1 + plates.length) % plates.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onClose, onSelect, plates.length]);

  if (activeIndex === null || !plates[activeIndex]) return null;
  const current = plates[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural gallery viewer"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141413]/96 text-[#F6F4EF] p-4 sm:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono-tech text-xs text-[#B8B3A8]">
          PLATE {String(activeIndex + 1).padStart(2, '0')} / {String(plates.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery viewer"
          className="inline-flex items-center justify-center w-11 h-11 text-[#F6F4EF] bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Plate */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        {plates.length > 1 && (
          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + plates.length) % plates.length)}
            aria-label="Previous architectural plate"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 bg-white/10 hover:bg-white/20 text-[#F6F4EF] transition-colors shrink-0"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
        )}

        <figure className="max-h-full max-w-5xl w-full flex flex-col items-center">
          <ResilientImage
            src={current.src}
            alt={current.alt}
            fallbackTitle={current.caption}
            loading="eager"
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
          <figcaption className="mt-4 text-center text-sm text-[#B8B3A8]">
            {current.caption}
          </figcaption>
        </figure>

        {plates.length > 1 && (
          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % plates.length)}
            aria-label="Next architectural plate"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 bg-white/10 hover:bg-white/20 text-[#F6F4EF] transition-colors shrink-0"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Mobile Prev/Next controls */}
      {plates.length > 1 && (
        <div className="flex sm:hidden items-center justify-center gap-4 pb-2">
          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + plates.length) % plates.length)}
            aria-label="Previous plate"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 text-xs font-medium"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous
          </button>
          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % plates.length)}
            aria-label="Next plate"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 text-xs font-medium"
          >
            Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};
