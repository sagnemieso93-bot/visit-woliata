import React from 'react';
import { HERITAGE_SITES } from '../data/wolaitaData';
import { HeritageSite } from '../types';
import { Landmark, ArrowRight } from 'lucide-react';

interface HeritageHighlightsProps {
  onSelectSite: (site: HeritageSite) => void;
}

export const HeritageHighlights: React.FC<HeritageHighlightsProps> = ({ onSelectSite }) => {
  return (
    <section id="heritage" className="py-20 md:py-28 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Eyebrow and Main Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-1 wolaita-stripe-ribbon rounded-full" />
            <span className="text-xs uppercase tracking-widest text-red-600 font-black">
              PRICELESS ATTRACTIONS & TRADITIONS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Wolaita Cultural & Archaeological Heritage
          </h2>
        </div>

        {/* Split screen layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Highlight Card with Wolaita Cultural Attire styling */}
          <div className="lg:col-span-5 bg-gradient-to-br from-red-50 via-amber-50 to-emerald-50 border border-amber-300/60 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 via-amber-500 to-emerald-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-red-600">
                  <Landmark className="w-7 h-7" />
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
                Home to extraordinary prehistoric cave shelters & living cultural attire
              </h3>

              <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                From the prehistoric 50,000-year-old human habitation layers at <strong className="text-slate-900 font-bold">Moche Borago Rock Shelter</strong> to traditional handwoven Wolaita cultural attire (<em className="text-amber-800 font-semibold">featuring iconic Red, Gold, Black & Green patterns</em>), Wolaita offers a rich window into living history.
              </p>
            </div>

            <div className="pt-8">
              <button
                onClick={() => onSelectSite(HERITAGE_SITES[0])}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 group"
              >
                <span>Explore Heritage Sites</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Grid of Staggered Image Cards matching video right side */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HERITAGE_SITES.map((site) => (
              <div
                key={site.id}
                onClick={() => onSelectSite(site)}
                className="group relative h-64 sm:h-72 rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-end p-6"
              >
                {/* Background Image */}
                <img
                  src={site.image}
                  alt={site.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Badge top */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-slate-900 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                  {site.type}
                </span>

                {/* Title Overlay */}
                <div className="relative z-10 space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors leading-tight">
                    {site.title}
                  </h4>
                  <p className="text-xs text-gray-300 font-medium line-clamp-1">
                    {site.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
