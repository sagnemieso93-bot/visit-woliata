import React, { useState } from 'react';
import { Search, X, MapPin, ArrowRight } from 'lucide-react';
import { WOLAITA_DESTINATIONS, WOLAITA_ACCOMMODATIONS, UPCOMING_EVENTS } from '../data/wolaitaData';
import { Destination, Accommodation, EventItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDestination: (d: Destination) => void;
  onSelectHotel: (h: Accommodation) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectDestination,
  onSelectHotel
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  const matchedDestinations = cleanQuery
    ? WOLAITA_DESTINATIONS.filter(
        d => d.name.toLowerCase().includes(cleanQuery) || d.description.toLowerCase().includes(cleanQuery) || d.category.toLowerCase().includes(cleanQuery)
      )
    : WOLAITA_DESTINATIONS.slice(0, 3);

  const matchedHotels = cleanQuery
    ? WOLAITA_ACCOMMODATIONS.filter(
        h => h.name.toLowerCase().includes(cleanQuery) || h.location.toLowerCase().includes(cleanQuery)
      )
    : WOLAITA_ACCOMMODATIONS.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center p-4 pt-20 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-6 relative border border-slate-100">
        
        {/* Search Input Bar */}
        <div className="relative flex items-center">
          <Search className="w-6 h-6 text-emerald-600 absolute left-4 pointer-events-none" />
          <input
            type="text"
            autoFocus
            placeholder="Search Mount Damota, Ajora Waterfalls, Lewi Resort, Gifata..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-12 text-base font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            onClick={onClose}
            className="absolute right-4 p-1.5 rounded-full hover:bg-slate-200 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto space-y-6 pr-1">
          {/* Destinations matches */}
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400 block mb-3">
              Destinations & Attractions ({matchedDestinations.length})
            </span>
            <div className="space-y-2">
              {matchedDestinations.map(d => (
                <div
                  key={d.id}
                  onClick={() => {
                    onSelectDestination(d);
                    onClose();
                  }}
                  className="p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <img src={d.image} alt={d.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{d.name}</h4>
                      <p className="text-xs text-slate-500 truncate max-w-sm">{d.tagline}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </div>

          {/* Hotels matches */}
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400 block mb-3">
              Hotels & Resorts ({matchedHotels.length})
            </span>
            <div className="space-y-2">
              {matchedHotels.map(h => (
                <div
                  key={h.id}
                  onClick={() => {
                    onSelectHotel(h);
                    onClose();
                  }}
                  className="p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <img src={h.image} alt={h.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{h.name}</h4>
                      <p className="text-xs text-slate-500">{h.location}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-900">${h.priceUSD} / night</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
