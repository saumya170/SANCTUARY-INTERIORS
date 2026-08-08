import { createClient } from '@supabase/supabase-js';

const meta = import.meta as unknown as { env?: { VITE_SUPABASE_URL?: string; VITE_SUPABASE_ANON_KEY?: string } };
const SUPABASE_URL = meta.env?.VITE_SUPABASE_URL || 'https://vlzqknxwhcnqgxapcvre.supabase.co';
const SUPABASE_ANON_KEY = meta.env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable__E9oWNrA9HofEf8FpaSbZQ_1Qqff0vR';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface BookingAppointment {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  project_type?: string;
  service_needed?: string;
  budget?: string;
  preferred_date?: string;
  preferred_time?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

/**
 * Saves a booking appointment to Supabase.
 * Tries 'bookings' table first, then 'appointments' if needed.
 */
export async function saveBookingToSupabase(booking: BookingAppointment) {
  // Attempt insert into 'bookings' table
  const { data, error } = await supabase
    .from('bookings')
    .insert([
      {
        full_name: booking.full_name,
        email: booking.email,
        phone: booking.phone,
        city: booking.city,
        project_type: booking.project_type,
        service_needed: booking.service_needed,
        budget: booking.budget,
        preferred_date: booking.preferred_date,
        preferred_time: booking.preferred_time,
        message: booking.message,
        status: booking.status || 'pending',
      },
    ])
    .select();

  if (error) {
    console.warn('Primary insert into "bookings" table error, trying "appointments":', error.message);
    // Fallback attempt into 'appointments' table
    const fallback = await supabase
      .from('appointments')
      .insert([
        {
          full_name: booking.full_name,
          email: booking.email,
          phone: booking.phone,
          city: booking.city,
          project_type: booking.project_type,
          service_needed: booking.service_needed,
          budget: booking.budget,
          preferred_date: booking.preferred_date,
          preferred_time: booking.preferred_time,
          message: booking.message,
          status: booking.status || 'pending',
        },
      ])
      .select();

    if (fallback.error) {
      throw error; // throw original error
    }
    return fallback.data;
  }

  return data;
}

/**
 * Fetches all booking appointments from Supabase
 */
export async function fetchBookingsFromSupabase(): Promise<{ bookings: BookingAppointment[]; tableUsed: string; error?: string }> {
  // Try 'bookings'
  const resBookings = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (!resBookings.error && resBookings.data) {
    return { bookings: resBookings.data, tableUsed: 'bookings' };
  }

  // Try 'appointments'
  const resAppointments = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false });

  if (!resAppointments.error && resAppointments.data) {
    return { bookings: resAppointments.data, tableUsed: 'appointments' };
  }

  return {
    bookings: [],
    tableUsed: 'bookings',
    error: resBookings.error?.message || resAppointments.error?.message || 'Table not found',
  };
}
