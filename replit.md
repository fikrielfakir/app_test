# JAW Restaurant App

## Project Overview
JAW is a comprehensive restaurant discovery and booking application built with React Native (Expo) and Supabase. The app allows users to discover restaurants, make bookings, write reviews, and manage their dining experiences.

### Tech Stack
- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **State Management**: React Context + Zustand
- **Navigation**: React Navigation
- **UI Framework**: Tamagui + NativeWind
- **Icons**: Lucide React Native

## Recent Changes
- **November 7, 2025**: Complete project structure reorganization
  - Implemented comprehensive folder structure with proper separation of concerns
  - Created all type definitions for User, Restaurant, Booking, Review, etc.
  - Set up service layer with Supabase integration
  - Implemented context providers for Auth, User, Theme, Language, and Notifications
  - Created utility functions and constants for the entire app
  - Added configuration files for Supabase, Stripe, Firebase, and Maps

## Project Architecture

### Directory Structure
```
src/
├── app/                    # Legacy Expo Router structure (to be migrated)
├── assets/                 # Static resources (images, fonts, animations)
├── components/             # Reusable UI components
│   ├── common/            # Common components (Button, Input, Card, etc.)
│   ├── forms/             # Form components
│   ├── restaurant/        # Restaurant-specific components
│   ├── booking/           # Booking components
│   ├── review/            # Review components
│   ├── story/             # Story components
│   ├── navigation/        # Navigation components
│   └── layout/            # Layout components
├── config/                # Configuration files
│   ├── supabase.config.ts
│   ├── stripe.config.ts
│   ├── firebase.config.ts
│   ├── maps.config.ts
│   └── env.config.ts
├── constants/             # App constants
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   ├── sizes.ts
│   ├── routes.ts
│   ├── api.constants.ts
│   ├── regex.ts
│   └── config.ts
├── contexts/              # React Context providers
│   ├── AuthContext.tsx
│   ├── UserContext.tsx
│   ├── ThemeContext.tsx
│   ├── LanguageContext.tsx
│   └── NotificationContext.tsx
├── features/              # Feature modules
├── hooks/                 # Custom React hooks
├── lib/                   # Existing library integrations
├── screens/               # App screens (organized by feature)
│   ├── auth/
│   ├── home/
│   ├── restaurant/
│   ├── booking/
│   ├── profile/
│   ├── settings/
│   ├── subscription/
│   ├── partner/
│   ├── support/
│   ├── notifications/
│   └── stories/
├── services/              # API and service integrations
│   ├── supabase/         # Supabase services
│   │   ├── supabaseClient.ts
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   ├── restaurant.service.ts
│   │   ├── booking.service.ts
│   │   ├── review.service.ts
│   │   ├── category.service.ts
│   │   ├── favorite.service.ts
│   │   ├── notification.service.ts
│   │   └── storage.service.ts
│   ├── api/
│   ├── payment/
│   ├── location/
│   └── push-notifications/
├── store/                 # Zustand stores
├── theme/                 # Theme configuration
├── types/                 # TypeScript type definitions
│   ├── index.ts          # Main types (User, Restaurant, Booking, Review, etc.)
│   ├── auth.types.ts
│   ├── user.types.ts
│   ├── restaurant.types.ts
│   ├── booking.types.ts
│   ├── review.types.ts
│   ├── category.types.ts
│   ├── notification.types.ts
│   ├── payment.types.ts
│   ├── subscription.types.ts
│   ├── story.types.ts
│   ├── navigation.types.ts
│   └── api.types.ts
└── utils/                 # Utility functions
    ├── validation.ts
    ├── formatting.ts
    ├── date.utils.ts
    ├── string.utils.ts
    ├── image.utils.ts
    ├── storage.utils.ts
    ├── permissions.utils.ts
    ├── error.utils.ts
    └── analytics.utils.ts
```

## Key Features

### 1. Authentication
- User registration and login
- Email verification
- Password reset
- Social authentication (planned)
- User types: Customer, Restaurant Owner, Admin

### 2. Restaurant Discovery
- Browse restaurants by category
- Search with filters (cuisine, price range, location, rating)
- Nearby restaurants with geolocation
- Restaurant details with gallery, menu, reviews
- Favorites and bookmarks

### 3. Booking System
- Create, view, and manage bookings
- Real-time booking status updates
- Booking confirmation codes
- Cancellation with reasons
- Booking history

### 4. Reviews & Ratings
- Write and submit reviews
- Upload review images
- Restaurant owner responses
- Rating aggregation
- Helpful votes

### 5. Stories
- Instagram-style stories for restaurants
- View and create stories
- Story expiration
- View counts

