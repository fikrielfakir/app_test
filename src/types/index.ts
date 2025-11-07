export interface User {
  id: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  profile_image: string | null;
  bio: string | null;
  user_type: 'customer' | 'restaurant_owner' | 'admin';
  is_verified: boolean;
  language: string;
  dark_theme: boolean;
  created_at: string;
  updated_at: string;
}

export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  address: string;
  city: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  cuisine_type: string | null;
  price_range: '$' | '$$' | '$$$' | '$$$$' | null;
  average_rating: number;
  total_reviews: number;
  is_verified: boolean;
  is_active: boolean;
  business_hours: Record<string, any> | null;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  restaurant_id: string;
  booking_date: string;
  booking_time: string;
  party_size: number;
  status: 'pending' | 'confirmed' | 'approved' | 'cancelled' | 'completed';
  special_requests: string | null;
  confirmation_code: string | null;
  cancellation_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  restaurant_id: string;
  booking_id: string | null;
  rating: number;
  title: string | null;
  comment: string | null;
  response: string | null;
  response_date: string | null;
  is_verified: boolean;
  helpful_count: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  restaurant_id: string;
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  restaurant_id: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'booking' | 'review' | 'promotion' | 'system';
  is_read: boolean;
  data: Record<string, any> | null;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_type: 'free' | 'premier';
  status: 'active' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string | null;
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string | null;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method: string;
  transaction_id: string | null;
  created_at: string;
}

export interface Story {
  id: string;
  restaurant_id: string;
  media_url: string;
  media_type: 'image' | 'video';
  duration: number;
  views_count: number;
  is_active: boolean;
  expires_at: string;
  created_at: string;
}

export * from './auth.types';
export * from './user.types';
export * from './restaurant.types';
export * from './booking.types';
export * from './review.types';
export * from './category.types';
export * from './notification.types';
export * from './payment.types';
export * from './subscription.types';
export * from './story.types';
export * from './navigation.types';
export * from './api.types';
