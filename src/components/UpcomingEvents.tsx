import React from 'react';
import { EventItem, Currency } from '../types';
import { UPCOMING_EVENTS } from '../data/wolaitaData';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

interface UpcomingEventsProps {
  currency: Currency;
  onBookEvent: (eventItem: EventItem) => void;
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ currency, onBookEvent }) => {
  return (
    <section id="events" className="py-20 md:py-28 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header matching 00:35 video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-600 font-extrabold block mb-2">
              THE LAND OF HERITAGE
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Upcoming Events & Festivals
            </h2>
            <p className="mt-2 text-slate-600 text-base max-w-xl">
              Immerse yourself in authentic Wolaita cultural celebrations, mountain marathons, and culinary art fairs.
            </p>
          </div>
        </div>

        {/* Cards Grid matching 00:35 - 00:37 video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {UPCOMING_EVENTS.map((event) => {
            const priceDisplay = currency === 'USD'
              ? `$${event.priceUSD}`
              : `Br ${event.priceETB.toLocaleString()}`;

            return (
              <div
                key={event.id}
                className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Date Pill Tag matching video format */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/90 text-white px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-md shadow-sm">
                      <Calendar className="w-3 h-3 text-emerald-400" />
                      <span>Start: {event.date}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">
                      {event.subtitle}
                    </span>

                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-emerald-600 transition-colors">
                      {event.title}
                    </h3>

                    <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                      {event.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate max-w-[130px]">{event.location}</span>
                      </div>
                      <span className="font-bold text-slate-900 text-sm">{priceDisplay}</span>
                    </div>
                  </div>
                </div>

                {/* Prominent Blue Book Now Button matching video */}
                <div className="px-5 pb-5 pt-0">
                  <button
                    onClick={() => onBookEvent(event)}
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
