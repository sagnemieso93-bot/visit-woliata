import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, Send, CheckCircle2, Download, Code } from 'lucide-react';

interface FooterProps {
  onOpenCodeDownload?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCodeDownload }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8 border-t border-slate-800 relative">
      {/* Wolaita Cultural Cloth Stripe Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 wolaita-stripe-ribbon" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Newsletter Section */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-7 space-y-2">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
              Newsletter Subscribe
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            </h3>
            <p className="text-gray-400 text-sm max-w-lg">
              Sign up for our mailing list to get the latest travel updates, Gifata festival schedules, and exclusive hotel package offers in Wolaita.
            </p>
          </div>

          <div className="lg:col-span-5">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:opacity-90 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all whitespace-nowrap flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 p-4 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Thank you for subscribing to Visit Wolaita newsletter!</span>
              </div>
            )}
          </div>
        </div>

        {/* 4 Columns Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 via-amber-500 to-emerald-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-white">
                  <Compass className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Visit <span className="wolaita-text-gradient font-black">Wolaita</span>
              </span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed">
              Welcome to Visit Wolaita, the Land of Wonders! Experience lush mountain peaks, cascading twin waterfalls, prehistoric cave shelters, thermal hot springs, and rich Wolaita handwoven cultural traditions.
            </p>

            {onOpenCodeDownload && (
              <button
                onClick={onOpenCodeDownload}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-amber-500/30 transition-all"
              >
                <Code className="w-4 h-4 text-amber-400" />
                <span>Download Source Code (.ZIP)</span>
              </button>
            )}
          </div>

          {/* Col 2: Top Attractions */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" /> Top Attractions
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Mount Damota Summit</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Ajora Twin Waterfalls</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Moche Borago Rock Shelter</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Lake Abaya Sanctuary</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Tebela Hot Springs Spa</a></li>
            </ul>
          </div>

          {/* Col 3: Accommodations & Travel */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Plan Your Visit
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#hotels" className="hover:text-amber-400 transition-colors">Lewi Resort & Spa Sodo</a></li>
              <li><a href="#hotels" className="hover:text-amber-400 transition-colors">Damota International Hotel</a></li>
              <li><a href="#hotels" className="hover:text-amber-400 transition-colors">Hotel Gutara Sodo</a></li>
              <li><a href="#events" className="hover:text-amber-400 transition-colors">Gifata Festival Calendar</a></li>
              <li><a href="#travel-tips" className="hover:text-amber-400 transition-colors">Travel Tips & Visa Guide</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Tourism Office
            </h4>
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Tourism & Culture Bureau, Wolaita Sodo City, South Ethiopia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+251 (0) 46 551 1234</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@visitwolaita.gov.et</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Powered by Visit Wolaita Tourism Board. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500" /> Red
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Gold
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-slate-900 border border-slate-600" /> Black
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Green
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
