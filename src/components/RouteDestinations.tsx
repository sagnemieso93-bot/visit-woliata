import React from 'react';
import { RouteDestination } from '../types';
import { Compass, Map, ArrowUpRight } from 'lucide-react';

interface RouteDestinationsProps {
  routes: RouteDestination[];
  onSelectRoute: (route: RouteDestination) => void;
}

export const RouteDestinations: React.FC<RouteDestinationsProps> = ({
  routes,
  onSelectRoute
}) => {
  return (
    <section id="routes" className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Topographical SVG Background Stroke Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100,200 Q300,50 700,400 T1500,200" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="6,6" />
          <path d="M-50,400 Q400,250 800,600 T1600,300" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M-200,600 Q200,450 900,800 T1700,500" fill="none" stroke="#10b981" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Circuit Routes</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Route-Based Destinations to Explore in Wolaita
          </h2>

          <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed">
            Follow our specially designed travel itineraries connecting mountain summits, waterfall canyons, volcanic thermal springs, and cultural villages.
          </p>
        </div>

        {/* Bento / Asymmetric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route) => (
            <div
              key={route.id}
              onClick={() => onSelectRoute(route)}
              className={`group relative rounded-3xl overflow-hidden min-h-[340px] md:min-h-[380px] border border-gray-800 bg-slate-950 cursor-pointer transition-all duration-500 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-950/40 flex flex-col justify-end p-6 md:p-8 ${
                route.span || ''
              }`}
            >
              {/* Background Image */}
              <img
                src={route.image}
                alt={route.title}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-90"
                referrerPolicy="no-referrer"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

              {/* Top Route Badge */}
              <div className="relative z-10 mb-auto flex justify-between items-start">
                <span className="bg-emerald-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                  <Map className="w-3 h-3" /> Scenic Circuit
                </span>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-emerald-600 group-hover:border-emerald-600 transition-all">
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-2 mt-8">
                <span className="text-emerald-400 font-semibold text-xs tracking-wider uppercase block">
                  {route.subtitle}
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white group-hover:text-emerald-300 transition-colors leading-tight">
                  {route.title}
                </h3>
                <p className="text-gray-300 text-sm font-normal line-clamp-2 leading-relaxed opacity-90">
                  {route.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
