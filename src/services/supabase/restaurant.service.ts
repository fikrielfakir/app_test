import { supabase } from './supabaseClient';
import { RestaurantFilters } from '../../types';

export const restaurantService = {
  getRestaurants: async (filters?: RestaurantFilters, page: number = 1, limit: number = 20) => {
    let query = supabase
      .from('restaurants')
      .select('*', { count: 'exact' })
      .eq('is_active', true);

    if (filters?.cuisine_type) {
      query = query.eq('cuisine_type', filters.cuisine_type);
    }

    if (filters?.price_range) {
      query = query.eq('price_range', filters.price_range);
    }

    if (filters?.city) {
      query = query.eq('city', filters.city);
    }

    if (filters?.rating_min) {
      query = query.gte('average_rating', filters.rating_min);
    }

    if (filters?.search_query) {
      query = query.or(`name.ilike.%${filters.search_query}%,description.ilike.%${filters.search_query}%`);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await query
      .range(from, to)
      .order('average_rating', { ascending: false });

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

  getRestaurantById: async (id: string) => {
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  getRestaurantsByCategory: async (categoryId: string, page: number = 1, limit: number = 20) => {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from('restaurant_categories')
      .select('restaurant:restaurants(*)', { count: 'exact' })
      .eq('category_id', categoryId)
      .range(from, to);

    if (error) throw error;

    return {
      data: data.map((item: any) => item.restaurant),
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: count ? Math.ceil(count / limit) : 0,
        hasMore: count ? to < count - 1 : false,
      },
    };
  },

  getNearbyRestaurants: async (latitude: number, longitude: number, radiusKm: number = 10) => {
    const { data, error } = await supabase.rpc('get_nearby_restaurants', {
      lat: latitude,
      lng: longitude,
      radius_km: radiusKm,
    });

    if (error) throw error;
    return data;
  },
};
