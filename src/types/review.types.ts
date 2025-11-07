export interface CreateReviewData {
  restaurant_id: string;
  booking_id?: string;
  rating: number;
  title?: string;
  comment?: string;
}

export interface UpdateReviewData {
  rating?: number;
  title?: string;
  comment?: string;
}

export interface ReviewWithUser {
  id: string;
  user_id: string;
  user_name: string;
  user_image: string | null;
  restaurant_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  response: string | null;
  response_date: string | null;
  is_verified: boolean;
  helpful_count: number;
  created_at: string;
}

export interface ReviewImage {
  id: string;
  review_id: string;
  image_url: string;
  created_at: string;
}
