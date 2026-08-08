import React, { useEffect, useState } from 'react';
import { X, Database, RefreshCw, Calendar, Mail, Phone, MapPin, User, CheckCircle, Clock, AlertTriangle, Code, Copy, Check } from 'lucide-react';
import { fetchBookingsFromSupabase, BookingAppointment } from '../lib/supabase';

interface AdminBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SQL_SCHEMA_EXAMPLE = `-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/vlzqknxwhcnqgxapcvre/sql/new)

CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT,
  project_type TEXT,
  service_needed TEXT,
  budget TEXT,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow public insertion of appointment bookings
CREATE POLICY "Allow anonymous appointment creation" 
ON public.bookings FOR INSERT 
WITH CHECK (true);

-- Allow public reading of appointments (or restrict as needed)
CREATE POLICY "Allow reading appointments" 
ON public.bookings FOR SELECT 
USING (true);`;

export const AdminBookingsModal: React.FC<AdminBookingsModalProps> = ({ isOpen, onClose }) => {
  const [bookings, setBookings] = useState<BookingAppointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [tableUsed, setTableUsed] = useState('bookings');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSql, setShowSql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetchBookingsFromSupabase();
      setBookings(res.bookings);
      setTableUsed(res.tableUsed);
      if (res.error && res.bookings.length === 0) {
        setErrorMsg(res.error);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error fetching bookings from Supabase');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const handleCopySql = () => {
    navigator.clipboard.writeText(SQL_SCHEMA_EXAMPLE);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#1A1918] text-white w-full max-w-5xl rounded-none border border-[#C5A059]/30 shadow-2xl overflow-hidden relative my-8">
        {/* Header */}
        <div className="px-6 py-5 bg-[#141312] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#C5A059]/20 text-[#C5A059]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-serif text-xl font-normal text-white italic">Supabase Appointments Manager</h3>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-mono rounded">
                  Connected: vlzqknxwhcnqgxapcvre
                </span>
              </div>
              <p className="text-[11px] font-mono text-stone-400">
                Table: <code className="text-[#C5A059] font-bold">{tableUsed}</code> | Total Records: {bookings.length}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="p-2 text-stone-400 hover:text-white hover:bg-white/5 transition-colors flex items-center space-x-1.5 text-xs font-mono"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#C5A059]' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* SQL Schema helper toggle banner */}
        <div className="bg-[#141312]/80 px-6 py-3 border-b border-white/10 flex items-center justify-between text-xs font-sans">
          <div className="flex items-center space-x-2 text-stone-300">
            <Code className="w-4 h-4 text-[#C5A059]" />
            <span>Need to initialize or inspect the Supabase table schema?</span>
          </div>
          <button
            onClick={() => setShowSql(!showSql)}
            className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] hover:underline"
          >
            {showSql ? 'Hide SQL Script' : 'View SQL Table Setup Script'}
          </button>
        </div>

        {/* SQL Code Box */}
        {showSql && (
          <div className="p-6 bg-black/90 border-b border-white/10 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-stone-400">
              <span>SQL Schema Script for Supabase Dashboard:</span>
              <button
                onClick={handleCopySql}
                className="px-3 py-1 bg-[#C5A059] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex items-center space-x-1"
              >
                {copiedSql ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedSql ? 'Copied!' : 'Copy SQL'}</span>
              </button>
            </div>
            <pre className="p-4 bg-[#141312] text-stone-300 border border-white/10 overflow-x-auto text-[11px] leading-relaxed">
              {SQL_SCHEMA_EXAMPLE}
            </pre>
          </div>
        )}

        {/* Body */}
        <div className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-sans space-y-2">
              <div className="flex items-center space-x-2 font-bold text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Supabase Table Alert</span>
              </div>
              <p>{errorMsg}</p>
              <p className="text-stone-400">
                Click <strong>"View SQL Table Setup Script"</strong> above to copy the quick setup script and paste it into your Supabase SQL Editor.
              </p>
            </div>
          )}

          {loading ? (
            <div className="py-20 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto" />
              <p className="text-xs font-mono text-stone-400">Fetching records from Supabase project vlzqknxwhcnqgxapcvre...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="py-16 text-center bg-[#141312] border border-white/10 p-8 space-y-4">
              <Database className="w-10 h-10 text-stone-600 mx-auto" />
              <h4 className="font-serif text-2xl text-stone-300 italic">No Appointment Records Found Yet</h4>
              <p className="text-xs text-stone-400 font-light max-w-md mx-auto">
                Appointments submitted through the booking form on the homepage will immediately appear here in real-time.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, i) => (
                <div
                  key={booking.id || i}
                  className="bg-[#141312] p-5 border border-white/10 hover:border-[#C5A059]/50 transition-colors space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center font-serif text-sm font-bold">
                        {booking.full_name ? booking.full_name.charAt(0).toUpperCase() : 'A'}
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-white font-normal">{booking.full_name}</h4>
                        <span className="text-[10px] font-mono text-stone-400">{booking.service_needed || 'Interior Consultation'}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                        {booking.status || 'pending'}
                      </span>
                      {booking.created_at && (
                        <span className="text-[10px] font-mono text-stone-500">
                          {new Date(booking.created_at).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-sans">
                    <div className="flex items-center space-x-2 text-stone-300">
                      <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span className="truncate">{booking.email}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-stone-300">
                      <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{booking.phone}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-stone-300">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{booking.city || 'N/A'}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-stone-300">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>
                        {booking.preferred_date || 'Flex'} ({booking.preferred_time || 'Anytime'})
                      </span>
                    </div>
                  </div>

                  {booking.message && (
                    <div className="p-3 bg-[#1A1918] border border-white/5 text-xs text-stone-300 font-light italic">
                      "{booking.message}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#141312] border-t border-white/10 flex items-center justify-between text-xs font-mono text-stone-400">
          <span>Supabase Host: https://vlzqknxwhcnqgxapcvre.supabase.co</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/10 hover:bg-white text-stone-300 hover:text-black transition-colors font-sans uppercase tracking-widest text-[10px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
