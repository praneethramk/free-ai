#!/bin/bash

# Deployment script for AI Chat Platform

echo "AI Chat Platform Deployment Script"
echo "==================================="

# Check if vercel is installed
if ! command -v vercel &> /dev/null
then
    echo "Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "Choose deployment target:"
echo "1. Vercel"
echo "2. Netlify"
echo "3. Docker"
read -p "Enter choice (1-3): " choice

case $choice in
    1)
        echo "Deploying to Vercel..."
        vercel --prod
        ;;
    2)
        echo "Deploying to Netlify..."
        if ! command -v netlify &> /dev/null
        then
            echo "Netlify CLI not found. Installing..."
            npm install -g netlify-cli
        fi
        netlify deploy --prod
        ;;
    3)
        echo "Building Docker image..."
        docker build -t ai-chat-platform .
        echo "Starting services with docker-compose..."
        docker-compose up -d
        echo "Application available at http://localhost:3000"
        ;;
    *)
        echo "Invalid choice. Exiting."
        exit 1
        ;;
esac

echo "Deployment completed!"