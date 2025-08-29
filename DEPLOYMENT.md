# Deployment Guide

## Prerequisites

1. Ensure you have built the application successfully:
   ```bash
   npm run build
   ```

2. Set up the required environment variables (see below)

## Environment Variables

Create a `.env.production` file with the following variables:

```env
# API Keys (required for AI models)
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_GENAI_API_KEY=your_google_key

# Database (required)
DATABASE_URL=your_postgres_url

# Redis (required)
REDIS_URL=your_redis_url

# Authentication (required)
NEXTAUTH_SECRET=your_auth_secret
NEXTAUTH_URL=your_deployment_url

# Observability (optional)
SENTRY_DSN=your_sentry_dsn
OTEL_EXPORTER_OTLP_ENDPOINT=your_otlp_endpoint

# Ads (required for ad functionality)
AD_SDK_PUBLIC_KEY=your_ad_sdk_key
AD_SDK_PUBLISHER_ID=your_publisher_id

# Region and Privacy (optional)
REGION_DEFAULT=US
PRIVACY_DEFAULT_PERSONALIZED=true

# Feature Flags (optional)
FEATURE_INTERSTITIAL=true
FEATURE_HOUSE_ADS=true
```

## Deployment Options

### Vercel Deployment

1. Push your code to a GitHub repository
2. Go to [Vercel](https://vercel.com) and create a new project
3. Connect your GitHub repository
4. Set the environment variables in the Vercel dashboard
5. Deploy!

### Netlify Deployment

1. Push your code to a GitHub repository
2. Go to [Netlify](https://netlify.com) and create a new site
3. Connect your GitHub repository
4. Set the build command to `npm run build`
5. Set the publish directory to `.next`
6. Set the environment variables in the Netlify dashboard
7. Deploy!

### Docker Deployment

Build and run with Docker:
```bash
# Build the Docker image
docker build -t ai-chat-platform .

# Run with docker-compose
docker-compose up -d
```

The application will be available at `http://localhost:3000`.

## Testing the Deployment

After deployment, you can test the application by:

1. Visiting the deployed URL
2. Testing the chat functionality with different models
3. Verifying that ads are displayed correctly
4. Checking that interstitial gates work as expected

## Monitoring

Set up monitoring for your deployed application:

1. Vercel/Netlify analytics dashboards
2. Sentry for error tracking
3. Custom logging solutions

## Troubleshooting

### Common Issues

1. **Environment variables not set**: Ensure all required environment variables are set in your hosting provider's dashboard.

2. **Database connection errors**: Verify your `DATABASE_URL` is correct and accessible from your hosting provider.

3. **Redis connection errors**: Verify your `REDIS_URL` is correct and accessible from your hosting provider.

4. **Build failures**: Check the build logs in your hosting provider's dashboard for specific error messages.

### Getting Help

If you encounter issues:

1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review the [Vercel documentation](https://vercel.com/docs) or [Netlify documentation](https://docs.netlify.com)
3. Open an issue on the GitHub repository