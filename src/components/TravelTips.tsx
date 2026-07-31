import React, { useState } from 'react';
import { TRAVEL_TIPS } from '../data/wolaitaData';
import { TravelTip } from '../types';
import { Info, CreditCard, FileText, Sun, ChevronRight, X } from 'lucide-react';

export const TravelTips: React.FC = () => {
  const [activeTip, setActiveTip] = useState<TravelTip | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Info': return <Info className="w-6 h-6 text-emerald-600" />;
      case 'CreditCard': return <CreditCard className="w-6 h-6 text-blue-600" />;
      case 'FileText': return <FileText className="w-6 h-6 text-purple-600" />;
      case 'Sun': return <Sun className="w-6 h-6 text-amber-500" />;
      default: return <Info className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section id="travel-tips" className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title matching 00:38 video */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Travel Tips
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Essential visitor information for an unforgettable trip to Wolaita.
          </p>
        </div>

        {/* 4 Cards Grid matching video layout at 00:38 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAVEL_TIPS.map((tip) => (
            <div
              key={tip.id}
              onClick={() => setActiveTip(tip)}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getIcon(tip.icon)}
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  {tip.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                  {tip.summary}
                </p>
              </div>

              <div className="pt-6 flex items-center text-xs font-bold text-emerald-600 uppercase tracking-wider gap-1 group-hover:gap-2 transition-all">
                <span>Read Details</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {activeTip && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setActiveTip(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              {getIcon(activeTip.icon)}
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              {activeTip.title}
            </h3>

            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
              {activeTip.detail}
            </p>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveTip(null)}
                className="px-6 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs uppercase tracking-wider"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
