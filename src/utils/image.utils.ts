export const getImageUrl = (path: string | null, bucket: string = 'public'): string | null => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`;
};

export const generateThumbnailUrl = (url: string, width: number = 300): string => {
  if (!url) return '';
  return `${url}?width=${width}&quality=80`;
};

export const validateImageType = (type: string): boolean => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  return allowedTypes.includes(type.toLowerCase());
};

export const validateImageSize = (size: number, maxSizeMB: number = 5): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return size <= maxSizeBytes;
};

export const getPlaceholderImage = (type: 'restaurant' | 'user' | 'food'): string => {
  const placeholders = {
    restaurant: require('../assets/images/placeholders/restaurant-placeholder.png'),
    user: require('../assets/images/placeholders/user-avatar-placeholder.png'),
    food: require('../assets/images/placeholders/food-placeholder.png'),
  };
  return placeholders[type] || placeholders.restaurant;
};
