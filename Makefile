# Makefile for AI Chat Platform

# Variables
DOCKER_COMPOSE = docker-compose
NPM = npm
PRISMA = npx prisma

# Default target
.PHONY: help
help:
	@echo "AI Chat Platform - Development Commands"
	@echo ""
	@echo "Setup:"
	@echo "  setup            Install dependencies and initialize database"
	@echo "  dev              Start development server"
	@echo "  build            Build production application"
	@echo ""
	@echo "Database:"
	@echo "  db-up            Start database services"
	@echo "  db-down          Stop database services"
	@echo "  db-migrate       Run database migrations"
	@echo "  db-reset         Reset database"
	@echo ""
	@echo "Testing:"
	@echo "  test             Run all tests"
	@echo "  test-unit        Run unit tests"
	@echo "  test-e2e         Run end-to-end tests"
	@echo "  test-load        Run load tests"
	@echo "  test-security    Run security tests"
	@echo ""
	@echo "Deployment:"
	@echo "  deploy-staging   Deploy to staging environment"
	@echo "  deploy-prod      Deploy to production environment"
	@echo ""
	@echo "Utilities:"
	@echo "  lint             Run code linter"
	@echo "  type-check       Run TypeScript type checker"
	@echo "  clean            Clean build artifacts"

# Setup
.PHONY: setup
setup:
	$(NPM) install
	$(DOCKER_COMPOSE) up -d db redis
	$(PRISMA) migrate dev

# Development
.PHONY: dev
dev:
	$(DOCKER_COMPOSE) up -d
	$(NPM) run dev

# Build
.PHONY: build
build:
	$(NPM) run build

# Database
.PHONY: db-up
db-up:
	$(DOCKER_COMPOSE) up -d db redis

.PHONY: db-down
db-down:
	$(DOCKER_COMPOSE) down

.PHONY: db-migrate
db-migrate:
	$(PRISMA) migrate dev

.PHONY: db-reset
db-reset:
	$(PRISMA) migrate reset

# Testing
.PHONY: test
test:
	$(NPM) run test

.PHONY: test-unit
test-unit:
	$(NPM) run test:unit

.PHONY: test-e2e
test-e2e:
	$(NPM) run test:e2e

.PHONY: test-load
test-load:
	$(NPM) run test:load

.PHONY: test-security
test-security:
	$(NPM) run test:security

# Deployment
.PHONY: deploy-staging
deploy-staging:
	@echo "Deploying to staging environment..."
	# Add staging deployment commands

.PHONY: deploy-prod
deploy-prod:
	@echo "Deploying to production environment..."
	# Add production deployment commands

# Utilities
.PHONY: lint
lint:
	$(NPM) run lint

.PHONY: type-check
type-check:
	$(NPM) run type-check

.PHONY: clean
clean:
	rm -rf .next
	rm -rf node_modules
	rm -rf coverage