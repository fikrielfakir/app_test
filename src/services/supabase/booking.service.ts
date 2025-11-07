import { supabase } from './supabaseClient';
import { CreateBookingData, UpdateBookingData } from '../../types';
import { generateConfirmationCode } from '../../utils/string.utils';

export const bookingService = {
  createBooking: async (userId: string, data: CreateBookingData) => {
    const confirmationCode = generateConfirmationCode();

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        user_id: userId,
        ...data,
        confirmation_code: confirmationCode,
        status: 'pending',
      })
      .select()
      .single();

    if (error) throw error;
    return booking;
  },

  getBookings: async (userId: string, status?: string) => {
    let query = supabase
      .from('bookings')
      .select(`
        *,
        restaurant:restaurants(name, address, city)
      `)
      .eq('user_id', userId);

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query.order('booking_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  getBookingById: async (id: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        restaurant:restaurants(*),
        user:users(first_name, last_name, phone)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  updateBooking: async (id: string, updates: UpdateBookingData) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  cancelBooking: async (id: string, reason?: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'cancelled',
        cancellation_reason: reason,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
