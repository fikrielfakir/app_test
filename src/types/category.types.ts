export interface CategoryWithCount {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  restaurant_count: number;
  display_order: number;
}
