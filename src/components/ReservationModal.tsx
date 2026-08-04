import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, ReservationData } from '../types';
import { Calendar, Clock, Users, MapPin, Sparkles, CheckCircle2, ChevronRight, Utensils, X, QrCode } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: MenuItem[];
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  wishlistItems,
}) => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<ReservationData>({
    date: new Date().toISOString().split('T')[0],
    time: '12:30 PM',
    guests: 2,
    seatingArea: 'Main Dining Hall',
    occasion: 'Casual Dining',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [bookingConfirmation, setBookingConfirmation] = useState<{
    id: string;
    qrCode: string;
  } | null>(null);

  if (!isOpen) return null;

  const timeSlots = [
    '08:30 AM', '09:45 AM', '11:00 AM',
    '12:30 PM', '02:00 PM', '04:30 PM',
    '06:00 PM', '07:30 PM', '09:00 PM'
  ];

  const seatingOptions: ReservationData['seatingArea'][] = [
    'Main Dining Hall',
    'Sunlit Garden Terrace',
    'Espresso Bar',
    'Cozy Private Booth'
  ];

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    const randomId = `KULTURE-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingConfirmation({
      id: randomId,
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${randomId}`
    });
    setStep(3); // Confirmation step
  };

  const handleResetAndClose = () => {
    setStep(1);
    setBookingConfirmation(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#F9F7F2] text-[#2D2926] w-full max-w-3xl rounded-[24px] overflow-hidden shadow-2xl border border-[#2D2926]/10 relative my-auto card-shadow"
        >
          {/* Top Bar */}
          <div className="p-6 bg-[#2D2926] text-[#F9F7F2] border-b border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#5B6348] font-bold font-mono flex items-center gap-1.5 bg-[#F9F7F2] w-fit px-2.5 py-0.5 rounded-full mb-1">
                <span>ONLINE TABLE RESERVATION</span>
              </span>
              <h2 className="font-serif-playfair text-2xl font-semibold text-[#F9F7F2]">
                Reserve Your Cafe Kulture Table
              </h2>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#F9F7F2] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator */}
          {step < 3 && (
            <div className="px-6 py-3 bg-[#EAE6DF] border-b border-[#2D2926]/10 flex items-center justify-between text-xs font-mono text-[#2D2926]/70">
              <span className={step === 1 ? 'text-[#5B6348] font-bold' : ''}>
                1. Date, Time & Seating
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#2D2926]/40" />
              <span className={step === 2 ? 'text-[#5B6348] font-bold' : ''}>
                2. Guest Details & Wishlist
              </span>
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            {/* STEP 1: Date, Time, Branch & Seating Preference */}
            {step === 1 && (
              <div className="space-y-6">
                {/* Branch Selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-2 font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Select Branch Location
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, location: 'SM MOA' })}
                      className={`p-3.5 rounded-2xl text-xs font-bold text-left transition-all border ${
                        formData.location === 'SM MOA' || !formData.location
                          ? 'olive-btn border-transparent shadow-md'
                          : 'bg-[#EAE6DF] text-[#2D2926]/80 border-[#2D2926]/10 hover:border-[#5B6348]'
                      }`}
                    >
                      <span className="block uppercase tracking-wider font-bold">📍 SM MOA Branch</span>
                      <span className="text-[10px] font-mono opacity-80 block mt-0.5">Mall of Asia, Pasay • 10:00 AM – 10:00 PM</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, location: 'Greenhills' })}
                      className={`p-3.5 rounded-2xl text-xs font-bold text-left transition-all border ${
                        formData.location === 'Greenhills'
                          ? 'olive-btn border-transparent shadow-md'
                          : 'bg-[#EAE6DF] text-[#2D2926]/80 border-[#2D2926]/10 hover:border-[#5B6348]'
                      }`}
                    >
                      <span className="block uppercase tracking-wider font-bold">📍 Greenhills Branch</span>
                      <span className="text-[10px] font-mono opacity-80 block mt-0.5">Greenhills, San Juan • 8:00 AM – 10:00 PM</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date Input */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-2 font-bold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-sm text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    />
                  </div>

                  {/* Guests Selector */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-2 font-bold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Number of Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-sm text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preferred Seating Area */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-2 font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Preferred Atmosphere & Seating Area
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {seatingOptions.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setFormData({ ...formData, seatingArea: area })}
                        className={`p-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider text-left transition-all border ${
                          formData.seatingArea === area
                            ? 'olive-btn border-transparent shadow-md'
                            : 'bg-[#EAE6DF] text-[#2D2926]/80 border-[#2D2926]/10 hover:border-[#5B6348]'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-2 font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-3 gap-2.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({ ...formData, time: slot })}
                        className={`py-2.5 px-3 rounded-full text-xs font-mono transition-all border ${
                          formData.time === slot
                            ? 'olive-btn font-bold border-transparent shadow-sm'
                            : 'bg-[#EAE6DF] text-[#2D2926]/80 border-[#2D2926]/10 hover:border-[#5B6348]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="olive-btn w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span>Continue to Guest Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 2: Contact Info & Wishlist Preview */}
            {step === 2 && (
              <form onSubmit={handleSubmitBooking} className="space-y-6">
                {/* Pre-Selected Wishlist Preview */}
                {wishlistItems.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#EAE6DF] border border-[#5B6348]/30 space-y-2">
                    <div className="text-xs font-bold text-[#5B6348] flex items-center gap-1.5 uppercase tracking-wider">
                      <Utensils className="w-4 h-4" />
                      <span>Pre-Selected Wishlist Items ({wishlistItems.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {wishlistItems.map((item) => (
                        <span
                          key={item.id}
                          className="px-2.5 py-1 rounded-full bg-[#F9F7F2] text-[#2D2926] text-[11px] border border-[#2D2926]/10 font-medium"
                        >
                          {item.name} (${item.price.toFixed(2)})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-1 font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Julian Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-1 font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. julian@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-1 font-bold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 234-5678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-1 font-bold">
                      Occasion
                    </label>
                    <select
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full px-4 py-3 rounded-full bg-[#EAE6DF] border border-[#2D2926]/10 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                    >
                      <option value="Casual Dining">Casual Dining</option>
                      <option value="Birthday Celebration">Birthday Celebration</option>
                      <option value="Romantic Date Night">Romantic Date Night</option>
                      <option value="Business Brunch">Business Brunch</option>
                      <option value="Anniversary">Anniversary</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5B6348] mb-1 font-bold">
                    Special Dietary or Seating Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. High chair needed, window table preference, nut allergy..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#EAE6DF] border border-[#2D2926]/10 text-xs text-[#2D2926] focus:outline-none focus:border-[#5B6348]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3.5 rounded-full border border-[#2D2926]/20 text-xs uppercase font-bold tracking-wider hover:bg-[#EAE6DF] transition-colors"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="olive-btn flex-1 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md"
                  >
                    Confirm Table Reservation
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: Instant Pass / Ticket Confirmation */}
            {step === 3 && bookingConfirmation && (
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 rounded-full bg-[#5B6348] text-[#F9F7F2] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-[0.3em] text-[#5B6348] font-bold">
                    RESERVATION CONFIRMED
                  </span>
                  <h3 className="font-serif-playfair text-3xl font-semibold mt-1 text-[#2D2926]">
                    We Look Forward to Welcoming You
                  </h3>
                  <p className="text-xs text-[#2D2926]/70 max-w-md mx-auto mt-2">
                    A confirmation SMS and calendar invitation have been issued for your table at Cafe Kulture.
                  </p>
                </div>

                {/* Digital Ticket Pass */}
                <div className="max-w-md mx-auto p-6 rounded-[20px] bg-[#2D2926] text-[#F9F7F2] border border-white/10 space-y-4 text-left relative overflow-hidden shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#5B6348] bg-[#F9F7F2] px-2 py-0.5 rounded font-bold block mb-1">
                        BOOKING REFERENCE
                      </span>
                      <span className="font-mono text-lg font-bold text-[#F9F7F2]">
                        {bookingConfirmation.id}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-white p-1 rounded-lg">
                      <img
                        src={bookingConfirmation.qrCode}
                        alt="Reservation QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase block">Guest Name</span>
                      <span className="font-medium text-[#F9F7F2]">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase block">Party Size</span>
                      <span className="font-medium text-[#F9F7F2]">{formData.guests} Guests</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase block">Date & Time</span>
                      <span className="font-medium text-[#F9F7F2]">{formData.date} at {formData.time}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase block">Atmosphere</span>
                      <span className="font-medium text-[#F9F7F2]">{formData.seatingArea}</span>
                    </div>
                  </div>

                  {wishlistItems.length > 0 && (
                    <div className="pt-3 border-t border-white/10 text-[11px] text-[#5B6348] font-bold">
                      Pre-Selected Wishlist: {wishlistItems.map((i) => i.name).join(', ')}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      const text = `Cafe Kulture Reservation: ${formData.date} at ${formData.time}, ${formData.guests} guests. Ref: ${bookingConfirmation.id}`;
                      navigator.clipboard?.writeText(text);
                      alert('Reservation pass details copied to clipboard!');
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#2D2926]/20 text-xs font-bold text-[#2D2926] uppercase tracking-wider hover:bg-[#EAE6DF]"
                  >
                    Copy Ticket Details
                  </button>

                  <button
                    onClick={handleResetAndClose}
                    className="olive-btn w-full sm:w-auto px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-md"
                  >
                    Done & Return to Site
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
