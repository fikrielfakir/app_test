export const envConfig = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || '',
  appEnv: process.env.APP_ENV || 'development',
  isDevelopment: process.env.APP_ENV === 'development',
  isProduction: process.env.APP_ENV === 'production',
};
