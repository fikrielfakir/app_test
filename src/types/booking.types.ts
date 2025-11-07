export interface CreateBookingData {
  restaurant_id: string;
  booking_date: string;
  booking_time: string;
  party_size: number;
  special_requests?: string;
}

export interface UpdateBookingData {
  booking_date?: string;
  booking_time?: string;
  party_size?: number;
  special_requests?: string;
}

export interface BookingStatus {
  status: 'pending' | 'confirmed' | 'approved' | 'cancelled' | 'completed';
  updated_at: string;
}

export interface BookingWithDetails {
  id: string;
  user_id: string;
  restaurant_id: string;
  restaurant_name: string;
  restaurant_image: string | null;
  booking_date: string;
  booking_time: string;
  party_size: number;
  status: 'pending' | 'confirmed' | 'approved' | 'cancelled' | 'completed';
  special_requests: string | null;
  confirmation_code: string | null;
  created_at: string;
}
