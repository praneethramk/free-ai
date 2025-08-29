# Deployment Guide

This guide explains how to deploy the AI Chat Platform to various hosting providers.

## Prerequisites

Before deploying, ensure you have:

1. A GitHub/GitLab/Bitbucket repository with your code
2. Accounts with your chosen hosting provider (Vercel, Netlify, etc.)
3. Environment variables configured (see below)

## Environment Variables

You must set the following environment variables in your hosting provider's dashboard:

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

## Vercel Deployment

### Automatic Deployment

1. Push your code to a GitHub repository
2. Go to [Vercel](https://vercel.com) and create a new project
3. Connect your GitHub repository
4. Set the environment variables in the Vercel dashboard
5. Deploy!

### Manual Deployment

Install the Vercel CLI:
```bash
npm install -g vercel
```

Deploy to production:
```bash
vercel --prod
```

## Netlify Deployment

### Automatic Deployment

1. Push your code to a GitHub repository
2. Go to [Netlify](https://netlify.com) and create a new site
3. Connect your GitHub repository
4. Set the build command to `npm run build`
5. Set the publish directory to `.next`
6. Set the environment variables in the Netlify dashboard
7. Deploy!

### Manual Deployment

Install the Netlify CLI:
```bash
npm install -g netlify-cli
```

Deploy to production:
```bash
netlify deploy --prod
```

## Docker Deployment

Build and run with Docker:
```bash
# Build the Docker image
docker build -t ai-chat-platform .

# Run with docker-compose
docker-compose up -d
```

The application will be available at `http://localhost:3000`.

## Custom Domain

To use a custom domain:

1. In your hosting provider's dashboard, add your custom domain
2. Update your `NEXTAUTH_URL` environment variable to use your custom domain
3. Configure DNS records as instructed by your hosting provider

## Monitoring and Analytics

After deployment, you can monitor your application using:

- Vercel/Netlify analytics dashboards
- Sentry for error tracking
- Custom logging solutions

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