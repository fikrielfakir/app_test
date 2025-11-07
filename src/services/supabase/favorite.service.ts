import { supabase } from './supabaseClient';

export const favoriteService = {
  getFavorites: async (userId: string) => {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        restaurant:restaurants(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  addFavorite: async (userId: string, restaurantId: string) => {
    const { data, error } = await supabase
      .from('favorites')
      .insert({
        user_id: userId,
        restaurant_id: restaurantId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  removeFavorite: async (userId: string, restaurantId: string) => {
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('restaurant_id', restaurantId);

    if (error) throw error;
  },

  isFavorite: async (userId: string, restaurantId: string): Promise<boolean> => {
    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', userId)
      .eq('restaurant_id', restaurantId)
      .single();

    return !error && !!data;
  },
};
