# Project Structure

```
ai-chat-platform/
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI/CD pipeline
├── .gitignore                     # Git ignore file
├── Dockerfile                     # Docker configuration
├── docker-compose.yml            # Docker Compose for local development
├── Makefile                       # Development commands
├── PROJECT_STRUCTURE.md          # This file
├── PROJECT_SUMMARY.md            # Project summary
├── README.md                     # Project README
├── docs/                         # Documentation
│   ├── api/                      # API documentation
│   │   └── endpoints.md          # API endpoints
│   ├── architecture/             # Architecture documentation
│   │   └── overview.md           # Architecture overview
│   ├── deployment/               # Deployment documentation
│   │   └── guide.md              # Deployment guide
│   └── testing/                  # Testing documentation
│       └── strategy.md           # Testing strategy
├── e2e/                          # End-to-end tests
│   └── chat.test.ts              # Chat E2E tests
├── k6/                           # Load tests
│   └── load-test.js              # Load test script
├── playwright.config.ts          # Playwright configuration
├── prisma/                       # Prisma schema
│   └── schema.prisma             # Database schema
├── public/                       # Public assets
│   └── favicon.ico               # Favicon
├── scripts/                      # Utility scripts
│   └── init-dev.sh               # Development environment setup
├── src/                          # Source code
│   ├── app/                      # Next.js app directory
│   │   ├── (app)/                # Main app layout
│   │   │   ├── layout.tsx        # App layout
│   │   │   ├── page.tsx          # Main chat page
│   │   │   └── settings/         # Settings page
│   │   │       └── page.tsx      # Settings page
│   │   ├── api/                  # API routes
│   │   │   └── trpc/             # tRPC API
│   │   │       └── [trpc]/       # tRPC endpoint
│   │   │           └── route.ts  # tRPC route handler
│   │   ├── favicon.ico           # Favicon
│   │   ├── globals.css           # Global CSS
│   │   └── layout.tsx            # Root layout
│   ├── components/               # React components
│   │   ├── AdSlot.tsx            # Ad placement component
│   │   ├── ChatComposer.tsx      # Message composer
│   │   ├── InterstitialGate.tsx  # Interstitial ad gate
│   │   ├── MessageBubble.tsx     # Chat message bubble
│   │   └── Settings.tsx          # Settings component
│   ├── config/                   # Configuration
│   │   └── env.ts                # Environment variables
│   ├── generated/                # Generated code
│   │   └── prisma/               # Prisma client
│   ├── hooks/                    # React hooks
│   │   └── useTrpc.ts            # tRPC hook
│   ├── lib/                      # Library functions
│   │   ├── adNet.ts              # Ad network integration
│   │   ├── analytics.ts          # Analytics tracking
│   │   ├── interstitialGate.ts   # Interstitial gate logic
│   │   ├── modelRouter.ts        # Model selection router
│   │   ├── redis.ts              # Redis client
│   │   ├── security.ts           # Security utilities
│   │   └── tokenLedger.ts        # Token usage tracking
│   ├── providers/                # React providers
│   │   └── trpc.tsx              # tRPC provider
│   ├── server/                   # Server-side code
│   │   ├── context.ts            # tRPC context
│   │   ├── routers/              # tRPC routers
│   │   │   ├── _app.ts           # Main router
│   │   │   ├── ads.ts            # Ads router
│   │   │   ├── chat.ts           # Chat router
│   │   │   ├── interstitial.ts   # Interstitial router
│   │   │   └── usage.ts          # Usage router
│   │   └── trpc.ts               # tRPC initialization
│   └── types/                    # TypeScript types
│       └── ai.ts                 # AI-related types
├── tsconfig.json                 # TypeScript configuration
└── zap/                          # Security testing
    └── zap.conf                  # ZAP configuration
```

## Key Directories

### src/app/
Contains all Next.js pages and layouts using the App Router.

### src/components/
Reusable React components used throughout the application.

### src/lib/
Core business logic and utility functions.

### src/server/
Server-side code including tRPC routers and context.

### src/types/
TypeScript type definitions.

### prisma/
Database schema and Prisma configuration.

### docs/
Comprehensive documentation for the project.

### e2e/
End-to-end tests using Playwright.

### k6/
Load testing scripts using k6.

### scripts/
Utility scripts for development and deployment.