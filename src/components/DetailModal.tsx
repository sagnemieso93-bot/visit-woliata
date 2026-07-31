import React from 'react';
import { Destination, HeritageSite } from '../types';
import { X, MapPin, Star, Sparkles, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

interface DetailModalProps {
  item: Destination | HeritageSite | null;
  onClose: () => void;
  onBook: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ item, onClose, onBook }) => {
  if (!item) return null;

  const isDestination = 'rating' in item;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-8 text-slate-900 border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner Image */}
        <div className="relative h-64 md:h-80 w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.title || (item as Destination).name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 space-y-2 text-white">
            <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
              {isDestination ? (item as Destination).category : (item as HeritageSite).type}
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">
              {'name' in item ? item.name : item.title}
            </h2>
            <p className="text-emerald-300 text-xs md:text-sm font-semibold">
              {item.subtitle || (item as Destination).tagline}
            </p>
          </div>
        </div>

        {/* Body Details */}
        <div className="p-6 md:p-8 space-y-6">
          
          {/* Metadata Bar */}
          {isDestination && (
            <div className="flex flex-wrap items-center gap-6 py-3 px-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
              <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{(item as Destination).rating} / 5</span>
                <span className="text-slate-500 font-normal">({(item as Destination).reviewsCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>{(item as Destination).location}</span>
              </div>
            </div>
          )}

          {/* Detailed Paragraph */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">About This Destination</h3>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Highlights List */}
          {isDestination && (item as Destination).highlights && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase text-slate-500 tracking-wider">
                Key Highlights & Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(item as Destination).highlights.map((hl, i) => (
                  <div key={i} className="flex items-center gap-2 bg-emerald-50 text-emerald-900 px-3.5 py-2 rounded-xl text-xs font-semibold border border-emerald-100">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider"
            >
              Close Window
            </button>

            <button
              onClick={() => {
                onClose();
                onBook();
              }}
              className="px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/30 transition-all flex items-center gap-2"
            >
              <span>Book Tour Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
