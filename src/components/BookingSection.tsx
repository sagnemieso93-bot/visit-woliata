import React, { useState } from 'react';
import { Star, MapPin, Building2, Car, Compass, ArrowRight } from 'lucide-react';
import { Accommodation, Currency } from '../types';

interface BookingSectionProps {
  accommodations: Accommodation[];
  currency: Currency;
  onBookItem: (item: Accommodation) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  accommodations,
  currency,
  onBookItem
}) => {
  const [activeTab, setActiveTab] = useState<'Hotel' | 'Destinations' | 'Car' | 'Tour'>('Hotel');

  return (
    <section id="hotels" className="py-20 md:py-28 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header matching 00:17 video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-600 font-extrabold block mb-2">
              LET'S GET YOU BOOKED
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Check Out Booking Options
            </h2>
            <p className="mt-2 text-slate-600 text-base max-w-xl">
              Reserve top luxury resorts, boutique hotels, eco lodges, and guided tours in Wolaita with instant confirmation.
            </p>
          </div>

          {/* Filter Tabs matching video top right of section */}
          <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm self-start md:self-auto">
            <button
              onClick={() => setActiveTab('Hotel')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'Hotel'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Hotel
            </button>
            <button
              onClick={() => setActiveTab('Destinations')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'Destinations'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Destinations
            </button>
            <button
              onClick={() => setActiveTab('Car')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'Car'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Car
            </button>
            <button
              onClick={() => setActiveTab('Tour')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'Tour'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Tour
            </button>
          </div>
        </div>

        {/* Accommodations Grid matching video cards at 00:20 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {accommodations.map((hotel) => {
            const priceDisplay = currency === 'USD'
              ? `$${hotel.priceUSD}`
              : `Br ${hotel.priceETB.toLocaleString()}`;

            return (
              <div
                key={hotel.id}
                className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge */}
                    <span className="absolute top-3 left-3 bg-slate-900/90 text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {hotel.type}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-3">
                    {/* Rating Line */}
                    <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-slate-600 text-xs">
                        {hotel.rating} ({hotel.reviewsCount} reviews)
                      </span>
                    </div>

                    {/* Hotel Name */}
                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {hotel.name}
                    </h3>

                    {/* Address */}
                    <div className="flex items-start gap-1.5 text-slate-500 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{hotel.location}</span>
                    </div>

                    {/* Price Tag */}
                    <div className="pt-2 border-t border-slate-100 flex items-baseline gap-1">
                      <span className="text-slate-500 text-xs font-normal">From</span>
                      <span className="text-xl font-black text-slate-900">{priceDisplay}</span>
                      <span className="text-slate-500 text-xs">/night</span>
                    </div>
                  </div>
                </div>

                {/* Prominent Blue Book Now Button matching video */}
                <div className="px-5 pb-5 pt-0">
                  <button
                    onClick={() => onBookItem(hotel)}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
