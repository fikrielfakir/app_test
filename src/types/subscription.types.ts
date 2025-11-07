export interface SubscriptionPlan {
  id: string;
  name: string;
  type: 'free' | 'premier';
  price: number;
  currency: string;
  duration_days: number;
  features: string[];
  is_active: boolean;
}

export interface CreateSubscriptionData {
  plan_id: string;
  payment_method_id: string;
}

export interface SubscriptionWithPlan {
  id: string;
  user_id: string;
  plan_type: 'free' | 'premier';
  plan_name: string;
  status: 'active' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string | null;
  auto_renew: boolean;
  created_at: string;
}
