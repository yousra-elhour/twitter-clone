@echo off
REM Twitter Clone - Quick Start Script for Windows

echo 🐳 Starting Twitter Clone with Docker...
echo.

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

echo ✅ Docker is running

REM Install npm dependencies if needed
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

REM Setup and start Docker containers
echo 🚀 Setting up Docker containers...
npm run docker:setup

echo.
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Run database migrations
echo 🗄️ Running database migrations...
npm run docker:migrate

echo.
echo 🎉 Twitter Clone is ready!
echo.
echo 📱 Frontend: http://localhost:5173
echo ⚡ Backend API: http://localhost:3000
echo 📊 Database Admin: http://localhost:8080
echo ❤️ Health Check: http://localhost:3000/health
echo.
echo 📝 View logs: npm run docker:logs
echo 🛑 Stop: npm run docker:down
echo.
echo Happy tweeting! 🐦
pause
