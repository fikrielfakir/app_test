export interface PaymentMethod {
  id: string;
  user_id: string;
  type: 'card' | 'paypal';
  last_four: string | null;
  brand: string | null;
  exp_month: number | null;
  exp_year: number | null;
  is_default: boolean;
  created_at: string;
}

export interface CreatePaymentData {
  amount: number;
  currency: string;
  payment_method: string;
  subscription_id?: string;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret: string;
}
