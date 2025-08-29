# Deployment Guide

## Prerequisites

- Docker and Docker Compose
- Node.js 18+
- PostgreSQL
- Redis
- API keys for AI providers

## Environment Setup

Create a `.env.production` file with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Redis
REDIS_URL=redis://host:port

# AI Provider Keys
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_GENAI_API_KEY=your_google_key

# Authentication
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=https://yourdomain.com

# Ad Network
AD_SDK_PUBLIC_KEY=your_ad_sdk_key
AD_SDK_PUBLISHER_ID=your_publisher_id

# Observability
SENTRY_DSN=your_sentry_dsn
OTEL_EXPORTER_OTLP_ENDPOINT=your_otlp_endpoint
```

## Local Development

1. Start services with Docker Compose:
   ```bash
   docker-compose up -d
   ```

2. Run database migrations:
   ```bash
   npm run db:migrate
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Production Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Database Migration

Run migrations in production:
```bash
npm run db:migrate:prod
```

### Environment-Specific Configuration

#### Staging
```env
NODE_ENV=production
NEXT_PUBLIC_APP_ENV=staging
```

#### Production
```env
NODE_ENV=production
NEXT_PUBLIC_APP_ENV=production
```

## Monitoring and Observability

### Sentry Setup

1. Create a Sentry project
2. Set `SENTRY_DSN` environment variable
3. Configure error boundaries in React components

### OpenTelemetry

1. Set `OTEL_EXPORTER_OTLP_ENDPOINT`
2. Configure tracing in application code
3. Set up Grafana for visualization

## Scaling

### Horizontal Scaling

- Vercel automatically scales the frontend
- Use load balancers for backend services
- Implement database connection pooling

### Database Scaling

- Use read replicas for heavy read workloads
- Implement caching strategies
- Consider database sharding for large datasets

### Redis Scaling

- Use Redis Cluster for high availability
- Implement proper key expiration policies
- Monitor memory usage and evictions

## Backup and Recovery

### Database Backup

```bash
# Create backup
pg_dump -h host -U user database > backup.sql

# Restore backup
psql -h host -U user database < backup.sql
```

### Disaster Recovery

1. Maintain regular backups
2. Test restore procedures monthly
3. Implement multi-region deployment
4. Use infrastructure-as-code for quick recovery

## Security Considerations

### TLS/SSL

- Use HTTPS for all production traffic
- Implement HSTS headers
- Regularly update SSL certificates

### API Security

- Implement rate limiting
- Use API keys for third-party integrations
- Validate and sanitize all inputs
- Implement proper authentication and authorization

### Data Protection

- Encrypt sensitive data at rest
- Use parameterized queries to prevent SQL injection
- Implement proper data retention policies
- Comply with GDPR/DPDP regulations