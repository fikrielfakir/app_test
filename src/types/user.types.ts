export interface UpdateProfileData {
  first_name?: string;
  last_name?: string;
  phone?: string;
  bio?: string;
  profile_image?: string;
}

export interface UserSettings {
  language: string;
  dark_theme: boolean;
  notifications_enabled: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  profile_image: string | null;
  bio: string | null;
  user_type: 'customer' | 'restaurant_owner' | 'admin';
  is_verified: boolean;
  created_at: string;
}
