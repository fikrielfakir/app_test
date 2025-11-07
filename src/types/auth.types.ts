export interface SignUpData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  user_type: 'customer' | 'restaurant_owner';
}

export interface SignInData {
  email: string;
  password: string;
}

export interface ResetPasswordData {
  email: string;
}

export interface UpdatePasswordData {
  newPassword: string;
}

export interface AuthResponse {
  user: any;
  session: any;
  error: Error | null;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  session: any | null;
  loading: boolean;
}
