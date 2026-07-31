import React from 'react';
import { MapPin, CreditCard, HeartHandshake, Sparkles } from 'lucide-react';

export const FeatureBadges: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/60 text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Badge 1: Wolaita Red Accent */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-red-200/70 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full mb-2">
              Heritage Destinations
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Popular Attractions
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Explore Wolaita's most captivating sanctuaries, from misty green mountain peaks to Moche Borago cave shelters and cascading twin waterfalls.
            </p>
          </div>

          {/* Badge 2: Wolaita Gold Accent */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-amber-200/70 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform">
              <CreditCard className="w-8 h-8" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full mb-2">
              Transparent Rates
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Budget Friendly Packages
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Discover affordable travel options with curated resort packages, guided archaeological tours, and eco-lodges in Wolaita Sodo.
            </p>
          </div>

          {/* Badge 3: Wolaita Emerald Accent */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-emerald-200/70 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-8 h-8" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-2">
              Warm Hospitality
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Authentic Wolaita Culture
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Experience the renowned warmth, handwoven cultural clothing (Bulluko), organic Bulla feasts, and traditional music of Wolaita.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
