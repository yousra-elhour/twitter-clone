# Deployment Guide - Twitter Clone

This guide covers deploying the Twitter clone to production environments.

## 🚀 Production Deployment Options

### Option 1: Traditional VPS/Server Deployment

#### Prerequisites
- Ubuntu 20.04+ server
- Node.js 18+
- PostgreSQL 13+
- Nginx
- SSL certificate
- Domain name

#### Backend Deployment

```bash
# 1. Server Setup
sudo apt update && sudo apt upgrade -y
sudo apt install nginx postgresql postgresql-contrib nodejs npm -y

# 2. Create database
sudo -u postgres createuser --interactive
sudo -u postgres createdb twitter_clone

# 3. Clone and setup project
git clone <your-repo-url> /var/www/twitter-clone
cd /var/www/twitter-clone

# 4. Backend setup
cd backend
npm install
cp env.example .env
# Edit .env with production values

# 5. Database migration
npm run prisma:migrate
npm run prisma:generate

# 6. Build backend
npm run build

# 7. Frontend setup
cd ../frontend
npm install
cp env.local.example .env.local
# Edit .env.local with production API URL
npm run build
```

#### Nginx Configuration

```nginx
# /etc/nginx/sites-available/twitter-clone
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/ssl/cert.pem;
    ssl_certificate_key /path/to/ssl/private.key;

    # Frontend (static files)
    location / {
        root /var/www/twitter-clone/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket for real-time features
    location /socket.io/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Process Management (PM2)

```bash
# Install PM2
npm install -g pm2

# Create ecosystem file
# ecosystem.config.js
module.exports = {
  apps: [{
    name: 'twitter-clone-api',
    script: './dist/index.js',
    cwd: '/var/www/twitter-clone/backend',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};

# Start application
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Option 2: Docker Deployment

#### Docker Compose Setup

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: twitter_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: twitter_clone
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://twitter_user:${DB_PASSWORD}@postgres:5432/twitter_clone
      - JWT_SECRET=${JWT_SECRET}
      - NODE_ENV=production
    depends_on:
      - postgres
      - redis
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

#### Backend Dockerfile

```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build
RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "start"]
```

#### Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Option 3: Cloud Platform Deployment

#### Heroku Deployment

```bash
# Install Heroku CLI
# Create new app
heroku create twitter-clone-app

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set CLOUDINARY_CLOUD_NAME=your-cloud-name
heroku config:set CLOUDINARY_API_KEY=your-api-key
heroku config:set CLOUDINARY_API_SECRET=your-api-secret

# Deploy
git push heroku main
```

#### Vercel + PlanetScale Deployment

```bash
# Frontend (Vercel)
npm install -g vercel
vercel --prod

# Backend (Railway/Render)
# Connect GitHub repository
# Set environment variables in dashboard
```

## 🔧 Production Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/twitter_clone"

# Auth
JWT_SECRET="super-secure-secret-key-for-production"

# Media Storage
CLOUDINARY_CLOUD_NAME="your-production-cloudinary"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Server
NODE_ENV="production"
PORT=3000

# CORS
FRONTEND_URL="https://yourdomain.com"
```

#### Frontend (.env.local)
```env
VITE_API_URL=https://api.yourdomain.com
```

## 🔐 Security Checklist

- [ ] Use HTTPS for all connections
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use secure JWT secrets
- [ ] Enable CORS properly
- [ ] Implement CSP headers
- [ ] Use environment variables for secrets
- [ ] Enable database SSL
- [ ] Set up monitoring and logging
- [ ] Implement backup strategy

## 📊 Monitoring & Analytics

### Application Monitoring

```bash
# Install monitoring tools
npm install --save @sentry/node @sentry/tracing

# Add to backend/src/index.ts
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### Performance Monitoring

```javascript
// Add performance monitoring
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend && npm ci
          cd ../frontend && npm ci
      
      - name: Run tests
        run: |
          cd backend && npm test
          cd ../frontend && npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to production
        run: |
          # Your deployment script here
```

## 📱 PWA Configuration

### Service Worker Setup

```javascript
// frontend/public/sw.js
const CACHE_NAME = 'twitter-clone-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

### Web App Manifest

```json
{
  "name": "Twitter Clone",
  "short_name": "TwitterClone",
  "description": "A Twitter-like social media application",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#1d9bf0",
  "background_color": "#ffffff",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## 🔧 Performance Optimization

### Backend Optimizations

```javascript
// Enable compression
app.register(require('@fastify/compress'));

// Add caching headers
app.addHook('onSend', async (request, reply, payload) => {
  if (request.method === 'GET') {
    reply.header('Cache-Control', 'public, max-age=300');
  }
  return payload;
});

// Database connection pooling
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL + '?connection_limit=5',
    },
  },
});
```

### Frontend Optimizations

```javascript
// Code splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

// Image optimization
<img 
  src={`${imageUrl}?w=400&h=400&f=webp&q=80`}
  loading="lazy"
  alt="User avatar"
/>
```

## 📋 Production Checklist

- [ ] SSL certificate installed
- [ ] Database migrations run
- [ ] Environment variables set
- [ ] Monitoring tools configured
- [ ] Backup strategy implemented
- [ ] CDN configured for static assets
- [ ] Rate limiting implemented
- [ ] Error tracking setup
- [ ] Health checks configured
- [ ] Log rotation setup
- [ ] Security headers implemented
- [ ] Performance testing completed

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check connection string
   - Verify database is running
   - Check firewall settings

2. **CORS Issues**
   - Verify FRONTEND_URL environment variable
   - Check Nginx configuration

3. **WebSocket Connection Failed**
   - Ensure WebSocket proxy is configured
   - Check firewall for WebSocket ports

4. **High Memory Usage**
   - Implement connection pooling
   - Add memory limits to PM2
   - Monitor for memory leaks

This deployment guide provides multiple options for getting your Twitter clone into production successfully!
