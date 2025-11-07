export const APP_CONFIG = {
  name: 'JAW',
  version: '1.0.0',
  description: 'Discover the perfect vibe for every occasion',
  supportEmail: 'support@jaw-app.com',
  termsUrl: 'https://jaw-app.com/terms',
  privacyUrl: 'https://jaw-app.com/privacy',
};

export const BOOKING_CONFIG = {
  maxPartySize: 20,
  minPartySize: 1,
  maxAdvanceBookingDays: 90,
  cancellationHours: 2,
};

export const REVIEW_CONFIG = {
  maxRating: 5,
  minRating: 1,
  maxCommentLength: 500,
  maxTitleLength: 100,
  maxImages: 5,
};

export const SUBSCRIPTION_CONFIG = {
  premierPlanMonthlyPrice: 9.99,
  premierPlanYearlyPrice: 99.99,
  currency: 'USD',
};

export const UPLOAD_CONFIG = {
  maxImageSize: 5 * 1024 * 1024,
  allowedImageTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  maxVideoSize: 50 * 1024 * 1024,
  allowedVideoTypes: ['video/mp4', 'video/quicktime'],
};

export const PAGINATION_CONFIG = {
  defaultLimit: 20,
  maxLimit: 100,
};

export const CACHE_CONFIG = {
  defaultTTL: 5 * 60 * 1000,
  imageCacheTTL: 24 * 60 * 60 * 1000,
};
