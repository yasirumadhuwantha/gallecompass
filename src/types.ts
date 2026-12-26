export type RoutePath =
  | { page: 'home'; scrollToMap?: boolean }
  | { page: 'stays'; initialQuery?: string }
  | { page: 'attractions'; initialQuery?: string }
  | { page: 'dining'; initialQuery?: string }
  | { page: 'listing'; id: string }
  | { page: 'contact'; prefillTopic?: string; prefillSubject?: string };

export type ListingCategory = 'stays' | 'attractions' | 'dining';

export type ArrivalModeId = 'train' | 'road' | 'local';

export interface ArrivalMode {
  id: ArrivalModeId;
  label: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  attribution: string;
  objectPosition?: string;
}

export interface ListingFact {
  label: string;
  value: string;
  accent?: 'default' | 'primary';
}

export interface Listing {
  id: string;
  category: ListingCategory;
  name: string;
  subtitle: string;
  locationLabel: string;
  streetAddress: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  primaryMeta: string;
  footerLeft: string;
  rating?: number;
  reviewCount?: number;
  featuredOnHome?: boolean;
  mapQuery: string;
  lat: number;
  lng: number;
  // Filter fields for Stays
  stars?: number;
  stayPriceTier?: 'mid' | 'boutique' | 'luxury';
  facilities?: ('pool' | 'wifi' | 'transfer' | 'beach')[];
  // Filter fields for Attractions
  attractionType?: 'heritage' | 'museum' | 'beach' | 'viewpoint';
  fee?: 'free' | 'paid';
  openNow?: boolean;
  // Filter fields for Dining
  cuisine?: 'srilankan' | 'cafe' | 'street';
  diningPrice?: 'low' | 'mid' | 'high';
  diningHours?: 'morning' | 'lunch' | 'evening';
  diets?: ('vegetarian' | 'halal' | 'vegan')[];
  // Detail View data
  about: string;
  facts: ListingFact[];
  gallery: GalleryItem[];
  routeDistance: string;
  review: {
    rating: string;
    quote: string;
    author: string;
  };
  enquiryTopic: string;
}

export interface MapPin {
  id: string;
  number: number;
  label: string;
  title: string;
  meta: string;
  description: string;
  listingId: string;
  mapQuery: string;
  lat: number;
  lng: number;
  zoom?: number;
  color: string;
}

export type TripDay = 1 | 2;

export interface TripItem {
  id: string;
  day: TripDay;
}

export interface Itinerary {
  id: string;
  title: string;
  duration: string;
  distance: string;
  summary: string;
  image: string;
  imageAlt: string;
  stopIds: string[];
  accentTag: string;
}

export type SortOption = 'featured' | 'rating' | 'price-asc' | 'distance';
