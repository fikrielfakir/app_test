import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppTabParamList>;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  ResetPassword: { token: string };
  VerifyEmail: { email: string };
};

export type AppTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  BookingsTab: NavigatorScreenParams<BookingStackParamList>;
  StoriesTab: undefined;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
  Category: { categoryId: string; categoryName: string };
  SearchResults: { query: string };
  RestaurantDetail: { restaurantId: string };
  RestaurantMenu: { restaurantId: string };
  RestaurantReviews: { restaurantId: string };
  RestaurantGallery: { restaurantId: string };
  RestaurantMap: { restaurantId: string };
};

export type BookingStackParamList = {
  BookingList: undefined;
  Booking: { restaurantId: string };
  BookingDetail: { bookingId: string };
  BookingHistory: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  MyRestaurants: undefined;
  BusinessAnalytics: undefined;
  Favorites: undefined;
  Bookmarks: undefined;
  Settings: undefined;
  AccountSettings: undefined;
  NotificationSettings: undefined;
  PaymentMethods: undefined;
  AddPaymentMethod: undefined;
  Language: undefined;
  PremierPlan: undefined;
  Subscription: undefined;
  SubscriptionSuccess: undefined;
  BecomePartner: undefined;
  RegisterRestaurant: undefined;
  PartnerSuccess: undefined;
  FAQ: undefined;
  ContactUs: undefined;
  Terms: undefined;
  PrivacyPolicy: undefined;
  Notifications: undefined;
};
