// Environment configuration
export const env = {
  // API Keys
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
  GOOGLE_GENAI_API_KEY: process.env.GOOGLE_GENAI_API_KEY,
  
  // Database
  DATABASE_URL: process.env.DATABASE_URL,
  
  // Redis
  REDIS_URL: process.env.REDIS_URL,
  
  // Authentication
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  
  // Observability
  SENTRY_DSN: process.env.SENTRY_DSN,
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  
  // Ads
  AD_SDK_PUBLIC_KEY: process.env.AD_SDK_PUBLIC_KEY,
  AD_SDK_PUBLISHER_ID: process.env.AD_SDK_PUBLISHER_ID,
  
  // Region and Privacy
  REGION_DEFAULT: process.env.REGION_DEFAULT || 'US',
  PRIVACY_DEFAULT_PERSONALIZED: process.env.PRIVACY_DEFAULT_PERSONALIZED === 'true',
  
  // Feature Flags
  FEATURE_INTERSTITIAL: process.env.FEATURE_INTERSTITIAL === 'true',
  FEATURE_HOUSE_ADS: process.env.FEATURE_HOUSE_ADS === 'true',
} as const;