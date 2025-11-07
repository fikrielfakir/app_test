import { supabase } from './supabaseClient';
import { CreateReviewData, UpdateReviewData } from '../../types';

export const reviewService = {
  createReview: async (userId: string, data: CreateReviewData) => {
    const { data: review, error } = await supabase
      .from('reviews')
      .insert({
        user_id: userId,
        ...data,
      })
      .select()
      .single();

    if (error) throw error;

    await supabase.rpc('update_restaurant_rating', {
      restaurant_id: data.restaurant_id,
    });

    return review;
  },

  getReviews: async (restaurantId: string, page: number = 1, limit: number = 20) => {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from('reviews')
      .select(`
        *,
        user:users(first_name, last_name, profile_image)
      `, { count: 'exact' })
      .eq('restaurant_id', restaurantId)
      .range(from, to)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      data,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: count ? Math.ceil(count / limit) : 0,
        hasMore: count ? to < count - 1 : false,
      },
    };
  },

  updateReview: async (id: string, updates: UpdateReviewData) => {
    const { data, error } = await supabase
      .from('reviews')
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

  deleteReview: async (id: string) => {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
