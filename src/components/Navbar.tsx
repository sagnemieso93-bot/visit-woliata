import React, { useState, useEffect } from 'react';
import { Phone, Mail, Search, Menu, X, Globe, User, MapPin, Calendar, Compass, ShieldCheck, Download, Code } from 'lucide-react';
import { Currency } from '../types';

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onOpenBooking: () => void;
  onOpenSearch: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenCodeDownload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  onOpenBooking,
  onOpenSearch,
  onNavigate,
  onOpenCodeDownload
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* Wolaita Cultural Cloth Tri-Color Band (Red, Gold/Yellow, Black, Emerald) */}
      <div className="w-full h-1.5 wolaita-stripe-ribbon" />

      {/* Top Utility Bar */}
      <div className="bg-[#0f172a] text-gray-300 text-xs py-2 px-4 md:px-8 border-b border-gray-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-6">
            <a href="tel:+251465511234" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+251 (0) 46 551 1234</span>
            </a>
            <a href="mailto:info@visitwolaita.gov.et" className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>info@visitwolaita.gov.et</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-slate-400 border-l border-slate-700/80 pl-4">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[11px] font-medium text-amber-300">Wolaita Cultural Attire Colors (Red, Gold, Black & Green)</span>
            </div>
          </div>

          {/* Right: Code Download, Currency & Auth */}
          <div className="flex items-center gap-3">
            {/* Download Code File CTA Button */}
            <button
              onClick={onOpenCodeDownload}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-bold transition-all hover:scale-105"
              title="Download source code files"
            >
              <Download className="w-3 h-3 text-amber-400" />
              <span>Download Code (.ZIP)</span>
            </button>

            {/* Currency Selector */}
            <div className="flex items-center gap-1 bg-slate-800/90 rounded-full px-2 py-0.5 border border-slate-700">
              <Globe className="w-3 h-3 text-red-400" />
              <button
                onClick={() => onCurrencyChange('USD')}
                className={`px-1.5 py-0.5 rounded font-medium transition-colors ${
                  currency === 'USD' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                USD $
              </button>
              <span className="text-gray-600">|</span>
              <button
                onClick={() => onCurrencyChange('ETB')}
                className={`px-1.5 py-0.5 rounded font-medium transition-colors ${
                  currency === 'ETB' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                ETB Br
              </button>
            </div>

            {/* Sign in button */}
            <button 
              onClick={onOpenBooking}
              className="flex items-center gap-1 text-gray-300 hover:text-amber-300 transition-colors"
            >
              <User className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Sign in / Register</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-900 border-b border-gray-100' 
          : 'bg-white py-4 text-slate-900 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Brand Logo with Wolaita Cultural Colors */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-amber-500 to-emerald-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Compass className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900 block leading-none">
                Visit <span className="wolaita-text-gradient font-black">Wolaita</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-red-600 font-extrabold block mt-0.5">
                Land of Heritage & Wonders
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 text-xs tracking-wider uppercase font-extrabold text-slate-800">
            <button onClick={() => handleNavClick('hero')} className="hover:text-red-600 transition-colors py-1 border-b-2 border-transparent hover:border-red-600">
              HOME
            </button>
            <button onClick={() => handleNavClick('destinations')} className="hover:text-amber-600 transition-colors py-1 border-b-2 border-transparent hover:border-amber-500">
              DESTINATIONS
            </button>
            <button onClick={() => handleNavClick('routes')} className="hover:text-emerald-600 transition-colors py-1 border-b-2 border-transparent hover:border-emerald-600">
              PLAN YOUR TRIP
            </button>
            <button onClick={() => handleNavClick('hotels')} className="hover:text-red-600 transition-colors py-1 border-b-2 border-transparent hover:border-red-600">
              HOTELS
            </button>
            <button onClick={() => handleNavClick('heritage')} className="hover:text-amber-600 transition-colors py-1 border-b-2 border-transparent hover:border-amber-500">
              CULTURE
            </button>
            <button onClick={() => handleNavClick('events')} className="hover:text-emerald-600 transition-colors py-1 border-b-2 border-transparent hover:border-emerald-600">
              EVENTS
            </button>
            <button onClick={() => handleNavClick('travel-tips')} className="hover:text-red-600 transition-colors py-1 border-b-2 border-transparent hover:border-red-600">
              TRAVEL TIPS
            </button>
          </div>

          {/* Actions & CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
              title="Search Destinations"
            >
              <Search className="w-5 h-5 text-slate-800" />
            </button>

            {/* Code Download Button */}
            <button
              onClick={onOpenCodeDownload}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs border border-amber-500/30 transition-all shadow-sm"
              title="Download files"
            >
              <Code className="w-3.5 h-3.5" />
              <span>Get Code</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-3 font-bold text-sm uppercase tracking-wider text-slate-800">
              <button onClick={() => handleNavClick('hero')} className="text-left py-2 border-b border-slate-100 hover:text-red-600">
                HOME
              </button>
              <button onClick={() => handleNavClick('destinations')} className="text-left py-2 border-b border-slate-100 hover:text-amber-600">
                DESTINATIONS
              </button>
              <button onClick={() => handleNavClick('routes')} className="text-left py-2 border-b border-slate-100 hover:text-emerald-600">
                PLAN YOUR TRIP
              </button>
              <button onClick={() => handleNavClick('hotels')} className="text-left py-2 border-b border-slate-100 hover:text-red-600">
                HOTELS & LODGES
              </button>
              <button onClick={() => handleNavClick('heritage')} className="text-left py-2 border-b border-slate-100 hover:text-amber-600">
                HERITAGE & CULTURE
              </button>
              <button onClick={() => handleNavClick('events')} className="text-left py-2 border-b border-slate-100 hover:text-emerald-600">
                EVENTS & FESTIVALS
              </button>
              <button onClick={() => handleNavClick('travel-tips')} className="text-left py-2 hover:text-red-600 border-b border-slate-100">
                TRAVEL TIPS
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCodeDownload();
                }} 
                className="text-left py-2 text-amber-600 flex items-center gap-2 font-black"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD PROJECT CODE (.ZIP)</span>
              </button>
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white font-extrabold text-sm tracking-wider uppercase text-center shadow-md"
              >
                Book Your Stay in Wolaita
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
