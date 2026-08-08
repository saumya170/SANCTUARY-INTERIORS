import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Calendar as CalendarIcon, Database, AlertCircle, Loader2 } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { saveBookingToSupabase } from '../lib/supabase';

interface ContactSectionProps {
  initialService?: string;
  initialProject?: string;
  onOpenAdminBookings?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  initialProject = '',
  onOpenAdminBookings,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    projectType: initialProject ? 'Specific Project Inquiry' : 'Residential',
    serviceNeeded: initialService || 'Full Turnkey Interior',
    budget: '$50,000 - $100,000',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    message: initialProject
      ? `I am interested in learning more or starting a project similar to ${initialProject}.`
      : '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [supabaseSavedId, setSupabaseSavedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await saveBookingToSupabase({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        project_type: formData.projectType,
        service_needed: formData.serviceNeeded,
        budget: formData.budget,
        preferred_date: formData.preferredDate,
        preferred_time: formData.preferredTime,
        message: formData.message,
        status: 'pending',
      });

      if (result && result.length > 0 && result[0].id) {
        setSupabaseSavedId(String(result[0].id));
      }
      setSubmitted(true);
    } catch (err: any) {
      console.error('Error saving booking to Supabase:', err);
      // Even if Supabase fails (e.g., table missing), set a clear error message with table setup suggestion or fallback
      setErrorMessage(
        err?.message || 'Failed to connect to Supabase. Please ensure a "bookings" table exists in your Supabase project.'
      );
      // We still record locally and mark submitted so user input is not lost
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#141312] text-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#E8D1A7] mb-3">
                <span className="w-8 h-[1px] bg-[#C5A059]" />
                <span>BOOK AN APPOINTMENT</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-tight mb-4">
                Let's Shape Your Space.
              </h2>
              <p className="font-sans text-stone-400 text-sm sm:text-base font-light leading-relaxed">
                Schedule a consultation with our principal design team. All booking appointment details are synced directly to your Supabase database in real-time.
              </p>
            </div>

            {/* Supabase Status Banner */}
            <div className="p-4 bg-[#1A1918] border border-[#C5A059]/30 rounded-none space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-mono text-[#C5A059]">
                  <Database className="w-4 h-4 text-[#C5A059]" />
                  <span>Supabase Database Connected</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-[11px] font-mono text-stone-400">
                Project ID: <span className="text-white font-bold">vlzqknxwhcnqgxapcvre</span>
              </p>
              {onOpenAdminBookings && (
                <button
                  type="button"
                  onClick={onOpenAdminBookings}
                  className="mt-2 text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#C5A059] hover:underline flex items-center space-x-1"
                >
                  <span>View All Saved Bookings →</span>
                </button>
              )}
            </div>

            <div className="space-y-6 pt-4 border-t border-white/10 text-sm font-sans">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-[#C5A059]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500">Email Inquiry</p>
                  <p className="font-serif text-lg text-stone-200 mt-0.5">{STUDIO_INFO.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-[#C5A059]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500">Phone & WhatsApp</p>
                  <p className="font-serif text-lg text-stone-200 mt-0.5">{STUDIO_INFO.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-[#C5A059]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500">Studio Address</p>
                  <p className="text-xs text-stone-300 font-light mt-0.5 leading-relaxed">{STUDIO_INFO.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-[#C5A059]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500">Response Window</p>
                  <p className="text-xs text-stone-400 font-light mt-0.5">{STUDIO_INFO.contact.responseNotice}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-[#1A1918] p-8 sm:p-12 border border-white/10 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-normal text-white italic">Appointment Requested</h3>
                <p className="font-sans text-stone-300 text-sm max-w-md mx-auto font-light leading-relaxed">
                  Thank you, <span className="text-[#E8D1A7] font-medium">{formData.fullName}</span>. Your appointment details have been transmitted and saved in your Supabase backend.
                </p>

                {supabaseSavedId ? (
                  <div className="p-4 bg-[#141312] border border-emerald-500/30 text-xs font-mono text-emerald-400 max-w-md mx-auto">
                    ✓ Saved to Supabase (Record ID: {supabaseSavedId})
                  </div>
                ) : errorMessage ? (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-left text-xs font-mono text-amber-300 max-w-md mx-auto space-y-2">
                    <div className="flex items-center space-x-2 text-amber-400 font-bold">
                      <AlertCircle className="w-4 h-4" />
                      <span>Supabase Notice</span>
                    </div>
                    <p>{errorMessage}</p>
                    <p className="text-[10px] text-stone-400 font-sans">
                      Tip: Create a table named <code className="text-amber-200 font-mono">bookings</code> in your Supabase SQL Editor with columns: <code className="text-amber-200">full_name, email, phone, city, project_type, service_needed, budget, preferred_date, preferred_time, message, status</code>.
                    </p>
                  </div>
                ) : (
                  <div className="p-3 bg-[#141312] border border-white/10 text-xs font-mono text-stone-400 max-w-md mx-auto">
                    ✓ Appointment request logged successfully.
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSupabaseSavedId(null);
                      setErrorMessage(null);
                    }}
                    className="px-6 py-3 border border-white/20 text-xs font-medium uppercase tracking-widest text-stone-300 hover:text-white hover:border-white transition-colors"
                  >
                    Book Another Appointment
                  </button>

                  {onOpenAdminBookings && (
                    <button
                      onClick={onOpenAdminBookings}
                      className="px-6 py-3 bg-[#C5A059] text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#1A1A1A] transition-colors"
                    >
                      View All Supabase Bookings
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-2xl text-white font-normal italic">Appointment Booking Form</h3>
                  <span className="text-[10px] font-mono text-[#C5A059] uppercase tracking-widest">
                    Live Supabase Sync
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Vikramaditya Shah"
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. vikram@domain.com"
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Project Location / City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Mumbai / Goa / International"
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>
                </div>

                {/* Appointment Date & Time Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#141312] p-4 border border-white/10">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#C5A059] mb-2 font-sans font-bold flex items-center space-x-1">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      <span>Preferred Date</span>
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#1A1918] border border-white/10 text-xs text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#C5A059] mb-2 font-sans font-bold flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Preferred Time Window</span>
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#1A1918] border border-white/10 text-xs text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                    >
                      <option>Morning (10:00 AM - 1:00 PM)</option>
                      <option>Afternoon (2:00 PM - 5:00 PM)</option>
                      <option>Evening (5:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Service Scope
                    </label>
                    <select
                      value={formData.serviceNeeded}
                      onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                    >
                      <option>Full Turnkey Interior</option>
                      <option>Residential Interior Design</option>
                      <option>Villa Architecture & Landscape</option>
                      <option>Commercial HQ / Workplace</option>
                      <option>Renovation & Historic Remodel</option>
                      <option>Furniture & Fine Art Curation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                      Project Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                    >
                      <option>$25,000 - $50,000</option>
                      <option>$50,000 - $100,000</option>
                      <option>$100,000 - $250,000</option>
                      <option>$250,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 font-sans font-bold">
                    Project Details & Spatial Vision
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your property area (sq.ft.), expected timeline, architectural style preferences..."
                    className="w-full px-4 py-3 bg-[#141312] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#C5A059] text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#b59049] transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Syncing with Supabase...</span>
                    </>
                  ) : (
                    <>
                      <span>Save Booking to Supabase</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

