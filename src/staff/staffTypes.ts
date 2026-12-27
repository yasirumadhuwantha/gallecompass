import { Itinerary, Listing, MapPin } from '../types';

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export type EnquiryPriority = 'normal' | 'urgent';

export interface StaffEnquiry {
  id: string;
  visitorName: string;
  visitorEmail: string;
  topic: string;
  subject: string;
  message: string;
  relatedListingId?: string;
  status: EnquiryStatus;
  priority: EnquiryPriority;
  staffNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface StaffTask {
  id: string;
  title: string;
  category: 'listing' | 'enquiry' | 'operations';
  done: boolean;
  dueLabel: string;
}

export interface StaffWorkspaceData {
  version: number;
  lastSavedAt: string;
  staffName: string;
  listings: Listing[];
  itineraries: Itinerary[];
  pins: MapPin[];
  enquiries: StaffEnquiry[];
  tasks: StaffTask[];
}

export type StaffSection =
  | 'dashboard'
  | 'listings'
  | 'itineraries'
  | 'enquiries'
  | 'map'
  | 'settings';
