# AI Chat Platform

A production-ready, ad-funded multi-model AI chat platform with Web3 ad-network integration.

## Features

- **Multi-Model Support**: OpenAI, Anthropic, Google models with automatic routing
- **Ad Integration**: Leaderboard, sidebar, inline ads with Web3 ad network
- **Interstitial Gates**: Unskippable video ads that unlock more prompts
- **Usage Metering**: Token tracking with heavy-user bracketing
- **Privacy Focused**: GDPR/DPDP compliant with consent controls
- **Enterprise UX**: Clean interface like ChatGPT/Claude
- **Real-time Streaming**: SSE for token streaming responses

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + React Server Components
- **Styling**: Tailwind CSS + shadcn/ui primitives
- **State Management**: Zustand (client), React Query (server)
- **API**: tRPC for type-safe RPC
- **Database**: Prisma ORM with PostgreSQL
- **Caching**: Redis for rate limits and sessions
- **Authentication**: NextAuth with passwordless magic links
- **Observability**: Sentry + OpenTelemetry
- **Deployment**: Vercel + Fly.io + Railway

## Architecture

### Core Components

1. **Chat UI**
   - Left sidebar with conversations list
   - Main chat area with message bubbles
   - Model selector and composer tools
   - Persistent ad placements (leaderboard, sidebar, inline)

2. **Model Router**
   - Provider adapters for OpenAI, Anthropic, Google
   - Policy-based model selection (latency, cost, context)
   - Streaming tokens with server aggregation

3. **Usage Metering**
   - Token ledger tracking prompt/response tokens
   - Rolling windows for heavy-user bracketing
   - Ad cadence adjustment based on usage

4. **Ad Experience**
   - SDK integration with viewability measurement
   - Interstitial gates with configurable cadence
   - House ads fallback for ad-blocked scenarios

5. **Privacy Controls**
   - Consent banner for ad personalization
   - Category exclusion toggles
   - Region-based defaults

## Data Model

The platform uses Prisma with PostgreSQL for data persistence:

- **User**: Accounts with plan tiers and consent settings
- **Session**: User sessions with IP/UA hashing
- **Conversation**: Chat threads with model preferences
- **Message**: Individual messages with token counts
- **TokenLedger**: Usage tracking with cost calculations
- **AdEvent**: Ad impression and engagement tracking
- **Policy**: Configuration settings with JSON values

## Environment Variables

Create a `.env` file with the following variables:

```env
# API Keys
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_GENAI_API_KEY=your_google_key

# Database
DATABASE_URL=your_postgres_url

# Redis
REDIS_URL=your_redis_url

# Authentication
NEXTAUTH_SECRET=your_auth_secret
NEXTAUTH_URL=http://localhost:3000

# Observability
SENTRY_DSN=your_sentry_dsn
OTEL_EXPORTER_OTLP_ENDPOINT=your_otlp_endpoint

# Ads
AD_SDK_PUBLIC_KEY=your_ad_sdk_key
AD_SDK_PUBLISHER_ID=your_publisher_id

# Region and Privacy
REGION_DEFAULT=US
PRIVACY_DEFAULT_PERSONALIZED=true

# Feature Flags
FEATURE_INTERSTITIAL=true
FEATURE_HOUSE_ADS=true
```

## API Contracts

### Chat
```
chat.send({
  conversationId: string,
  messages: Array<{role: string, content: string}>,
  modelKey: string | "auto",
  temperature: number,
  systemPrompt?: string
}) → { streamId: string }

chat.stream({ streamId: string }) → SSE tokens
```

### Usage
```
usage.summary({ window: "24h" }) → {
  tokensIn: number,
  tokensOut: number,
  costUSD: number,
  bracket: "light" | "medium" | "heavy"
}
```

### Ads
```
ads.getSlot({
  slot: "leaderboard" | "sidebar" | "inline" | "interstitial",
  size: string,
  context?: Record<string, any>
}) → {
  creativeHtml?: string,
  creativeUrl?: string,
  clickUrl?: string,
  campaignId?: string,
  ttlSec?: number
}

ads.event({
  slot: string,
  type: string,
  campaignId?: string,
  meta?: Record<string, any>
}) → { ok: boolean }
```

### Interstitial
```
interstitial.requestGate() → {
  required: boolean,
  reason?: string,
  minDurationSec?: number
}

interstitial.complete({ gateId: string }) → {
  unlockedPrompts: number
}
```

## Ad Logic

- **Cadence**: Default every 12 prompts (configurable)
- **Heavy-user bracket**: Tokens in last 15min/24h determine tier
- **Brand safety**: Zero-shot classification for unsafe content
- **Ad-block detection**: Client probe with fallback mechanisms
- **Viewability**: 1s continuous 50% view for viewable events

## Development

### Prerequisites

- Node.js 18+
- PostgreSQL
- Redis

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`

4. Initialize database:
   ```bash
   npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

### Testing

- **Unit Tests**: Adapters, utils with Jest
- **E2E Tests**: Playwright for chat flows
- **Load Tests**: k6 for performance validation
- **Security Tests**: OWASP ZAP baseline

## Deployment

### Vercel Deployment

1. Push your code to a GitHub repository
2. Connect your repository to Vercel
3. Set the environment variables in Vercel dashboard:
   - `DATABASE_URL` - Your PostgreSQL database URL
   - `REDIS_URL` - Your Redis instance URL
   - `NEXTAUTH_SECRET` - A random string for authentication
   - `NEXTAUTH_URL` - Your Vercel deployment URL
   - `AD_SDK_PUBLIC_KEY` - Your ad SDK public key
   - `AD_SDK_PUBLISHER_ID` - Your publisher ID
4. Deploy!

### Netlify Deployment

1. Push your code to a GitHub repository
2. Connect your repository to Netlify
3. Set the build command to `npm run build`
4. Set the publish directory to `.next`
5. Set the environment variables in Netlify dashboard:
   - `DATABASE_URL` - Your PostgreSQL database URL
   - `REDIS_URL` - Your Redis instance URL
   - `NEXTAUTH_SECRET` - A random string for authentication
   - `NEXTAUTH_URL` - Your Netlify deployment URL
   - `AD_SDK_PUBLIC_KEY` - Your ad SDK public key
   - `AD_SDK_PUBLISHER_ID` - Your publisher ID
6. Deploy!

### Docker Deployment

You can also deploy using Docker:

```bash
# Build the Docker image
docker build -t ai-chat-platform .

# Run with docker-compose
docker-compose up -d
```

### Staging

```bash
npm run build
npm run start
```

### Production

Deploy via GitHub Actions to:
- Vercel for frontend and edge functions
- Fly.io for long-running workers
- Railway for PostgreSQL
- Upstash for Redis

## Monitoring

- **Metrics**: Grafana dashboards with Prometheus
- **Errors**: Sentry alerts with error budgets
- **Logs**: Structured logging with retention policies
- **Performance**: Synthetic monitoring with thresholds

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details.