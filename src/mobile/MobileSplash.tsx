import { useEffect } from 'react';
import { GalleLogo } from '../components/GalleLogo';

interface MobileSplashProps {
  onFinish: () => void;
}

export function MobileSplash({ onFinish }: MobileSplashProps) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 1400);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface px-6 text-center text-on-surface">
      <div className="flex flex-col items-center gap-4">
        <GalleLogo className="h-20 w-20" />
        <div>
          <h1 className="text-2xl font-bold tracking-[0.18em] uppercase text-on-surface">
            Galle Compass
          </h1>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] uppercase text-primary">
            Coastal Heritage Guide
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-2.5">
        <div className="w-40 overflow-hidden rounded-full bg-surface-container h-1.5">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
        </div>
        <span className="text-[11px] text-on-surface-variant">
          Preparing offline fort map...
        </span>
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="mt-5 text-xs font-medium text-on-surface-variant hover:text-primary cursor-pointer"
      >
        Tap to continue
      </button>

      <div className="absolute bottom-6 text-[10px] font-semibold tracking-[0.22em] uppercase text-on-surface-variant">
        Galle Fort · Sri Lanka
      </div>
    </div>
  );
}
