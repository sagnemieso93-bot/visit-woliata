import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, ChevronRight, Sparkles } from 'lucide-react';
import { heroImg, waterfallsImg, cultureImg, hotelResortImg } from '../data/wolaitaData';

interface HeroProps {
  onSearch: (destination: string, type: string) => void;
  onExploreClick: () => void;
}

const HERO_SLIDES = [
  {
    image: heroImg,
    title: "Welcome to Visit Wolaita",
    subtitle: "Land of Green Peaks, Thermal Springs & Ancient Traditions",
    tagline: "Discover Mount Damota & Hidden Rift Valley Sanctuaries"
  },
  {
    image: waterfallsImg,
    title: "Experience Ajora Twin Falls",
    subtitle: "Cascading Waters Over 100-Meter Basaltic Cliffs",
    tagline: "Unspoiled Natural Wonders in the Heart of Ethiopia"
  },
  {
    image: cultureImg,
    title: "Vibrant Heritage & Gifata New Year",
    subtitle: "Celebrate Ancient Wolaita Culture, Music & Culinary Delights",
    tagline: "Experience Gera Dances & Authentic Highland Hospitality"
  },
  {
    image: hotelResortImg,
    title: "Luxury Resorts & Eco Lodges",
    subtitle: "Stay in Wolaita Sodo with Panoramic Mountain & Lake Views",
    tagline: "World-Class Accommodation Meets Natural Serenity"
  }
];

export const Hero: React.FC<HeroProps> = ({ onSearch, onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [guestsCount, setGuestsCount] = useState('2 Guests');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedDestination, selectedCategory);
  };

  return (
    <div id="hero" className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-between bg-slate-900 text-white overflow-hidden">
      {/* Background Image Slider with Fade Effect */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Dark Overlay Gradient for maximum readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-950/40" />
        </div>
      ))}

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom duration-700">
          {/* Subtitle Badge with Wolaita Cultural Color Motif */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-950/80 via-amber-950/80 to-emerald-950/80 border border-amber-400/50 text-amber-300 rounded-full px-4 py-1.5 text-xs md:text-sm font-bold tracking-wide backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>{HERO_SLIDES[currentSlide].tagline}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1] drop-shadow-md">
            {HERO_SLIDES[currentSlide].title}
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-2xl text-amber-100 font-light max-w-2xl leading-relaxed">
            {HERO_SLIDES[currentSlide].subtitle}
          </p>

          {/* Action CTAs with Wolaita Tri-Color Gradient Button */}
          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <button
              onClick={onExploreClick}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-95 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-red-900/40 transition-all transform hover:scale-105 flex items-center gap-2 group"
            >
              <span>Explore Wolaita</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#destinations"
              className="px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-900 border border-amber-400/40 text-amber-300 font-bold text-sm uppercase tracking-wider backdrop-blur-md transition-all shadow-md"
            >
              Popular Hotspots
            </a>
          </div>
        </div>

        {/* Quick Search Widget */}
        <div className="mt-12 w-full max-w-5xl bg-white/95 backdrop-blur-lg rounded-2xl p-4 md:p-6 shadow-2xl text-slate-900 border border-white/40 transform transition-transform hover:shadow-emerald-950/20">
          <form onSubmit={handleQuickSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
            
            {/* Destination select */}
            <div className="space-y-1">
              <label className="text-xs uppercase font-bold text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Destination
              </label>
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Regions in Wolaita</option>
                <option value="Mount Damota">Mount Damota Summit</option>
                <option value="Ajora Waterfalls">Ajora Twin Waterfalls</option>
                <option value="Moche Borago">Moche Borago Cave</option>
                <option value="Tebela">Tebela Hot Springs</option>
                <option value="Wolaita Sodo">Wolaita Sodo City</option>
                <option value="Lake Abaya">Lake Abaya Shore</option>
              </select>
            </div>

            {/* Category select */}
            <div className="space-y-1">
              <label className="text-xs uppercase font-bold text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">Any Category</option>
                <option value="Nature & Waterfalls">Nature & Waterfalls</option>
                <option value="Mountains & Trails">Mountains & Trails</option>
                <option value="Heritage & Caves">Heritage & Caves</option>
                <option value="Wellness & Springs">Wellness & Hot Springs</option>
                <option value="Culture">Cultural Experience</option>
              </select>
            </div>

            {/* Travel Date */}
            <div className="space-y-1">
              <label className="text-xs uppercase font-bold text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" /> Travel Date
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Search Button */}
            <div className="pt-2 sm:pt-0 sm:col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-90 text-white font-extrabold text-sm tracking-wider uppercase shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <Search className="w-4 h-4" />
                <span>Search Packages</span>
              </button>
            </div>

          </form>
        </div>

        {/* Carousel Indicators */}
        <div className="mt-8 flex justify-center items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? 'w-8 bg-emerald-500' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Iconic Topographical Wavy Divider matching the reference video at 00:05 */}
      <div className="relative w-full overflow-hidden leading-none z-20">
        <svg
          className="relative block w-full h-12 md:h-20 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          {/* Subtle Topographical Line Overlay */}
          <path
            d="M0,0 C150,90 350,-40 500,60 C650,140 900,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
};
