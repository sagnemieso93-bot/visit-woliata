import React, { useState } from 'react';
import { Star, MapPin, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface PopularHotspotsProps {
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
}

const CATEGORIES = [
  'All',
  'Nature & Waterfalls',
  'Mountains & Trails',
  'Heritage & Caves',
  'Wellness & Springs',
  'Culture'
];

export const PopularHotspots: React.FC<PopularHotspotsProps> = ({
  destinations,
  onSelectDestination
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredDestinations = activeCategory === 'All'
    ? destinations
    : destinations.filter(d => d.category === activeCategory);

  return (
    <section id="destinations" className="py-16 md:py-24 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-600 font-extrabold block mb-2">
              POPULAR DESTINATIONS
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Popular Tourist Hotspots for Your Vacation
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl text-base">
              Explore Wolaita’s top-rated natural wonders, ancient archaeological sanctuaries, and cultural highlights.
            </p>
          </div>

          <a
            href="#routes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-md self-start md:self-auto"
          >
            <span>View All Routes</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between transform hover:-translate-y-1"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  {/* Category Pill Badge */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-slate-900 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {dest.category}
                  </span>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-slate-900/90 text-amber-400 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="text-white">{dest.rating}</span>
                    <span className="text-slate-400 font-normal text-[10px]">({dest.reviewsCount})</span>
                  </div>

                  {/* Location tag at bottom left */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-white/90 text-xs">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{dest.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs font-semibold text-emerald-600 block mb-1">
                    {dest.tagline}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
                    {dest.name}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-4">
                    {dest.description}
                  </p>

                  {/* Highlights tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {dest.highlights.slice(0, 3).map((hl, i) => (
                      <span key={i} className="bg-slate-50 text-slate-600 px-2.5 py-1 rounded-md text-[11px] font-medium border border-slate-100">
                        • {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => onSelectDestination(dest)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-900 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Explore Destination</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
