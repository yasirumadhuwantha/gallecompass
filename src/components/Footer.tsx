import React from 'react';
import { Compass } from 'lucide-react';
import { RoutePath } from '../types';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="site-footer border-t border-outline-variant text-on-surface mt-10">
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="group flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full text-left"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 border border-primary/35 text-primary transition-transform duration-500 group-hover:rotate-45">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline font-semibold text-[14px] tracking-[0.14em] uppercase">
              Galle Compass
            </span>
            <span className="text-[9.5px] tracking-[0.15em] text-on-surface-variant uppercase mt-0.5">
              Heritage · Coast · Culture
            </span>
          </span>
        </button>

        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'stays' })}
            className="font-body text-[13px] text-on-surface-variant hover:text-primary transition-colors min-h-[32px] inline-flex items-center cursor-pointer whitespace-nowrap"
          >
            Stays
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'attractions' })}
            className="font-body text-[13px] text-on-surface-variant hover:text-primary transition-colors min-h-[32px] inline-flex items-center cursor-pointer whitespace-nowrap"
          >
            Attractions
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'dining' })}
            className="font-body text-[13px] text-on-surface-variant hover:text-primary transition-colors min-h-[32px] inline-flex items-center cursor-pointer whitespace-nowrap"
          >
            Dining
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="font-body text-[13px] text-on-surface-variant hover:text-primary transition-colors min-h-[32px] inline-flex items-center cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
        </div>

        <span className="font-mono text-[12px] text-on-surface-variant tabular-nums whitespace-nowrap">
          Galle Fort, Sri Lanka · +94 91 223 4810
        </span>
      </div>
    </footer>
  );
};
