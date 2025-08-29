#!/bin/bash

# AI Chat Platform Development Environment Initialization Script

set -e  # Exit on any error

echo "🚀 Initializing AI Chat Platform Development Environment..."

# Check if required tools are installed
echo "🔍 Checking for required tools..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git"
    exit 1
fi

echo "✅ Required tools found"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Start Docker services
echo "🐳 Starting Docker services..."
docker-compose up -d db redis

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Run database migrations
echo "📋 Running database migrations..."
npx prisma migrate dev

# Generate Prisma client
echo "🔨 Generating Prisma client..."
npx prisma generate

# Install Playwright browsers
echo "🖥️ Installing Playwright browsers..."
npx playwright install-deps
npx playwright install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# Database
DATABASE_URL=postgresql://ai_chat_user:ai_chat_password@localhost:5432/ai_chat_db

# Redis
REDIS_URL=redis://localhost:6379

# AI Provider Keys (replace with your own)
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_GENAI_API_KEY=your_google_key

# Authentication
NEXTAUTH_SECRET=your_secret_key_here_make_it_long_and_random
NEXTAUTH_URL=http://localhost:3000

# Ad Network (replace with your own)
AD_SDK_PUBLIC_KEY=your_ad_sdk_key
AD_SDK_PUBLISHER_ID=your_publisher_id

# Observability
SENTRY_DSN=your_sentry_dsn
OTEL_EXPORTER_OTLP_ENDPOINT=your_otlp_endpoint

# Region and Privacy
REGION_DEFAULT=US
PRIVACY_DEFAULT_PERSONALIZED=true

# Feature Flags
FEATURE_INTERSTITIAL=true
FEATURE_HOUSE_ADS=true
EOF
    echo "⚠️  Please update the .env file with your actual API keys and configuration"
fi

echo "✅ Development environment initialized successfully!"

echo ""
echo "📋 Next steps:"
echo "1. Update the .env file with your actual API keys and configuration"
echo "2. Start the development server: npm run dev"
echo "3. Visit http://localhost:3000 in your browser"
echo "4. Run tests: npm test"
echo ""
echo "📖 Check the README.md and documentation in the docs/ directory for more information"