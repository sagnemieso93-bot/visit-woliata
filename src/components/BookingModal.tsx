import React, { useState } from 'react';
import { Accommodation, EventItem, Currency } from '../types';
import { WOLAITA_ACCOMMODATIONS, UPCOMING_EVENTS } from '../data/wolaitaData';
import { X, Calendar, Users, CheckCircle2, Building, Sparkles, MapPin, CreditCard } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItem?: Accommodation | EventItem | null;
  currency: Currency;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedItem,
  currency
}) => {
  const [bookingType, setBookingType] = useState<'Hotel' | 'Event' | 'Tour'>(
    selectedItem && 'priceETB' in selectedItem && !('type' in selectedItem) ? 'Event' : 'Hotel'
  );
  
  const [itemName, setItemName] = useState(selectedItem ? selectedItem.title || selectedItem.name : WOLAITA_ACCOMMODATIONS[0].name);
  const [checkIn, setCheckIn] = useState('2026-08-15');
  const [checkOut, setCheckOut] = useState('2026-08-18');
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState('Deluxe Mountain View Suite');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Find price
  const foundHotel = WOLAITA_ACCOMMODATIONS.find(a => a.name === itemName);
  const foundEvent = UPCOMING_EVENTS.find(e => e.title === itemName);

  const pricePerNightUSD = foundHotel ? foundHotel.priceUSD : (foundEvent ? foundEvent.priceUSD : 65);
  const pricePerNightETB = foundHotel ? foundHotel.priceETB : (foundEvent ? foundEvent.priceETB : 3600);

  const nightsCount = 3;
  const totalPriceUSD = pricePerNightUSD * (bookingType === 'Hotel' ? nightsCount : 1) * (bookingType === 'Event' ? guests : 1);
  const totalPriceETB = pricePerNightETB * (bookingType === 'Hotel' ? nightsCount : 1) * (bookingType === 'Event' ? guests : 1);

  const formattedTotal = currency === 'USD' ? `$${totalPriceUSD}` : `Br ${totalPriceETB.toLocaleString()}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative my-8">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2 text-emerald-600 font-extrabold text-xs uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>RESERVATION PORTAL</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6">
              Book Your Experience in Wolaita
            </h2>

            {/* Type Selector Tabs */}
            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setBookingType('Hotel')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  bookingType === 'Hotel' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Hotels & Lodges
              </button>
              <button
                type="button"
                onClick={() => setBookingType('Event')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  bookingType === 'Event' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Events & Festivals
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Accommodation / Event dropdown */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  {bookingType === 'Hotel' ? 'Select Hotel / Resort' : 'Select Event'}
                </label>
                <select
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {bookingType === 'Hotel'
                    ? WOLAITA_ACCOMMODATIONS.map((acc) => (
                        <option key={acc.id} value={acc.name}>
                          {acc.name} — ({acc.location})
                        </option>
                      ))
                    : UPCOMING_EVENTS.map((ev) => (
                        <option key={ev.id} value={ev.title}>
                          {ev.title} — ({ev.date})
                        </option>
                      ))}
                </select>
              </div>

              {/* Dates & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4+ Guests (Group)</option>
                  </select>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abebe Bikila"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="visitor@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Phone & Special Request */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+251 91 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Special Requests
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Airport shuttle, late check-in"
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Price Summary Bar */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center justify-between mt-6">
                <div>
                  <span className="text-xs font-semibold text-emerald-800 block">Total Estimated Price</span>
                  <span className="text-2xl font-black text-emerald-900">{formattedTotal}</span>
                  <span className="text-[10px] text-emerald-700 block">Includes all local taxes & fees</span>
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/30 transition-all"
                >
                  Confirm Reservation
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-emerald-600 font-extrabold">
                BOOKING CONFIRMED!
              </span>
              <h3 className="text-3xl font-extrabold text-slate-900">
                We're Exciting to Welcome You to Wolaita!
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{fullName}</strong>! A reservation confirmation email has been dispatched to <strong className="text-slate-900">{email}</strong>.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 text-left max-w-md mx-auto border border-slate-200 text-xs space-y-2 text-slate-700">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">Booking Reference:</span>
                <span className="font-mono font-bold text-slate-900">WV-2026-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">Destination/Hotel:</span>
                <span className="font-bold text-slate-900">{itemName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">Dates:</span>
                <span className="font-bold text-slate-900">{checkIn} to {checkOut}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-semibold text-slate-500">Total Amount:</span>
                <span className="font-extrabold text-emerald-700 text-sm">{formattedTotal}</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-full bg-slate-900 text-white font-bold text-xs uppercase tracking-wider"
              >
                Done & Return to Site
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
