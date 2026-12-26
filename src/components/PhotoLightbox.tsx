import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';

interface PhotoLightboxProps {
  photos: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const total = photos.length;
  const current = photos[activeIndex] ?? photos[0];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, total, onClose, onChangeIndex]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery viewer"
      className="fixed inset-0 z-[70] bg-[#050C0F]/94 backdrop-blur-lg flex flex-col justify-between p-4 md:p-6 panel-enter"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-[#F2F7F6]">
        <span className="font-label text-[13px] font-medium tabular-nums px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen gallery"
          className="btn-smooth inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-label text-[13px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Close</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        onClick={onClose}
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
      >
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + total) % total);
            }}
            aria-label="Previous photo"
            className="btn-smooth absolute left-1 md:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0A1417]/75 hover:bg-[#0A1417] border border-white/20 text-[#F2F7F6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          onClick={(e) => e.stopPropagation()}
          style={{ objectPosition: current.objectPosition ?? 'center center' }}
          className="panel-enter max-h-[70vh] max-w-[92vw] w-auto h-auto object-contain rounded-xl border border-white/15 shadow-2xl"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % total);
            }}
            aria-label="Next photo"
            className="btn-smooth absolute right-1 md:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0A1417]/75 hover:bg-[#0A1417] border border-white/20 text-[#F2F7F6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="flex flex-col items-center gap-3">
        <div className="text-center max-w-2xl">
          <p className="font-body text-[14px] text-[#F2F7F6]">{current.caption}</p>
          <p className="font-mono text-[11.5px] text-[#9CB2AF] mt-0.5">
            {current.attribution} · Use ← / → keys or Esc to close
          </p>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2">
            {photos.map((photo, idx) => (
              <button
                key={photo.caption}
                type="button"
                aria-label={`View photo ${idx + 1}`}
                aria-pressed={idx === activeIndex}
                onClick={() => onChangeIndex(idx)}
                className={`btn-smooth w-16 h-11 rounded-md overflow-hidden cursor-pointer border-2 ${
                  idx === activeIndex
                    ? 'border-[#76E6C6] opacity-100 scale-105'
                    : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
