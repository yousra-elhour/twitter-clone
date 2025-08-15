#!/bin/bash

# Twitter Clone - Quick Start Script
echo "🐳 Starting Twitter Clone with Docker..."
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"

# Install npm dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Setup and start Docker containers
echo "🚀 Setting up Docker containers..."
npm run docker:setup

echo ""
echo "⏳ Waiting for services to start..."
sleep 10

# Run database migrations
echo "🗄️ Running database migrations..."
npm run docker:migrate

echo ""
echo "🎉 Twitter Clone is ready!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "⚡ Backend API: http://localhost:3000"
echo "📊 Database Admin: http://localhost:8080"
echo "❤️ Health Check: http://localhost:3000/health"
echo ""
echo "📝 View logs: npm run docker:logs"
echo "🛑 Stop: npm run docker:down"
echo ""
echo "Happy tweeting! 🐦"
