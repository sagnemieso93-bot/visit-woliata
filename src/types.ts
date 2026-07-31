export interface Destination {
  id: string;
  name: string;
  category: 'Nature & Waterfalls' | 'Mountains & Trails' | 'Heritage & Caves' | 'Wellness & Springs' | 'Culture';
  tagline: string;
  description: string;
  image: string;
  rating: number;
  reviewsCount: number;
  location: string;
  highlights: string[];
}

export interface RouteDestination {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  span?: string; // CSS grid span
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Hotel' | 'Resort' | 'Lodge' | 'Guest House';
  location: string;
  priceUSD: number;
  priceETB: number;
  rating: number;
  reviewsCount: number;
  image: string;
  amenities: string[];
  featured?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  priceUSD: number;
  priceETB: number;
}

export interface HeritageSite {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  type: 'Cultural' | 'Natural' | 'Archaeological';
}

export interface TravelTip {
  id: string;
  icon: string;
  title: string;
  summary: string;
  detail: string;
}

export type Currency = 'USD' | 'ETB';
