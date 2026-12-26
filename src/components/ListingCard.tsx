import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { SafeImage } from './SafeImage';

interface ListingCardProps {
  listingId?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  title: string;
  titleRight?: string;
  subtitle: string;
  footerLeft: string;
  footerLeftTone?: 'default' | 'primary';
  actionLabel?: string;
  headingTag?: 'h2' | 'h3';
  onClick: () => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listingId,
  image,
  imageAlt,
  imagePosition,
  title,
  titleRight,
  subtitle,
  footerLeft,
  footerLeftTone = 'default',
  actionLabel = 'View details',
  headingTag = 'h2',
  onClick,
}) => {
  const Heading = headingTag;
  const { isSaved, toggleSave } = useTrip();
  const saved = listingId ? isSaved(listingId) : false;

  return (
    <article
      onClick={onClick}
      className="group listing-card-elevated flex flex-col h-full bg-surface-card border border-outline-variant rounded-lg overflow-hidden transition-all duration-350 ease-out hover:border-primary/45 hover:-translate-y-1.5 active:translate-y-0 active:scale-[0.99] cursor-pointer"
    >
      <div className="relative overflow-hidden bg-surface-container-low aspect-[16/10]">
        <SafeImage
          src={image}
          alt={imageAlt}
          objectPosition={imagePosition}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A1417]/75 via-transparent to-transparent pointer-events-none"
        />
        {listingId && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSave(listingId, title);
            }}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${title} from My Trip` : `Save ${title} to My Trip`}
            title={saved ? 'Saved in My Trip' : 'Save to My Trip'}
            className={`btn-smooth absolute top-3 left-3 inline-flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-md border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              saved
                ? 'bg-[#0A1417]/80 border-[#76E6C6]/70 text-[#76E6C6]'
                : 'bg-[#0A1417]/60 border-white/20 text-[#F2F7F6] hover:border-[#76E6C6]/60 hover:text-[#76E6C6]'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-200 ${
                saved ? 'fill-[#76E6C6] scale-110' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        )}
        {titleRight && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0A1417]/75 backdrop-blur-md border border-white/15 font-label text-[12px] font-medium text-[#F5B971] tabular-nums">
            {titleRight}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 justify-between p-gutter-md gap-gutter-sm">
        <div>
          <Heading className="font-headline text-headline-md text-on-surface transition-colors duration-200 group-hover:text-primary">
            {title}
          </Heading>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant gap-gutter-sm">
          <span
            className={`font-label tabular-nums ${
              footerLeftTone === 'primary'
                ? 'text-label-sm text-primary'
                : 'text-label-lg text-on-surface'
            }`}
          >
            {footerLeft}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="btn-smooth inline-flex items-center gap-1.5 min-h-[40px] font-label text-label-lg text-primary hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
};
