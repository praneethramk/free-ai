# Architecture Overview

## System Components

### Frontend
- **Next.js 15**: App Router with Server Components
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Accessible UI components
- **Framer Motion**: Smooth animations

### Backend
- **tRPC**: Type-safe API layer
- **Prisma**: Database ORM
- **PostgreSQL**: Primary database
- **Redis**: Caching and rate limiting
- **NextAuth**: Authentication

### AI Providers
- **OpenAI**: GPT models
- **Anthropic**: Claude models
- **Google**: Gemini models
- **Model Router**: Automatic model selection

### Ad Integration
- **Web3 Ad Network**: AdToken-style integration
- **Ad Slots**: Leaderboard, sidebar, inline placements
- **Interstitial Gates**: Video ad interruptions
- **House Ads**: Fallback advertising

## Data Flow

```mermaid
graph TD
    A[User] --> B[Next.js Frontend]
    B --> C[tRPC API]
    C --> D[Model Router]
    D --> E[AI Providers]
    E --> F[Token Ledger]
    F --> G[Usage Analytics]
    C --> H[Ad Network]
    H --> I[Ad Events]
    I --> J[Analytics]
```

## Deployment Architecture

```mermaid
graph TD
    A[Users] --> B[Cloudflare CDN]
    B --> C[Vercel Edge Network]
    C --> D[Next.js App]
    D --> E[API Routes]
    E --> F[Prisma ORM]
    F --> G[PostgreSQL]
    E --> H[Redis]
    E --> I[AI Providers]
    E --> J[Ad Network]
```

## Security Model

- **Rate Limiting**: Per IP, session, and user
- **PII Scrubbing**: Automatic removal of sensitive data
- **RLS**: Row-level security in database
- **CSP**: Content Security Policy
- **Turnstile**: Bot protection