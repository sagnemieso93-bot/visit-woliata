import React, { useState } from 'react';
import { Currency, Destination, RouteDestination, Accommodation, EventItem, HeritageSite } from './types';
import { WOLAITA_DESTINATIONS, ROUTE_DESTINATIONS, WOLAITA_ACCOMMODATIONS, UPCOMING_EVENTS, HERITAGE_SITES } from './data/wolaitaData';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PopularHotspots } from './components/PopularHotspots';
import { RouteDestinations } from './components/RouteDestinations';
import { BookingSection } from './components/BookingSection';
import { FeatureBadges } from './components/FeatureBadges';
import { HeritageHighlights } from './components/HeritageHighlights';
import { ExploreCollage } from './components/ExploreCollage';
import { UpcomingEvents } from './components/UpcomingEvents';
import { TravelTips } from './components/TravelTips';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { SearchModal } from './components/SearchModal';
import { DetailModal } from './components/DetailModal';
import { CodeDownloadModal } from './components/CodeDownloadModal';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCodeDownloadOpen, setIsCodeDownloadOpen] = useState(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState<Accommodation | EventItem | null>(null);
  const [selectedDetailItem, setSelectedDetailItem] = useState<Destination | HeritageSite | null>(null);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingWithItem = (item?: Accommodation | EventItem) => {
    if (item) {
      setSelectedBookingItem(item);
    } else {
      setSelectedBookingItem(null);
    }
    setIsBookingOpen(true);
  };

  const handleHeroSearch = (destinationQuery: string, categoryQuery: string) => {
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenBooking={() => handleOpenBookingWithItem()}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigate={handleNavigate}
        onOpenCodeDownload={() => setIsCodeDownloadOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner Slider + Search Bar + Wavy Topo Divider */}
        <Hero
          onSearch={handleHeroSearch}
          onExploreClick={() => handleNavigate('destinations')}
        />

        {/* Popular Tourist Hotspots Cards */}
        <PopularHotspots
          destinations={WOLAITA_DESTINATIONS}
          onSelectDestination={(dest) => setSelectedDetailItem(dest)}
        />

        {/* Route-Based Destinations Grid */}
        <RouteDestinations
          routes={ROUTE_DESTINATIONS}
          onSelectRoute={(route) => {
            const destMatch = WOLAITA_DESTINATIONS.find(d => d.name.toLowerCase().includes(route.title.toLowerCase().split(' ')[0]));
            if (destMatch) {
              setSelectedDetailItem(destMatch);
            } else {
              handleNavigate('destinations');
            }
          }}
        />

        {/* "LET'S GET YOU BOOKED" Hotels & Accommodations */}
        <BookingSection
          accommodations={WOLAITA_ACCOMMODATIONS}
          currency={currency}
          onBookItem={(hotel) => handleOpenBookingWithItem(hotel)}
        />

        {/* Feature Highlights Badges */}
        <FeatureBadges />

        {/* UNESCO / Priceless Cultural & Natural Heritage */}
        <HeritageHighlights
          onSelectSite={(site) => setSelectedDetailItem(site)}
        />

        {/* "LET'S EXPLORE WOLAITA" Tilted Banner Collage */}
        <ExploreCollage
          onDiscoverClick={() => handleNavigate('destinations')}
        />

        {/* Upcoming Events & Festivals */}
        <UpcomingEvents
          currency={currency}
          onBookEvent={(event) => handleOpenBookingWithItem(event)}
        />

        {/* Travel Tips & FAQ */}
        <TravelTips />

        {/* High Resolution Visual Gallery */}
        <GallerySection />
      </main>

      {/* Footer & Newsletter */}
      <Footer onOpenCodeDownload={() => setIsCodeDownloadOpen(true)} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedItem={selectedBookingItem}
        currency={currency}
      />

      {/* Quick Search Overlay Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDestination={(d) => setSelectedDetailItem(d)}
        onSelectHotel={(h) => handleOpenBookingWithItem(h)}
      />

      {/* Item Detail Lightbox Modal */}
      <DetailModal
        item={selectedDetailItem}
        onClose={() => setSelectedDetailItem(null)}
        onBook={() => handleOpenBookingWithItem()}
      />

      {/* Code Export & ZIP Download Modal */}
      <CodeDownloadModal
        isOpen={isCodeDownloadOpen}
        onClose={() => setIsCodeDownloadOpen(false)}
      />
    </div>
  );
}