### 6. Subscription (Premier Plan)
- Free and Premier tiers
- Subscription management
- Payment processing with Stripe
- Auto-renewal

### 7. Multi-language Support
- English, Spanish, French, German, Arabic
- RTL support for Arabic
- Language persistence

### 8. Dark Mode
- System-wide dark mode
- Theme toggle
- Custom color schemes

### 9. Push Notifications
- Booking reminders
- Review notifications
- Promotional notifications
- Firebase Cloud Messaging integration

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Supabase
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key

# Google Maps
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key

# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_key
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

## Development Setup

### Prerequisites
- Node.js 20.x
- npm or yarn
- Expo CLI
- Supabase account
- Stripe account (for payments)
- Google Maps API key (for maps)
- Firebase account (for push notifications)

### Installation
```bash
npm install --legacy-peer-deps
```

### Running the App
```bash
npm run web      # Web development
npm start        # All platforms
npm run android  # Android
npm run ios      # iOS
```

### Port Configuration
- Web server runs on port 5000 (configured for Replit webview)
- Metro bundler on default Expo ports

## Database Schema

### Main Tables
- `users` - User profiles and authentication data
- `restaurants` - Restaurant information
- `bookings` - Restaurant bookings
- `reviews` - User reviews
- `categories` - Restaurant categories
- `favorites` - User favorite restaurants
- `bookmarks` - User bookmarked restaurants
- `notifications` - User notifications
- `subscriptions` - User subscription data
- `payments` - Payment transactions
- `stories` - Restaurant stories
- `restaurant_images` - Restaurant image gallery
- `menu_items` - Restaurant menu items

## Service Layer

### Supabase Services
All Supabase interactions are centralized in the `src/services/supabase/` directory:

- **auth.service.ts**: Authentication operations
- **user.service.ts**: User profile management
- **restaurant.service.ts**: Restaurant CRUD operations
- **booking.service.ts**: Booking management
- **review.service.ts**: Review operations
- **category.service.ts**: Category fetching
- **favorite.service.ts**: Favorite management
- **notification.service.ts**: Notification handling
- **storage.service.ts**: File upload and storage

### Context Providers
Global state management using React Context:

- **AuthContext**: Authentication state and methods
- **UserContext**: User profile and updates
- **ThemeContext**: Theme toggle and colors
- **LanguageContext**: Multi-language support
- **NotificationContext**: Notifications and unread counts

## Utilities

### Validation
- Email, phone, password validation
- Rating and party size validation
- Required field validation

### Formatting
- Currency formatting
- Phone number formatting
- Distance formatting
- Text truncation

### Date Utilities
- Date and time formatting
- Relative time (e.g., "2h ago")
- Future date checking
- Date arithmetic

### String Utilities
- Slugification
- Random string generation
- Confirmation code generation
- Email masking

### Image Utilities
- Image URL generation
- Thumbnail generation
- Image type and size validation
- Placeholder images

## User Preferences
- Dark mode: User prefers system default
- Language: English (default)
- Coding style: TypeScript with strong typing
- Component structure: Functional components with hooks
- File organization: Feature-based folder structure

## Next Steps
1. Migrate existing screens to new `/screens` structure
2. Update navigation to use new structure
3. Implement remaining service files (payment, location, push notifications)
4. Create UI components in `/components` structure
5. Set up Supabase database schema
6. Configure Stripe payment integration
7. Set up Firebase for push notifications
8. Add comprehensive testing

## Important Notes

### Type Vocabulary
**Current Implementation**:
- Legacy code uses `'diner' | 'owner'` for user types
- New type system in `/src/types/` uses `'customer' | 'restaurant_owner' | 'admin'`
- Both systems coexist during migration period

**Migration Path** (Future):
1. Gradually migrate stores and components to new type vocabulary
2. Update Supabase schema to use new types
3. Remove legacy type definitions from `src/types/models.ts`
4. Consolidate on single source of truth in `src/types/index.ts`

**Current Alignment**:
- `RootNavigator` uses legacy `'diner'` type
- `WelcomeScreen` uses legacy `'diner'` type
- Auth stores use legacy `'diner' | 'owner'`
- New services ready for `'customer' | 'restaurant_owner' | 'admin'` migration

### Technical Notes
- Using `--legacy-peer-deps` for npm install due to Tamagui peer dependency conflicts
- Web server binds to 0.0.0.0:5000 for Replit compatibility
- All environment variables use `EXPO_PUBLIC_` prefix for client-side access
- Project uses Expo Router for navigation (to be fully integrated)
- New folder structure coexists with legacy `/src/app/` structure

## Contact & Support
- Support Email: support@jaw-app.com
- Documentation: In development
- Issue Tracker: GitHub (to be set up)
