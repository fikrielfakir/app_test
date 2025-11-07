export const trackEvent = (eventName: string, properties?: Record<string, any>): void => {
  console.log('Track Event:', eventName, properties);
};

export const trackScreenView = (screenName: string): void => {
  console.log('Track Screen View:', screenName);
};

export const trackUserAction = (action: string, details?: Record<string, any>): void => {
  console.log('Track User Action:', action, details);
};

export const setUserProperties = (properties: Record<string, any>): void => {
  console.log('Set User Properties:', properties);
};

export const ANALYTICS_EVENTS = {
  SIGN_UP: 'sign_up',
  SIGN_IN: 'sign_in',
  SIGN_OUT: 'sign_out',
  BOOKING_CREATED: 'booking_created',
  BOOKING_CANCELLED: 'booking_cancelled',
  REVIEW_SUBMITTED: 'review_submitted',
  RESTAURANT_VIEWED: 'restaurant_viewed',
  SEARCH_PERFORMED: 'search_performed',
  FAVORITE_ADDED: 'favorite_added',
  FAVORITE_REMOVED: 'favorite_removed',
  SUBSCRIPTION_STARTED: 'subscription_started',
  PAYMENT_COMPLETED: 'payment_completed',
};
