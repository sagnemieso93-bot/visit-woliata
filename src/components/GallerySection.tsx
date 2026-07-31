import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/wolaitaData';
import { Camera, Maximize2, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs uppercase font-extrabold tracking-widest mb-2">
              <Camera className="w-4 h-4" />
              <span>VISUAL GALLERY</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Captured Beauty of Wolaita
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md">
            Explore landscapes, culture, traditional cuisine, and serene lodges through high-resolution imagery.
          </p>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(img)}
              className="group relative h-48 sm:h-64 rounded-2xl overflow-hidden cursor-pointer border border-white/10"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <span className="text-xs font-bold text-white leading-tight">
                  {img.title}
                </span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                  <Maximize2 className="w-3 h-3" /> Click to enlarge
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-emerald-400 text-sm flex items-center gap-1 font-bold"
            >
              <X className="w-6 h-6" /> Close
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
            <p className="text-white text-lg font-bold mt-4 text-center">
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
