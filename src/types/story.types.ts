export interface CreateStoryData {
  restaurant_id: string;
  media_url: string;
  media_type: 'image' | 'video';
  duration: number;
}

export interface StoryWithRestaurant {
  id: string;
  restaurant_id: string;
  restaurant_name: string;
  restaurant_logo: string | null;
  media_url: string;
  media_type: 'image' | 'video';
  duration: number;
  views_count: number;
  is_viewed: boolean;
  expires_at: string;
  created_at: string;
}

export interface StoryView {
  id: string;
  story_id: string;
  user_id: string;
  viewed_at: string;
}
