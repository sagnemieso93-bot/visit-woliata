import React from 'react';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import { heroImg, waterfallsImg, cultureImg, hotelResortImg } from '../data/wolaitaData';

interface ExploreCollageProps {
  onDiscoverClick: () => void;
}

export const ExploreCollage: React.FC<ExploreCollageProps> = ({ onDiscoverClick }) => {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Topographic Texture overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Tilted Image Stack matching 00:31 video */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md h-80 sm:h-96">
              
              {/* Image 1: Main back tilted card */}
              <div className="absolute top-0 left-4 w-4/5 h-64 rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 transform -rotate-6 hover:rotate-0 transition-all duration-500">
                <img
                  src={heroImg}
                  alt="Mount Damota Wolaita"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-slate-900/80 px-2.5 py-1 rounded-full">
                  Mount Damota
                </span>
              </div>

              {/* Image 2: Front overlapping tilted card */}
              <div className="absolute bottom-0 right-4 w-4/5 h-64 rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-500/40 transform rotate-6 hover:rotate-0 transition-all duration-500 z-10">
                <img
                  src={waterfallsImg}
                  alt="Ajora Waterfalls Wolaita"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-emerald-700/90 px-2.5 py-1 rounded-full">
                  Ajora Twin Falls
                </span>
              </div>

            </div>
          </div>

          {/* Center/Right Text Section matching video layout */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-950/80 via-amber-950/80 to-emerald-950/80 border border-amber-400/40 text-amber-300 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase shadow-md">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>+ LET'S EXPLORE WOLAITA</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              Where Wonders & <span className="wolaita-text-gradient">Culture Await</span>
            </h2>

            <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed max-w-2xl">
              Prepare for an unforgettable journey through the heart of Wolaita, Ethiopia, where ancient handwoven cultural traditions meet breathtaking landscapes. From the misty heights of Mount Damota and prehistoric rock shelter caves at Moche Borago to cascading twin waterfalls at Ajora and warm highland hospitality, Wolaita welcomes you with vibrant open arms.
            </p>

            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4">
              <button
                onClick={onDiscoverClick}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-red-950/60 transition-all transform hover:scale-105 flex items-center gap-3 group"
              >
                <span>DISCOVER WOLAITA</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#hotels"
                className="px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 border border-amber-400/30 text-amber-300 font-bold text-xs uppercase tracking-widest backdrop-blur-md transition-all"
              >
                Book Accommodations
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
